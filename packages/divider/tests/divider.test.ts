import { beforeEach, describe, expect, it } from 'vitest';
import { OmniDividerElement } from '../src/index';

describe('@omniwc/divider', () => {
  beforeEach(() => {
    document.body.innerHTML = '';
  });

  it('renders <omni-divider> with separator role in Shadow DOM and ::part()', () => {
    expect(customElements.get('omni-divider')).toBe(OmniDividerElement);
    const el = document.createElement('omni-divider') as OmniDividerElement;
    el.setAttribute('orientation', 'vertical');
    document.body.appendChild(el);

    expect(el.hasAttribute('role')).toBe(false);
    expect(el.hasAttribute('style')).toBe(false);
    const base = el.shadowRoot!.querySelector('[part="base"]')!;
    expect(base.getAttribute('role')).toBe('separator');
    expect(base.getAttribute('aria-orientation')).toBe('vertical');
  });
});
