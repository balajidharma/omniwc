import { beforeEach, describe, expect, it } from 'vitest';
import { OmniButtonElement, OmniIconButtonElement } from '../src/index';

describe('@omniwc/button', () => {
  beforeEach(() => {
    document.body.innerHTML = '';
  });

  it('registers <omni-button> and exposes ::part() and SSR-safe host', () => {
    expect(customElements.get('omni-button')).toBe(OmniButtonElement);
    const btn = document.createElement('omni-button') as OmniButtonElement;
    btn.setAttribute('color', 'primary');
    btn.setAttribute('loading', '');
    document.body.appendChild(btn);

    expect(btn.hasAttribute('style')).toBe(false);
    const base = btn.shadowRoot!.querySelector('[part="base"]') as HTMLButtonElement;
    expect(base.tagName).toBe('BUTTON');
    expect(base.disabled).toBe(true);
    expect(base.getAttribute('aria-busy')).toBe('true');
    expect(btn.shadowRoot!.querySelector('[part="spinner"]')).not.toBeNull();
    expect(btn.shadowRoot!.querySelector('[part="label"]')).not.toBeNull();
  });

  it('renders <a> when href is set and <omni-icon-button> sets aria-label', () => {
    const linkBtn = document.createElement('omni-button') as OmniButtonElement;
    linkBtn.setAttribute('href', '/docs');
    document.body.appendChild(linkBtn);
    expect(linkBtn.shadowRoot!.querySelector('[part="base"]')!.tagName).toBe('A');

    const iconBtn = document.createElement('omni-icon-button') as OmniIconButtonElement;
    iconBtn.setAttribute('label', 'Close');
    document.body.appendChild(iconBtn);
    expect(iconBtn.shadowRoot!.querySelector('[part="base"]')!.getAttribute('aria-label')).toBe(
      'Close',
    );
  });
});
