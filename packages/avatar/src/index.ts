import { OmniElement, defineElement, type OmniBaseAttributes } from '@omniwc/core';
import type { OmniSize } from '@omniwc/tokens';

export type AvatarShape = 'circle' | 'square';
export type AvatarStatus = 'online' | 'offline' | 'busy' | 'away';

const AVATAR_STYLES = `
:host {
  display: inline-flex;
  position: relative;
  font-family: var(--omni-font-sans, system-ui, sans-serif);
}

.base {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: var(--avatar-size, 2.5rem);
  height: var(--avatar-size, 2.5rem);
  border-radius: var(--omni-radius-full, 9999px);
  background: var(--omni-color-muted, #f1f5f9);
  color: var(--omni-color-text, #0f172a);
  font-weight: 600;
  font-size: calc(var(--avatar-size, 2.5rem) * 0.38);
  overflow: hidden;
  user-select: none;
}

:host([shape="square"]) .base {
  border-radius: var(--omni-radius-md, 0.375rem);
}

.image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: none;
}

.image[data-loaded="true"] {
  display: block;
}

.fallback {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
}

.status {
  display: none;
  position: absolute;
  inset-block-end: 0;
  inset-inline-end: 0;
  width: 28%;
  height: 28%;
  border-radius: 50%;
  border: 2px solid var(--omni-color-surface, #ffffff);
  background: var(--omni-color-success, #10b981);
}

:host([status]) .status {
  display: block;
}

:host([status="offline"]) .status {
  background: #94a3b8;
}

:host([status="busy"]) .status {
  background: var(--omni-color-danger, #ef4444);
}

:host([status="away"]) .status {
  background: var(--omni-color-warning, #f59e0b);
}
`;

const SIZE_MAP: Record<OmniSize, string> = {
  sm: '2rem',
  md: '2.5rem',
  lg: '3.25rem',
};

export class OmniAvatarElement extends OmniElement {
  static observedAttributes = ['src', 'alt', 'initials', 'size', 'shape', 'status'];

  private imgEl: HTMLImageElement | null = null;
  private fallbackEl: HTMLSpanElement | null = null;
  private hasError = false;

  constructor() {
    super(AVATAR_STYLES);
    if (this.shadow) {
      const base = document.createElement('div');
      base.className = 'base';
      base.setAttribute('part', 'base');

      const img = document.createElement('img');
      img.className = 'image';
      img.setAttribute('part', 'image');
      img.addEventListener('load', () => {
        this.hasError = false;
        this.syncImageVisibility();
      });
      img.addEventListener('error', () => {
        this.hasError = true;
        this.syncImageVisibility();
      });

      const fallback = document.createElement('span');
      fallback.className = 'fallback';
      fallback.setAttribute('part', 'fallback');

      base.append(img, fallback);

      const status = document.createElement('span');
      status.className = 'status';
      status.setAttribute('part', 'status');
      status.setAttribute('aria-hidden', 'true');

      this.shadow.append(base, status);
      this.imgEl = img;
      this.fallbackEl = fallback;
    }
  }

  connectedCallback(): void {
    this.render();
  }

  attributeChangedCallback(name: string): void {
    if (name === 'src') {
      this.hasError = false;
    }
    this.render();
  }

  private syncImageVisibility(): void {
    if (!this.imgEl || !this.fallbackEl) return;
    const hasSrc = Boolean(this.getAttribute('src')) && !this.hasError;
    this.imgEl.setAttribute('data-loaded', String(hasSrc));
    this.fallbackEl.style.display = hasSrc ? 'none' : 'inline-flex';
  }

  private render(): void {
    const rawSize = this.getAttribute('size');
    const size = rawSize
      ? rawSize in SIZE_MAP
        ? SIZE_MAP[rawSize as OmniSize]
        : /^\d+$/.test(rawSize)
          ? `${rawSize}px`
          : rawSize
      : null;

    this.setHostVars({ '--avatar-size': size });

    if (this.imgEl) {
      const src = this.getAttribute('src');
      if (src) this.imgEl.setAttribute('src', src);
      else this.imgEl.removeAttribute('src');
      this.imgEl.setAttribute('alt', this.getAttribute('alt') ?? '');
    }

    if (this.fallbackEl) {
      const initials = this.getAttribute('initials');
      const alt = this.getAttribute('alt');
      this.fallbackEl.textContent =
        initials ??
        (alt
          ? alt
              .split(/\s+/)
              .slice(0, 2)
              .map((w) => w[0]?.toUpperCase() ?? '')
              .join('')
          : '?');
    }

    this.syncImageVisibility();
  }
}

const GROUP_STYLES = `
:host {
  display: inline-flex;
  align-items: center;
}

.base {
  display: inline-flex;
  align-items: center;
}

::slotted(omni-avatar:not(:first-child)) {
  margin-inline-start: -0.625rem;
}
`;

export class OmniAvatarGroupElement extends OmniElement {
  constructor() {
    super(GROUP_STYLES);
    if (this.shadow) {
      const base = document.createElement('div');
      base.className = 'base';
      base.setAttribute('part', 'base');
      base.appendChild(document.createElement('slot'));
      this.shadow.appendChild(base);
    }
  }
}

export function defineAvatarElements(): void {
  defineElement('omni-avatar', OmniAvatarElement);
  defineElement('omni-avatar-group', OmniAvatarGroupElement);
}

defineAvatarElements();

export interface OmniAvatarAttributes extends OmniBaseAttributes {
  src?: string;
  alt?: string;
  initials?: string;
  size?: OmniSize | number | string;
  shape?: AvatarShape;
  status?: AvatarStatus;
}

export interface OmniAvatarGroupAttributes extends OmniBaseAttributes {}

declare global {
  interface HTMLElementTagNameMap {
    'omni-avatar': OmniAvatarElement;
    'omni-avatar-group': OmniAvatarGroupElement;
  }
  namespace JSX {
    interface IntrinsicElements {
      'omni-avatar': OmniAvatarAttributes;
      'omni-avatar-group': OmniAvatarGroupAttributes;
    }
  }
}

declare namespace svelteHTML {
  interface IntrinsicElements {
    'omni-avatar': OmniAvatarAttributes;
    'omni-avatar-group': OmniAvatarGroupAttributes;
  }
}

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'omni-avatar': OmniAvatarAttributes;
      'omni-avatar-group': OmniAvatarGroupAttributes;
    }
  }
}
