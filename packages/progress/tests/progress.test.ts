import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  OmniCircularElement,
  OmniLinearElement,
  OmniRouteElement,
  ProgressController,
  progress,
  resolveColor,
} from '../src/index';

vi.mock('react', () => ({
  useEffect: vi.fn(),
  useMemo: (fn: () => unknown) => fn(),
}));

vi.mock('next/navigation', () => ({
  usePathname: () => '/',
  useSearchParams: () => new URLSearchParams(),
}));

import { useProgress } from '../src/next';

function getShadowCss(el: Element): string {
  const shadow = el.shadowRoot!;
  const sheetText = (shadow.adoptedStyleSheets ?? [])
    .map((sheet) =>
      Array.from(sheet.cssRules ?? [])
        .map((r) => r.cssText)
        .join('\n'),
    )
    .join('\n');
  const styleText = Array.from(shadow.querySelectorAll('style'))
    .map((s) => s.textContent ?? '')
    .join('\n');
  return `${sheetText}\n${styleText}`;
}

describe('ProgressController', () => {
  let ctrl: ProgressController;

  beforeEach(() => {
    vi.useFakeTimers();
    ctrl = new ProgressController();
  });

  afterEach(() => {
    ctrl.reset();
    vi.useRealTimers();
  });

  it('starts at minimum and completes on done', () => {
    ctrl.start();
    expect(ctrl.isStarted()).toBe(true);
    expect(ctrl.getStatus()).toBe(0.08);

    ctrl.done();
    expect(ctrl.getStatus()).toBe(1);

    vi.advanceTimersByTime(200);
    expect(ctrl.getStatus()).toBeNull();
    expect(ctrl.isStarted()).toBe(false);
  });

  it('ref-counts concurrent start/done calls', () => {
    ctrl.start();
    ctrl.start();
    expect(ctrl.getState().activeCount).toBe(2);

    ctrl.done();
    expect(ctrl.getState().activeCount).toBe(1);
    expect(ctrl.getStatus()).toBe(0.08);

    ctrl.done();
    expect(ctrl.getState().activeCount).toBe(0);
    expect(ctrl.getStatus()).toBe(1);
  });

  it('prevents flash when done is called before delay expires', () => {
    ctrl.configure({ delay: 150 });
    ctrl.start();
    expect(ctrl.getStatus()).toBeNull();
    expect(ctrl.isStarted()).toBe(true);

    vi.advanceTimersByTime(100);
    ctrl.done();

    vi.advanceTimersByTime(200);
    expect(ctrl.getStatus()).toBeNull();
    expect(ctrl.isStarted()).toBe(false);
  });

  it('shows bar after delay if still active', () => {
    ctrl.configure({ delay: 100 });
    ctrl.start();
    expect(ctrl.getStatus()).toBeNull();

    vi.advanceTimersByTime(100);
    expect(ctrl.getStatus()).toBe(0.08);
  });

  it('clamps set() values and increments with inc()', () => {
    ctrl.set(0.01);
    expect(ctrl.getStatus()).toBe(0.08);

    ctrl.inc(0.2);
    expect(ctrl.getStatus()).toBeCloseTo(0.28, 5);

    ctrl.inc(5);
    expect(ctrl.getStatus()).toBe(0.994);
  });

  it('trickles automatically when enabled', () => {
    ctrl.configure({ trickle: true, trickleSpeed: 100 });
    ctrl.start();
    const initial = ctrl.getStatus()!;

    vi.advanceTimersByTime(300);
    expect(ctrl.getStatus()!).toBeGreaterThan(initial);
  });
});

