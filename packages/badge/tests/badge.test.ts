import { beforeEach, describe, expect, it, vi } from 'vitest';
import { OmniBadgeElement, OmniTagElement } from '../src/index';

describe('@omniwc/badge', () => {
  beforeEach(() => {
    document.body.innerHTML = '';
  });

  it('renders <omni-badge> with ::part() and SSR-safe host', () => {
    expect(customElements.get('omni-badge')).toBe(OmniBadgeElement);
    const badge = document.createElement('omni-badge') as OmniBadgeElement;
    badge.setAttribute('color', 'success');
    badge.setAttribute('dot', '');
    document.body.appendChild(badge);

    expect(badge.hasAttribute('style')).toBe(false);
    expect(badge.shadowRoot!.querySelector('[part="base"]')).not.toBeNull();
    expect(badge.shadowRoot!.querySelector('[part="dot"]')).not.toBeNull();
    expect(badge.shadowRoot!.querySelector('[part="label"]')).not.toBeNull();
  });

  it('dispatches omni-remove when <omni-tag> remove button is clicked', () => {
    const tag = document.createElement('omni-tag') as OmniTagElement;
    tag.setAttribute('removable', '');
    document.body.appendChild(tag);

    const onRemove = vi.fn();
    tag.addEventListener('omni-remove', onRemove);
    (tag.shadowRoot!.querySelector('[part="remove"]') as HTMLButtonElement).click();
    expect(onRemove).toHaveBeenCalledTimes(1);
  });
});
