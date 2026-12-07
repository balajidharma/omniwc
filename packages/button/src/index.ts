import { OmniElement, defineElement, type OmniBaseAttributes } from '@omniwc/core';
import { resolveColor, type OmniSize, type OmniThemeColor } from '@omniwc/tokens';

export type ButtonVariant = 'solid' | 'outline' | 'ghost' | 'danger';
export type ButtonColor = OmniThemeColor | (string & {});

const BUTTON_STYLES = `
:host {
  display: inline-block;
  font-family: var(--omni-font-sans, system-ui, sans-serif);
}

.base {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--omni-space-2, 0.5rem);
  font-family: inherit;
  font-weight: 500;
  line-height: 1;
  text-decoration: none;
  white-space: nowrap;
  cursor: pointer;
  user-select: none;
  border: 1px solid transparent;
  border-radius: var(--omni-radius-md, 0.375rem);
  transition: background-color var(--omni-duration-fast, 150ms) ease,
              border-color var(--omni-duration-fast, 150ms) ease,
              color var(--omni-duration-fast, 150ms) ease,
              opacity var(--omni-duration-fast, 150ms) ease;
  padding-inline: var(--omni-space-4, 1rem);
  height: 2.25rem;
  font-size: 0.875rem;
  background: var(--button-bg, var(--omni-color-primary, var(--primary, #3b82f6)));
  color: var(--button-fg, #ffffff);
}

.base:focus-visible {
  outline: var(--omni-ring-width, 2px) solid var(--omni-ring-color, var(--omni-color-primary, #3b82f6));
  outline-offset: 2px;
}

.base:hover:not([aria-disabled="true"]) {
  filter: brightness(0.95);
}

:host([size="sm"]) .base {
  height: 1.875rem;
  padding-inline: var(--omni-space-3, 0.75rem);
  font-size: 0.75rem;
}

:host([size="lg"]) .base {
  height: 2.75rem;
  padding-inline: var(--omni-space-5, 1.25rem);
  font-size: 1rem;
}

:host([variant="outline"]) .base {
  background: transparent;
  border-color: var(--button-bg, var(--omni-color-border, #e2e8f0));
  color: var(--button-bg, var(--omni-color-text, #0f172a));
}

:host([variant="ghost"]) .base {
  background: transparent;
  color: var(--button-bg, var(--omni-color-text, #0f172a));
}

:host([variant="danger"]) .base {
  background: var(--omni-color-danger, var(--destructive, #ef4444));
  color: #ffffff;
}

:host([disabled]) .base,
:host([loading]) .base {
  opacity: 0.6;
  cursor: not-allowed;
}

.spinner {
  display: none;
  width: 0.9em;
  height: 0.9em;
  border: 2px solid currentColor;
  border-inline-end-color: transparent;
  border-radius: 50%;
  animation: omni-btn-spin 0.65s linear infinite;
}

:host([loading]) .spinner {
  display: inline-block;
}

@keyframes omni-btn-spin {
  to {
    transform: rotate(360deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .base,
  .spinner {
    transition: none;
    animation: none;
  }
}
`;

export class OmniButtonElement extends OmniElement {
  static observedAttributes = ['variant', 'color', 'size', 'loading', 'disabled', 'href', 'target', 'type'];

  private controlEl: HTMLButtonElement | HTMLAnchorElement | null = null;
  private spinnerEl: HTMLSpanElement | null = null;
  private labelEl: HTMLSpanElement | null = null;

  constructor() {
    super(BUTTON_STYLES);
    this.mountControl('button');
  }

  private mountControl(tag: 'button' | 'a'): void {
    if (!this.shadow) return;
    this.controlEl?.remove();

    const control = document.createElement(tag);
    control.className = 'base';
    control.setAttribute('part', 'base');

    const spinner = document.createElement('span');
    spinner.className = 'spinner';
    spinner.setAttribute('part', 'spinner');
    spinner.setAttribute('aria-hidden', 'true');

    const label = document.createElement('span');
    label.className = 'label';
    label.setAttribute('part', 'label');
    label.appendChild(document.createElement('slot'));

    control.append(spinner, label);
    control.addEventListener('click', (e) => {
      if (this.disabled || this.loading) {
        e.preventDefault();
        e.stopPropagation();
      }
    });

    this.shadow.appendChild(control);
    this.controlEl = control;
    this.spinnerEl = spinner;
    this.labelEl = label;
  }

  connectedCallback(): void {
    this.render();
  }

  attributeChangedCallback(name: string): void {
    if (name === 'href') {
      const wantLink = Boolean(this.getAttribute('href'));
      const isLink = this.controlEl?.tagName === 'A';
      if (wantLink !== isLink) {
        this.mountControl(wantLink ? 'a' : 'button');
      }
    }
    this.render();
  }

  get disabled(): boolean {
    return this.hasAttribute('disabled') && this.getAttribute('disabled') !== 'false';
  }

  set disabled(val: boolean) {
    if (val) this.setAttribute('disabled', '');
    else this.removeAttribute('disabled');
  }

  get loading(): boolean {
    return this.hasAttribute('loading') && this.getAttribute('loading') !== 'false';
  }

  set loading(val: boolean) {
    if (val) this.setAttribute('loading', '');
    else this.removeAttribute('loading');
  }