describe('<omni-progress-route>', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    progress.reset();
    document.body.innerHTML = '';
  });

  afterEach(() => {
    progress.reset();
    vi.useRealTimers();
  });

  it('registers custom element and updates shadow DOM on controller changes', () => {
    expect(customElements.get('omni-progress-route')).toBe(OmniRouteElement);
    const el = document.createElement('omni-progress-route') as OmniRouteElement;
    document.body.appendChild(el);

    const container = el.shadowRoot!.querySelector('.container')!;
    const bar = el.shadowRoot!.querySelector('.bar') as HTMLDivElement;

    expect(container.getAttribute('data-active')).toBe('false');

    progress.set(0.5);
    expect(container.getAttribute('data-active')).toBe('true');
    expect(container.getAttribute('aria-valuenow')).toBe('50');
    expect(bar.style.transform).toBe('scaleX(0.5)');

    progress.done(true);
    vi.advanceTimersByTime(250);
    expect(container.getAttribute('data-active')).toBe('false');
  });

  it('starts on internal link click when auto-links is enabled', () => {
    const el = document.createElement('omni-progress-route') as OmniRouteElement;
    el.setAttribute('auto-links', '');
    document.body.appendChild(el);

    const internalLink = document.createElement('a');
    internalLink.href = '/next-page';
    document.body.appendChild(internalLink);

    internalLink.click();
    expect(progress.isStarted()).toBe(true);

    progress.reset();

    const externalLink = document.createElement('a');
    externalLink.href = 'https://example.com/outside';
    document.body.appendChild(externalLink);

    externalLink.click();
    expect(progress.isStarted()).toBe(false);
  });

  it('supports position="bottom" and safe-area-inset CSS rules', () => {
    const el = document.createElement('omni-progress-route') as OmniRouteElement;
    el.setAttribute('position', 'bottom');
    document.body.appendChild(el);

    const styleText = getShadowCss(el);
    expect(el.getAttribute('position')).toBe('bottom');
    expect(styleText).toContain('top: auto');
    expect(styleText).toContain('bottom: auto');
    expect(styleText).toContain(':host([position="bottom"]) .container');
    expect(styleText).toContain(':host([position="bottom"]) .spinner');
  });
});

describe('<omni-progress-linear>', () => {
  beforeEach(() => {
    document.body.innerHTML = '';
  });

  it('renders determinate and buffer modes with clamping', () => {
    expect(customElements.get('omni-progress-linear')).toBe(OmniLinearElement);
    const el = document.createElement('omni-progress-linear') as OmniLinearElement;
    el.setAttribute('variant', 'buffer');
    el.setAttribute('value', '40');
    el.setAttribute('buffer', '75');
    document.body.appendChild(el);

    const track = el.shadowRoot!.querySelector('.track') as HTMLDivElement;
    const bar = el.shadowRoot!.querySelector('.bar') as HTMLDivElement;
    const buffer = el.shadowRoot!.querySelector('.buffer') as HTMLDivElement;

    expect(el.hasAttribute('role')).toBe(false);
    expect(el.hasAttribute('style')).toBe(false);
    expect(track.getAttribute('role')).toBe('progressbar');
    expect(track.getAttribute('aria-valuenow')).toBe('40');
    expect(bar.style.transform).toBe('scaleX(0.4)');
    expect(buffer.style.transform).toBe('scaleX(0.75)');

    el.value = 150;
    expect(track.getAttribute('aria-valuenow')).toBe('100');
    expect(bar.style.transform).toBe('scaleX(1)');
  });

  it('removes aria-valuenow in indeterminate mode', () => {
    const el = document.createElement('omni-progress-linear') as OmniLinearElement;
    el.setAttribute('variant', 'indeterminate');
    document.body.appendChild(el);

    const track = el.shadowRoot!.querySelector('.track')!;
    expect(track.hasAttribute('aria-valuenow')).toBe(false);
  });
});

describe('<omni-progress-circular>', () => {
  beforeEach(() => {
    document.body.innerHTML = '';
  });

  it('computes stroke-dashoffset for determinate value', () => {
    expect(customElements.get('omni-progress-circular')).toBe(OmniCircularElement);
    const el = document.createElement('omni-progress-circular') as OmniCircularElement;
    el.setAttribute('value', '50');
    el.setAttribute('size', '48');
    el.setAttribute('thickness', '4');
    document.body.appendChild(el);

    const svg = el.shadowRoot!.querySelector('svg')!;
    const indicator = el.shadowRoot!.querySelector('.indicator') as SVGCircleElement;
    const styles = Array.from(el.shadowRoot!.querySelectorAll('style'))
      .map((s) => s.textContent ?? '')
      .join('\n');

    expect(el.hasAttribute('role')).toBe(false);
    expect(el.hasAttribute('style')).toBe(false);
    expect(svg.getAttribute('role')).toBe('progressbar');
    expect(svg.getAttribute('aria-valuenow')).toBe('50');
    expect(styles).toContain('--progress-size: 48px;');

    const circumference = Number(indicator.style.strokeDasharray);
    const offset = Number(indicator.style.strokeDashoffset);
    expect(circumference).toBeGreaterThan(0);
    expect(offset).toBeCloseTo(circumference * 0.5, 2);
  });

  it('supports indeterminate variant', () => {
    const el = document.createElement('omni-progress-circular') as OmniCircularElement;
    el.setAttribute('variant', 'indeterminate');
    document.body.appendChild(el);

    const svg = el.shadowRoot!.querySelector('svg')!;
    expect(svg.hasAttribute('aria-valuenow')).toBe(false);
  });
});

