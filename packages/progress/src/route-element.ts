import { progress, type ProgressOptions, type ProgressState } from './controller';
import { resolveColor } from '@omniwc/tokens';

const BaseElement =
  typeof HTMLElement !== 'undefined' ? HTMLElement : (class {} as typeof HTMLElement);

const ROUTE_STYLES = `
:host {
  display: block;
  pointer-events: none;
}

.container {
  position: fixed;
  top: var(--progress-top, env(safe-area-inset-top, 0px));
  bottom: auto;
  inset-inline-start: 0;
  width: 100%;
  height: var(--progress-height, 3px);
  z-index: var(--progress-z-index, 9999);
  pointer-events: none;
  overflow: hidden;
  opacity: 0;
  transition: opacity var(--progress-speed, 200ms) ease;
}

:host([position="bottom"]) .container {
  top: auto;
  bottom: var(--progress-bottom, env(safe-area-inset-bottom, 0px));
}

.container[data-active="true"] {
  opacity: 1;
}

.bar {
  width: 100%;
  height: 100%;
  background: var(--progress-color, var(--omni-color-primary, #29d));
  box-shadow: 0 0 8px var(--progress-color, var(--omni-color-primary, #29d));
  transform-origin: left center;
  transform: scaleX(0);
  transition: transform var(--progress-speed, 200ms) var(--progress-easing, ease);
  will-change: transform;
}

.container[data-indeterminate="true"] .bar {
  width: 45%;
  transition: none;
  animation: omni-top-indeterminate 1.4s infinite cubic-bezier(0.65, 0.815, 0.735, 0.395);
}

:host(:dir(rtl)) .bar {
  transform-origin: right center;
}

:host(:dir(rtl)) .container[data-indeterminate="true"] .bar {
  animation-name: omni-top-indeterminate-rtl;
}

.spinner {
  position: fixed;
  top: calc(14px + var(--progress-top, env(safe-area-inset-top, 0px)));
  bottom: auto;
  inset-inline-end: 14px;
  width: 18px;
  height: 18px;
  border: 2px solid transparent;
  border-top-color: var(--progress-color, var(--omni-color-primary, #29d));
  border-left-color: var(--progress-color, var(--omni-color-primary, #29d));
  border-radius: 50%;
  z-index: var(--progress-z-index, 9999);
  pointer-events: none;
  opacity: 0;
  transition: opacity var(--progress-speed, 200ms) ease;
  animation: omni-top-spin 0.6s linear infinite;
}

:host([position="bottom"]) .spinner {
  top: auto;
  bottom: calc(14px + var(--progress-bottom, env(safe-area-inset-bottom, 0px)));
}

.spinner[data-visible="true"] {
  opacity: 1;
}

@keyframes omni-top-indeterminate {
  0% {
    transform: translateX(-100%) scaleX(0.3);
  }
  50% {
    transform: translateX(60%) scaleX(0.8);
  }
  100% {
    transform: translateX(250%) scaleX(0.3);
  }
}

@keyframes omni-top-indeterminate-rtl {
  0% {
    transform: translateX(100%) scaleX(0.3);
  }
  50% {
    transform: translateX(-60%) scaleX(0.8);
  }
  100% {
    transform: translateX(-250%) scaleX(0.3);
  }
}

@keyframes omni-top-spin {
  to {
    transform: rotate(360deg);
  }
}
`;

export function isInternalNavigationClick(event: MouseEvent): boolean {
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  ) {
    return false;
  }

  const target = event.target as Element | null;
  const anchor = target?.closest?.('a[href]') as HTMLAnchorElement | null;
  if (!anchor) return false;

  if (anchor.target && anchor.target !== '_self') return false;
  if (anchor.hasAttribute('download')) return false;

  const href = anchor.getAttribute('href');
  if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) {
    return false;
  }

  try {
    const nextUrl = new URL(anchor.href, window.location.href);
    const currentUrl = new URL(window.location.href);
    if (nextUrl.origin !== currentUrl.origin) return false;
    // Ignore same-page hash-only navigation
    if (
      nextUrl.pathname === currentUrl.pathname &&
      nextUrl.search === currentUrl.search &&
      nextUrl.hash !== currentUrl.hash
    ) {
      return false;
    }
    return nextUrl.href !== currentUrl.href;
  } catch {
    return false;
  }
}

/**
 * `<omni-progress-route>` — Fixed top/bottom-of-viewport GPU-composited progress bar
 * driven by Shadow DOM and CSS custom properties.
 */
export class OmniRouteElement extends BaseElement {
  static observedAttributes = [
    'color',
    'height',
    'z-index',
    'speed',
    'delay',
    'trickle',
    'auto-links',
    'indeterminate',
    'spinner',
    'position',
  ];

  private dynamicStyleEl: HTMLStyleElement | null = null;
  private containerEl: HTMLDivElement | null = null;
  private barEl: HTMLDivElement | null = null;
  private spinnerEl: HTMLDivElement | null = null;
  private unsubscribe: (() => void) | null = null;
  private linkHandler: ((e: MouseEvent) => void) | null = null;

