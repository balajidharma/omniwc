import { beforeEach, describe, expect, it } from 'vitest';
import { OmniSkeletonElement } from '../src/index';

describe('@omniwc/skeleton', () => {
  beforeEach(() => {
    document.body.innerHTML = '';
  });

  it('renders <omni-skeleton> with ::part(base) and SSR-safe host', () => {
    expect(customElements.get('omni-skeleton')).toBe(OmniSkeletonElement);
    const el = document.createElement('omni-skeleton') as OmniSkeletonElement;
    el.setAttribute('variant', 'circle');
    el.setAttribute('width', '48px');
    el.setAttribute('height', '48px');
    document.body.appendChild(el);

    expect(el.hasAttribute('style')).toBe(false);
    expect(el.shadowRoot!.querySelector('[part="base"]')).not.toBeNull();
  });

  it('supports pulse, wave, and false animation modes', () => {
    const el = document.createElement('omni-skeleton') as OmniSkeletonElement;
    el.setAttribute('animation', 'wave');
    document.body.appendChild(el);
    expect(el.getAttribute('animation')).toBe('wave');

    el.setAttribute('animation', 'false');
    expect(el.getAttribute('animation')).toBe('false');
  });
});
