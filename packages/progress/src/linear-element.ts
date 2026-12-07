import { resolveColor } from '@omniwc/tokens';

const BaseElement =
  typeof HTMLElement !== 'undefined' ? HTMLElement : (class {} as typeof HTMLElement);

const LINEAR_STYLES = `
:host {
  display: block;
  width: 100%;
}

.wrapper {
  display: flex;
  align-items: center;
  gap: var(--omni-space-2, 10px);
  width: 100%;
}

.track {
  position: relative;
  flex: 1;
  height: var(--progress-height, 6px);
  border-radius: var(--progress-radius, var(--omni-radius-full, 999px));
  background: var(--progress-track-color, rgba(41, 157, 255, 0.2));
  overflow: hidden;
}

.buffer {
  position: absolute;
  inset: 0;
  background: var(--progress-buffer-color, rgba(41, 157, 255, 0.4));
  transform-origin: left center;
  transform: scaleX(0);
  transition: transform 250ms ease;
  display: none;
}

.bar {
  position: absolute;
  inset: 0;
  background: var(--progress-color, var(--omni-color-primary, #29d));
  border-radius: inherit;
  transform-origin: left center;
  transform: scaleX(0);
  transition: transform 250ms ease;
  will-change: transform;
}

:host([variant="buffer"]) .buffer {
  display: block;
}

:host([variant="indeterminate"]) .bar {
  width: 45%;
  transition: none;
  animation: omni-linear-indeterminate 1.5s infinite cubic-bezier(0.65, 0.815, 0.735, 0.395);
}

:host(:dir(rtl)) .bar,
:host(:dir(rtl)) .buffer {
  transform-origin: right center;
}

:host(:dir(rtl)[variant="indeterminate"]) .bar {
  animation-name: omni-linear-indeterminate-rtl;
}

.label {
  font-size: 0.875rem;
  font-variant-numeric: tabular-nums;
  color: inherit;
  white-space: nowrap;
}

.label:empty {
  display: none;
}

@keyframes omni-linear-indeterminate {
  0% {
    transform: translateX(-100%) scaleX(0.3);
  }
  50% {
    transform: translateX(65%) scaleX(0.85);
  }
  100% {
    transform: translateX(250%) scaleX(0.3);
  }
}

@keyframes omni-linear-indeterminate-rtl {
  0% {
    transform: translateX(100%) scaleX(0.3);
  }
  50% {
    transform: translateX(-65%) scaleX(0.85);
  }
  100% {
    transform: translateX(-250%) scaleX(0.3);
  }
}
`;

export type LinearVariant = 'determinate' | 'indeterminate' | 'buffer';

function clampPercent(raw: string | null, fallback = 0): number {
  if (raw === null) return fallback;
  const parsed = Number(raw);
  if (Number.isNaN(parsed)) return fallback;
  return Math.max(0, Math.min(100, parsed));
}

/**
 * `<omni-progress-linear>` — Inline linear progress bar supporting determinate,
 * indeterminate, and buffer modes with an optional label `<slot>`.
 */
export class OmniLinearElement extends BaseElement {
  static observedAttributes = [
    'value',
    'buffer',
    'variant',
    'height',
    'radius',
    'color',
    'track-color',
  ];

  private dynamicStyleEl: HTMLStyleElement | null = null;
  private trackEl: HTMLDivElement | null = null;
  private barEl: HTMLDivElement | null = null;
  private bufferEl: HTMLDivElement | null = null;

  constructor() {
    super();
    if (typeof this.attachShadow === 'function') {
      const shadow = this.attachShadow({ mode: 'open' });
      const style = document.createElement('style');
      style.textContent = LINEAR_STYLES;

      const dynamicStyle = document.createElement('style');

      const wrapper = document.createElement('div');
      wrapper.className = 'wrapper';
      wrapper.setAttribute('part', 'wrapper');

      const track = document.createElement('div');
      track.className = 'track';
      track.setAttribute('part', 'track');
      track.setAttribute('role', 'progressbar');
      track.setAttribute('aria-valuemin', '0');
      track.setAttribute('aria-valuemax', '100');

      const buffer = document.createElement('div');
      buffer.className = 'buffer';
      buffer.setAttribute('part', 'buffer');

      const bar = document.createElement('div');
      bar.className = 'bar';
      bar.setAttribute('part', 'bar');

      track.append(buffer, bar);

      const label = document.createElement('span');
      label.className = 'label';
      label.setAttribute('part', 'label');
      const slot = document.createElement('slot');
      label.appendChild(slot);

      wrapper.append(track, label);
      shadow.append(style, dynamicStyle, wrapper);

      this.dynamicStyleEl = dynamicStyle;
      this.trackEl = track;
      this.barEl = bar;
      this.bufferEl = buffer;
    }
  }

  connectedCallback(): void {
    this.render();
  }

  attributeChangedCallback(): void {
    this.render();
  }

  get value(): number {
    return clampPercent(this.getAttribute('value'), 0);
  }

  set value(val: number) {
    this.setAttribute('value', String(val));
  }

  get buffer(): number {
    return clampPercent(this.getAttribute('buffer'), 0);
  }

  set buffer(val: number) {
    this.setAttribute('buffer', String(val));
  }

  get variant(): LinearVariant {
    const v = this.getAttribute('variant');
    if (v === 'indeterminate' || v === 'buffer') return v;
    return 'determinate';
  }

  set variant(val: LinearVariant) {
    this.setAttribute('variant', val);
  }

  private render(): void {
    const vars: string[] = [];

    const height = this.getAttribute('height');
    if (height) vars.push(`--progress-height: ${height};`);

    const radius = this.getAttribute('radius');
    if (radius) vars.push(`--progress-radius: ${radius};`);

    const color = resolveColor(this.getAttribute('color'));
    if (color) vars.push(`--progress-color: ${color};`);

    const trackColor = resolveColor(this.getAttribute('track-color'));
    if (trackColor) vars.push(`--progress-track-color: ${trackColor};`);

    if (this.dynamicStyleEl) {
      this.dynamicStyleEl.textContent = vars.length ? `:host { ${vars.join(' ')} }` : '';
    }

    const variant = this.variant;
    if (variant === 'indeterminate') {
      this.trackEl?.removeAttribute('aria-valuenow');
      if (this.barEl) this.barEl.style.transform = '';
      return;
    }

    const val = this.value;
    this.trackEl?.setAttribute('aria-valuenow', String(val));
    if (this.barEl) {
      this.barEl.style.transform = `scaleX(${val / 100})`;
    }
    if (this.bufferEl) {
      this.bufferEl.style.transform = `scaleX(${this.buffer / 100})`;
    }
  }
}

export function defineLinearElement(tagName = 'omni-progress-linear'): void {
  if (typeof customElements !== 'undefined' && !customElements.get(tagName)) {
    customElements.define(tagName, OmniLinearElement);
  }
}

defineLinearElement();

declare global {
  interface HTMLElementTagNameMap {
    'omni-progress-linear': OmniLinearElement;
  }
}
