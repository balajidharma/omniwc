import { resolveColor } from '@omniwc/tokens';

const BaseElement =
  typeof HTMLElement !== 'undefined' ? HTMLElement : (class {} as typeof HTMLElement);

const SVG_NS = 'http://www.w3.org/2000/svg';
const VIEWBOX_SIZE = 44;

const CIRCULAR_STYLES = `
:host {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  position: relative;
  width: var(--progress-size, 40px);
  height: var(--progress-size, 40px);
}

svg {
  width: 100%;
  height: 100%;
  transform: rotate(-90deg);
}

:host([variant="indeterminate"]) svg {
  animation: omni-circular-rotate 1.4s linear infinite;
}

.track {
  fill: none;
  stroke: var(--progress-track-color, rgba(41, 157, 255, 0.2));
}

.indicator {
  fill: none;
  stroke: var(--progress-color, var(--omni-color-primary, #29d));
  stroke-linecap: round;
  transition: stroke-dashoffset 250ms ease;
}

:host([variant="indeterminate"]) .indicator {
  stroke-dasharray: 80px, 200px;
  stroke-dashoffset: 0;
  transition: none;
  animation: omni-circular-dash 1.4s ease-in-out infinite;
}

.label {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.75rem;
  font-variant-numeric: tabular-nums;
  pointer-events: none;
}

@keyframes omni-circular-rotate {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}

@keyframes omni-circular-dash {
  0% {
    stroke-dasharray: 1px, 200px;
    stroke-dashoffset: 0;
  }
  50% {
    stroke-dasharray: 100px, 200px;
    stroke-dashoffset: -15px;
  }
  100% {
    stroke-dasharray: 100px, 200px;
    stroke-dashoffset: -125px;
  }
}
`;

export type CircularVariant = 'determinate' | 'indeterminate';

function clampNumber(raw: string | null, min: number, max: number, fallback: number): number {
  if (raw === null) return fallback;
  const parsed = Number(raw);
  if (Number.isNaN(parsed)) return fallback;
  return Math.max(min, Math.min(max, parsed));
}

/**
 * `<omni-progress-circular>` — Inline SVG circular progress ring supporting determinate
 * and Material-style indeterminate modes with a centered `<slot>`.
 */
export class OmniCircularElement extends BaseElement {
  static observedAttributes = [
    'value',
    'variant',
    'size',
    'thickness',
    'color',
    'track-color',
  ];

  private dynamicStyleEl: HTMLStyleElement | null = null;
  private svgEl: SVGSVGElement | null = null;
  private trackCircle: SVGCircleElement | null = null;
  private indicatorCircle: SVGCircleElement | null = null;

  constructor() {
    super();
    if (typeof this.attachShadow === 'function') {
      const shadow = this.attachShadow({ mode: 'open' });
      const style = document.createElement('style');
      style.textContent = CIRCULAR_STYLES;

      const dynamicStyle = document.createElement('style');

      const svg = document.createElementNS(SVG_NS, 'svg');
      svg.setAttribute('part', 'svg');
      svg.setAttribute('role', 'progressbar');
      svg.setAttribute('aria-valuemin', '0');
      svg.setAttribute('aria-valuemax', '100');
      svg.setAttribute('viewBox', `0 0 ${VIEWBOX_SIZE} ${VIEWBOX_SIZE}`);

      const track = document.createElementNS(SVG_NS, 'circle');
      track.setAttribute('class', 'track');
      track.setAttribute('part', 'track');
      track.setAttribute('cx', String(VIEWBOX_SIZE / 2));
      track.setAttribute('cy', String(VIEWBOX_SIZE / 2));

      const indicator = document.createElementNS(SVG_NS, 'circle');
      indicator.setAttribute('class', 'indicator');
      indicator.setAttribute('part', 'circle indicator');
      indicator.setAttribute('cx', String(VIEWBOX_SIZE / 2));
      indicator.setAttribute('cy', String(VIEWBOX_SIZE / 2));

      svg.append(track, indicator);

      const label = document.createElement('div');
      label.className = 'label';
      label.setAttribute('part', 'label');
      const slot = document.createElement('slot');
      label.appendChild(slot);

      shadow.append(style, dynamicStyle, svg, label);
      this.dynamicStyleEl = dynamicStyle;
      this.svgEl = svg;
      this.trackCircle = track;
      this.indicatorCircle = indicator;
    }
  }

  connectedCallback(): void {
    this.render();
  }

  attributeChangedCallback(): void {
    this.render();
  }

  get value(): number {
    return clampNumber(this.getAttribute('value'), 0, 100, 0);
  }

  set value(val: number) {
    this.setAttribute('value', String(val));
  }

  get variant(): CircularVariant {
    return this.getAttribute('variant') === 'indeterminate' ? 'indeterminate' : 'determinate';
  }

  set variant(val: CircularVariant) {
    this.setAttribute('variant', val);
  }

  private render(): void {
    const vars: string[] = [];

    const size = this.getAttribute('size');
    if (size) {
      const cssSize = /^\d+$/.test(size) ? `${size}px` : size;
      vars.push(`--progress-size: ${cssSize};`);
    }

    const color = resolveColor(this.getAttribute('color'));
    if (color) vars.push(`--progress-color: ${color};`);

    const trackColor = resolveColor(this.getAttribute('track-color'));
    if (trackColor) vars.push(`--progress-track-color: ${trackColor};`);

    if (this.dynamicStyleEl) {
      this.dynamicStyleEl.textContent = vars.length ? `:host { ${vars.join(' ')} }` : '';
    }

    const thickness = clampNumber(this.getAttribute('thickness'), 1, 16, 4);
    const radius = (VIEWBOX_SIZE - thickness) / 2;
    const circumference = 2 * Math.PI * radius;

    if (this.trackCircle) {
      this.trackCircle.setAttribute('r', String(radius));
      this.trackCircle.setAttribute('stroke-width', String(thickness));
    }

    if (this.indicatorCircle) {
      this.indicatorCircle.setAttribute('r', String(radius));
      this.indicatorCircle.setAttribute('stroke-width', String(thickness));

      if (this.variant === 'indeterminate') {
        this.indicatorCircle.style.strokeDasharray = '';
        this.indicatorCircle.style.strokeDashoffset = '';
        this.svgEl?.removeAttribute('aria-valuenow');
      } else {
        const val = this.value;
        const offset = circumference - (val / 100) * circumference;
        this.indicatorCircle.style.strokeDasharray = `${circumference}`;
        this.indicatorCircle.style.strokeDashoffset = `${offset}`;
        this.svgEl?.setAttribute('aria-valuenow', String(val));
      }
    }
  }
}

export function defineCircularElement(tagName = 'omni-progress-circular'): void {
  if (typeof customElements !== 'undefined' && !customElements.get(tagName)) {
    customElements.define(tagName, OmniCircularElement);
  }
}

defineCircularElement();

declare global {
  interface HTMLElementTagNameMap {
    'omni-progress-circular': OmniCircularElement;
  }
}