  constructor() {
    super();
    if (typeof this.attachShadow === 'function') {
      const shadow = this.attachShadow({ mode: 'open' });
      const style = document.createElement('style');
      style.textContent = ROUTE_STYLES;

      const dynamicStyle = document.createElement('style');

      const container = document.createElement('div');
      container.className = 'container';
      container.setAttribute('part', 'container');
      container.setAttribute('role', 'progressbar');
      container.setAttribute('aria-valuemin', '0');
      container.setAttribute('aria-valuemax', '100');

      const bar = document.createElement('div');
      bar.className = 'bar';
      bar.setAttribute('part', 'bar');
      container.appendChild(bar);

      const spinner = document.createElement('div');
      spinner.className = 'spinner';
      spinner.setAttribute('part', 'spinner');

      shadow.append(style, dynamicStyle, container, spinner);
      this.dynamicStyleEl = dynamicStyle;
      this.containerEl = container;
      this.barEl = bar;
      this.spinnerEl = spinner;
    }
  }

  connectedCallback(): void {
    this.syncConfigFromAttributes();
    this.unsubscribe = progress.subscribe((state) => this.renderState(state));
    this.updateAutoLinks();
  }

  disconnectedCallback(): void {
    this.unsubscribe?.();
    this.unsubscribe = null;
    this.teardownAutoLinks();
  }

  attributeChangedCallback(): void {
    this.syncConfigFromAttributes();
    this.updateAutoLinks();
  }

  start(indeterminate?: boolean): void {
    const isIndeterminate = indeterminate ?? this.hasAttribute('indeterminate');
    progress.start(isIndeterminate);
  }

  done(force?: boolean): void {
    progress.done(force);
  }

  set(n: number): void {
    progress.set(n);
  }

  inc(amount?: number): void {
    progress.inc(amount);
  }

  private syncConfigFromAttributes(): void {
    const config: ProgressOptions = {};
    const vars: string[] = [];

    const color = resolveColor(this.getAttribute('color'));
    if (color) {
      vars.push(`--progress-color: ${color};`);
      config.color = color;
    }

    const height = this.getAttribute('height');
    if (height) {
      vars.push(`--progress-height: ${height};`);
      config.height = height;
    }

    const zIndex = this.getAttribute('z-index');
    if (zIndex !== null) {
      const parsed = Number(zIndex);
      if (!Number.isNaN(parsed)) {
        vars.push(`--progress-z-index: ${parsed};`);
        config.zIndex = parsed;
      }
    }

    const speed = this.getAttribute('speed');
    if (speed !== null) {
      const parsed = Number(speed);
      if (!Number.isNaN(parsed) && parsed >= 0) {
        vars.push(`--progress-speed: ${parsed}ms;`);
        config.speed = parsed;
      }
    }

    if (this.dynamicStyleEl) {
      this.dynamicStyleEl.textContent = vars.length ? `:host { ${vars.join(' ')} }` : '';
    }

    const delay = this.getAttribute('delay');
    if (delay !== null) {
      const parsed = Number(delay);
      if (!Number.isNaN(parsed) && parsed >= 0) {
        config.delay = parsed;
      }
    }

    const trickle = this.getAttribute('trickle');
    if (trickle !== null) {
      config.trickle = trickle !== 'false';
    }

    if (this.hasAttribute('spinner')) {
      config.showSpinner = this.getAttribute('spinner') !== 'false';
    }

    if (Object.keys(config).length > 0) {
      progress.configure(config);
    }
  }

  private updateAutoLinks(): void {
    const enabled = this.hasAttribute('auto-links') && this.getAttribute('auto-links') !== 'false';
    if (enabled && !this.linkHandler && typeof document !== 'undefined') {
      this.linkHandler = (event: MouseEvent) => {
        if (isInternalNavigationClick(event)) {
          this.start();
        }
      };
      document.addEventListener('click', this.linkHandler, true);
    } else if (!enabled) {
      this.teardownAutoLinks();
    }
  }

  private teardownAutoLinks(): void {
    if (this.linkHandler && typeof document !== 'undefined') {
      document.removeEventListener('click', this.linkHandler, true);
      this.linkHandler = null;
    }
  }

  private renderState(state: ProgressState): void {
    if (!this.containerEl || !this.barEl) return;

    const active = state.status !== null;
    const isIndeterminate = state.indeterminate || this.hasAttribute('indeterminate');

    this.containerEl.setAttribute('data-active', String(active));
    this.containerEl.setAttribute('data-indeterminate', String(active && isIndeterminate));

    if (active && !isIndeterminate && state.status !== null) {
      this.barEl.style.transform = `scaleX(${state.status})`;
      this.containerEl.setAttribute('aria-valuenow', String(Math.round(state.status * 100)));
    } else if (!active) {
      this.barEl.style.transform = 'scaleX(0)';
      this.containerEl.removeAttribute('aria-valuenow');
    } else {
      this.containerEl.removeAttribute('aria-valuenow');
    }

    if (this.spinnerEl) {
      const showSpinner = active && (state.options.showSpinner || this.hasAttribute('spinner'));
      this.spinnerEl.setAttribute('data-visible', String(showSpinner));
    }
  }
}

export function defineRouteElement(tagName = 'omni-progress-route'): void {
  if (typeof customElements !== 'undefined' && !customElements.get(tagName)) {
    customElements.define(tagName, OmniRouteElement);
  }
}

defineRouteElement();

declare global {
  interface HTMLElementTagNameMap {
    'omni-progress-route': OmniRouteElement;
  }
}