describe('useProgress() hook & DOM typings', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    progress.reset();
  });

  afterEach(() => {
    progress.reset();
    vi.useRealTimers();
  });

  it('controls shared progress state imperatively', () => {
    const api = useProgress();
    api.configure({ minimum: 0.1 });
    api.start();
    expect(api.isStarted()).toBe(true);
    expect(api.getStatus()).toBe(0.1);

    api.set(0.5);
    expect(api.getStatus()).toBe(0.5);

    api.inc(0.2);
    expect(api.getStatus()).toBeCloseTo(0.7, 5);

    api.done();
    expect(api.getStatus()).toBe(1);

    vi.advanceTimersByTime(250);
    expect(api.getStatus()).toBeNull();
  });

  it('infers element types from HTMLElementTagNameMap', () => {
    const route: OmniRouteElement = document.createElement('omni-progress-route');
    const linear: OmniLinearElement = document.createElement('omni-progress-linear');
    const circular: OmniCircularElement = document.createElement('omni-progress-circular');

    expect(route).toBeInstanceOf(OmniRouteElement);
    expect(linear).toBeInstanceOf(OmniLinearElement);
    expect(circular).toBeInstanceOf(OmniCircularElement);
  });

  it('resolves semantic UI kit color tokens with shadcn fallbacks', () => {
    expect(resolveColor('primary')).toBe('var(--omni-color-primary, var(--primary, #3b82f6))');
    expect(resolveColor('secondary')).toBe('var(--omni-color-secondary, var(--secondary, #6366f1))');
    expect(resolveColor('#ec4899')).toBe('#ec4899');

    const el = document.createElement('omni-progress-linear');
    el.setAttribute('color', 'secondary');
    document.body.appendChild(el);
    const styles = Array.from(el.shadowRoot!.querySelectorAll('style'))
      .map((s) => s.textContent ?? '')
      .join('\n');
    expect(el.hasAttribute('style')).toBe(false);
    expect(styles).toContain(
      '--progress-color: var(--omni-color-secondary, var(--secondary, #6366f1));',
    );
  });

  it('exposes ::part() attributes and RTL logical CSS rules', () => {
    const route = document.createElement('omni-progress-route');
    const linear = document.createElement('omni-progress-linear');
    const circular = document.createElement('omni-progress-circular');
    document.body.append(route, linear, circular);

    expect(route.shadowRoot!.querySelector('[part="container"]')).not.toBeNull();
    expect(route.shadowRoot!.querySelector('[part="bar"]')).not.toBeNull();
    expect(route.shadowRoot!.querySelector('[part="spinner"]')).not.toBeNull();
    const routeCss = getShadowCss(route);
    expect(routeCss).toContain('inset-inline-start');
    expect(routeCss).toContain(':dir(rtl)');

    expect(linear.shadowRoot!.querySelector('[part="wrapper"]')).not.toBeNull();
    expect(linear.shadowRoot!.querySelector('[part="track"]')).not.toBeNull();
    expect(linear.shadowRoot!.querySelector('[part="buffer"]')).not.toBeNull();
    expect(linear.shadowRoot!.querySelector('[part="bar"]')).not.toBeNull();
    expect(linear.shadowRoot!.querySelector('[part="label"]')).not.toBeNull();

    expect(circular.shadowRoot!.querySelector('[part="svg"]')).not.toBeNull();
    expect(circular.shadowRoot!.querySelector('[part="track"]')).not.toBeNull();
    expect(circular.shadowRoot!.querySelector('[part~="circle"]')).not.toBeNull();
    expect(circular.shadowRoot!.querySelector('[part="label"]')).not.toBeNull();
  });
});
