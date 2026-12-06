'use client';

import { useEffect, type ReactNode } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import { progress } from './controller';
import { defineTopElement, isInternalNavigationClick } from './top-element';

export interface ProgressProviderProps {
  children?: ReactNode;
  color?: string;
  height?: string;
  delay?: number;
  speed?: number;
  zIndex?: number;
  indeterminate?: boolean;
  showSpinner?: boolean;
}

/**
 * Next.js App Router provider that automatically starts the top progress bar
 * on internal link clicks and browser `popstate`, and completes it when
 * `usePathname()` or `useSearchParams()` settles.
 */
export function ProgressProvider({
  children,
  color,
  height,
  delay = 120,
  speed = 200,
  zIndex = 9999,
  indeterminate = false,
  showSpinner = false,
}: ProgressProviderProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    defineTopElement();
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

    document.addEventListener('click', handleClick);
    window.addEventListener('popstate', handlePopState);
    return () => {
      document.removeEventListener('click', handleClick);
      window.removeEventListener('popstate', handlePopState);
    };
  }, [indeterminate]);

  return (
    <>
      {/* @ts-expect-error Custom element registered on mount */}
      <omni-progress
        color={color}
        height={height}
        delay={delay}
        speed={speed}
        z-index={zIndex}
        {...(indeterminate ? { indeterminate: '' } : {})}
        {...(showSpinner ? { spinner: '' } : {})}
      />
      {children}
    </>
  );
}
