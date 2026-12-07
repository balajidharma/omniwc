'use client';

import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import { progress, type ProgressOptions } from './controller';
import { defineRouteElement, isInternalNavigationClick } from './route-element';
import type {} from './index';

export interface ProgressProviderProps {
  children?: ReactNode;
  color?: string;
  height?: string;
  delay?: number;
  speed?: number;
  zIndex?: number;
  indeterminate?: boolean;
  showSpinner?: boolean;
  position?: 'top' | 'bottom';
}

export interface UseProgressReturn {
  start: (indeterminate?: boolean) => void;
  done: (force?: boolean) => void;
  set: (n: number) => void;
  inc: (amount?: number) => void;
  configure: (options: ProgressOptions) => void;
  isStarted: () => boolean;
  getStatus: () => number | null;
}

/**
 * Imperative hook for triggering the top progress bar during Server Actions,
 * async mutations, or custom client transitions.
 */
export function useProgress(): UseProgressReturn {
  return useMemo(
    () => ({
      start: (indeterminate?: boolean) => {
        progress.start(indeterminate);
      },
      done: (force?: boolean) => {
        progress.done(force);
      },
      set: (n: number) => {
        progress.set(n);
      },
      inc: (amount?: number) => {
        progress.inc(amount);
      },
      configure: (options: ProgressOptions) => {
        progress.configure(options);
      },
      isStarted: () => progress.isStarted(),
      getStatus: () => progress.getStatus(),
    }),
    [],
  );
}

/**
 * Next.js App Router provider that automatically starts the top progress bar
 * on internal link clicks, `history.pushState`, and browser `popstate`, and
 * completes it when `usePathname()` or `useSearchParams()` settles.
 */
export function ProgressProvider({
  children,
  color,
  height,
  delay = 0,
  speed = 200,
  zIndex = 9999,
  indeterminate = false,
  showSpinner = false,
  position = 'top',
}: ProgressProviderProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    defineRouteElement();
  }, []);

  useEffect(() => {
    progress.configure({
      color,
      height,
      delay,
      speed,
      zIndex,
      showSpinner,
    });
  }, [color, height, delay, speed, zIndex, showSpinner]);

  useEffect(() => {
    progress.done(true);
  }, [pathname, searchParams]);

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (isInternalNavigationClick(event)) {
        progress.start(indeterminate);
      }
    };

    const handlePopState = () => {
      progress.start(indeterminate);
    };

    const originalPushState = window.history.pushState.bind(window.history);
    window.history.pushState = function (
      data: unknown,
      unused: string,
      url?: string | URL | null,
    ) {
      if (url) {
        try {
          const nextUrl = new URL(String(url), window.location.href);
          if (nextUrl.href !== window.location.href && !progress.isStarted()) {
            progress.start(indeterminate);
          }
        } catch {
          // ignore malformed URL
        }
      }
      return originalPushState(data, unused, url);
    };

    document.addEventListener('click', handleClick, true);
    window.addEventListener('popstate', handlePopState);
    return () => {
      document.removeEventListener('click', handleClick, true);
      window.removeEventListener('popstate', handlePopState);
      window.history.pushState = originalPushState;
    };
  }, [indeterminate]);

  return (
    <>
      {mounted && (
        <omni-progress-route
          color={color}
          height={height}
          delay={delay}
          speed={speed}
          z-index={zIndex}
          position={position}
          {...(indeterminate ? { indeterminate: '' } : {})}
          {...(showSpinner ? { spinner: '' } : {})}
        />
      )}
      {children}
    </>
  );
}