  private render(): void {
    const color = resolveColor(this.getAttribute('color'));
    this.setHostVars({ '--button-bg': color });

    if (!this.controlEl) return;
    const isDisabled = this.disabled || this.loading;
    this.controlEl.setAttribute('aria-disabled', String(isDisabled));
    this.controlEl.setAttribute('aria-busy', String(this.loading));

    if (this.controlEl instanceof HTMLAnchorElement) {
      const href = this.getAttribute('href');
      if (href && !isDisabled) this.controlEl.setAttribute('href', href);
      else this.controlEl.removeAttribute('href');
      const target = this.getAttribute('target');
      if (target) this.controlEl.setAttribute('target', target);
      else this.controlEl.removeAttribute('target');
    } else if (this.controlEl instanceof HTMLButtonElement) {
      this.controlEl.disabled = isDisabled;
      this.controlEl.type =
        (this.getAttribute('type') as 'button' | 'submit' | 'reset' | null) ?? 'button';
    }
  }
}

const ICON_BUTTON_STYLES = `
${BUTTON_STYLES}
.base {
  padding-inline: 0;
  width: 2.25rem;
}
:host([size="sm"]) .base {
  padding-inline: 0;
  width: 1.875rem;
}
:host([size="lg"]) .base {
  padding-inline: 0;
  width: 2.75rem;
}
`;

export class OmniIconButtonElement extends OmniElement {
  static observedAttributes = ['variant', 'color', 'size', 'loading', 'disabled', 'href', 'target', 'label'];

  private controlEl: HTMLButtonElement | HTMLAnchorElement | null = null;

  constructor() {
    super(ICON_BUTTON_STYLES);
    this.mountControl('button');
  }

  private mountControl(tag: 'button' | 'a'): void {
    if (!this.shadow) return;
    this.controlEl?.remove();

    const control = document.createElement(tag);
    control.className = 'base';
    control.setAttribute('part', 'base');

    const spinner = document.createElement('span');
    spinner.className = 'spinner';
    spinner.setAttribute('part', 'spinner');
    spinner.setAttribute('aria-hidden', 'true');

    const icon = document.createElement('span');
    icon.className = 'icon';
    icon.setAttribute('part', 'icon');
    icon.appendChild(document.createElement('slot'));

    control.append(spinner, icon);
    control.addEventListener('click', (e) => {
      if (this.disabled || this.loading) {
        e.preventDefault();
        e.stopPropagation();
      }
    });

    this.shadow.appendChild(control);
    this.controlEl = control;
  }

  connectedCallback(): void {
    this.render();
  }

  attributeChangedCallback(name: string): void {
    if (name === 'href') {
      const wantLink = Boolean(this.getAttribute('href'));
      const isLink = this.controlEl?.tagName === 'A';
      if (wantLink !== isLink) {
        this.mountControl(wantLink ? 'a' : 'button');
      }
    }
    this.render();
  }

  get disabled(): boolean {
    return this.hasAttribute('disabled') && this.getAttribute('disabled') !== 'false';
  }

  set disabled(val: boolean) {
    if (val) this.setAttribute('disabled', '');
    else this.removeAttribute('disabled');
  }

  get loading(): boolean {
    return this.hasAttribute('loading') && this.getAttribute('loading') !== 'false';
  }

  set loading(val: boolean) {
    if (val) this.setAttribute('loading', '');
    else this.removeAttribute('loading');
  }

  private render(): void {
    this.setHostVars({ '--button-bg': resolveColor(this.getAttribute('color')) });
    if (!this.controlEl) return;

    const label = this.getAttribute('label');
    if (label) this.controlEl.setAttribute('aria-label', label);
    else this.controlEl.removeAttribute('aria-label');

    const isDisabled = this.disabled || this.loading;
    this.controlEl.setAttribute('aria-disabled', String(isDisabled));
    this.controlEl.setAttribute('aria-busy', String(this.loading));

    if (this.controlEl instanceof HTMLAnchorElement) {
      const href = this.getAttribute('href');
      if (href && !isDisabled) this.controlEl.setAttribute('href', href);
      else this.controlEl.removeAttribute('href');
    } else if (this.controlEl instanceof HTMLButtonElement) {
      this.controlEl.disabled = isDisabled;
      this.controlEl.type = 'button';
    }
  }
}

export function defineButtonElements(): void {
  defineElement('omni-button', OmniButtonElement);
  defineElement('omni-icon-button', OmniIconButtonElement);
}

defineButtonElements();

export interface OmniButtonAttributes extends OmniBaseAttributes {
  variant?: ButtonVariant;
  color?: ButtonColor;
  size?: OmniSize;
  loading?: boolean | 'true' | 'false' | '';
  disabled?: boolean | 'true' | 'false' | '';
  href?: string;
  target?: string;
  type?: 'button' | 'submit' | 'reset';
}

export interface OmniIconButtonAttributes extends OmniBaseAttributes {
  variant?: ButtonVariant;
  color?: ButtonColor;
  size?: OmniSize;
  loading?: boolean | 'true' | 'false' | '';
  disabled?: boolean | 'true' | 'false' | '';
  href?: string;
  target?: string;
  label?: string;
}

declare global {
  interface HTMLElementTagNameMap {
    'omni-button': OmniButtonElement;
    'omni-icon-button': OmniIconButtonElement;
  }
  namespace JSX {
    interface IntrinsicElements {
      'omni-button': OmniButtonAttributes;
      'omni-icon-button': OmniIconButtonAttributes;
    }
  }
}

declare namespace svelteHTML {
  interface IntrinsicElements {
    'omni-button': OmniButtonAttributes;
    'omni-icon-button': OmniIconButtonAttributes;
  }
}

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'omni-button': OmniButtonAttributes;
      'omni-icon-button': OmniIconButtonAttributes;
    }
  }
}
