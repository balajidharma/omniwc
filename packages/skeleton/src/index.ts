import { OmniElement, defineElement, type OmniBaseAttributes } from '@omniwc/core';

export type SkeletonVariant = 'text' | 'circle' | 'rect';
export type SkeletonAnimation = 'pulse' | 'wave' | 'false';

const SKELETON_STYLES = `
:host {
  display: block;
}

.base {
  position: relative;
  overflow: hidden;
  width: var(--skeleton-width, 100%);
  height: var(--skeleton-height, 1rem);
  border-radius: var(--skeleton-radius, var(--omni-radius-md, 0.375rem));
  background: var(--omni-color-muted, #e2e8f0);
  animation: omni-skeleton-pulse 2s ease-in-out 0.5s infinite;
}

:host([variant="circle"]) .base {
  width: var(--skeleton-width, 2.5rem);
  height: var(--skeleton-height, 2.5rem);
  border-radius: var(--omni-radius-full, 9999px);
}

.base::after {
  content: '';
  display: none;
  position: absolute;
  inset: 0;
  transform: translateX(-100%);
  background: linear-gradient(90deg, transparent, rgb(255 255 255 / 0.45), transparent);
}

:host([animation="wave"]) .base {
  animation: none;
}

:host([animation="wave"]) .base::after {
  display: block;
  animation: omni-skeleton-wave 1.6s linear 0.5s infinite;
}

:host([animation="false"]) .base,
:host([animated="false"]) .base {
  animation: none;
}

:host([animation="false"]) .base::after,
:host([animated="false"]) .base::after {
  animation: none;
  display: none;
}

@keyframes omni-skeleton-pulse {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.4;
  }
}

@keyframes omni-skeleton-wave {
  0% {
    transform: translateX(-100%);
  }
  50% {
    transform: translateX(100%);
  }
  100% {
    transform: translateX(100%);
  }
}

@media (prefers-reduced-motion: reduce) {
  .base {
    animation: none;
  }
  .base::after {
    animation: none;
    display: none;
  }
}
`;

export class OmniSkeletonElement extends OmniElement {
  static observedAttributes = ['variant', 'width', 'height', 'radius', 'animation', 'animated'];

  constructor() {
    super(SKELETON_STYLES);
    if (this.shadow) {
      const base = document.createElement('div');
      base.className = 'base';
      base.setAttribute('part', 'base');
      base.setAttribute('aria-hidden', 'true');
      this.shadow.appendChild(base);
    }
  }

  connectedCallback(): void {
    this.render();
  }

  attributeChangedCallback(): void {
    this.render();
  }

  private render(): void {
    this.setHostVars({
      '--skeleton-width': this.getAttribute('width'),
      '--skeleton-height': this.getAttribute('height'),
      '--skeleton-radius': this.getAttribute('radius'),
    });
  }
}

export function defineSkeletonElement(tagName = 'omni-skeleton'): void {
  defineElement(tagName, OmniSkeletonElement);
}

defineSkeletonElement();

export interface OmniSkeletonAttributes extends OmniBaseAttributes {
  variant?: SkeletonVariant;
  width?: string;
  height?: string;
  radius?: string;
  animation?: SkeletonAnimation | false;
  animated?: boolean | 'true' | 'false';
}

declare global {
  interface HTMLElementTagNameMap {
    'omni-skeleton': OmniSkeletonElement;
  }
  namespace JSX {
    interface IntrinsicElements {
      'omni-skeleton': OmniSkeletonAttributes;
    }
  }
}

declare namespace svelteHTML {
  interface IntrinsicElements {
    'omni-skeleton': OmniSkeletonAttributes;
  }
}

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'omni-skeleton': OmniSkeletonAttributes;
    }
  }
}
