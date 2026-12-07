import { beforeEach, describe, expect, it } from 'vitest';
import { OmniAvatarElement, OmniAvatarGroupElement } from '../src/index';

describe('@omniwc/avatar', () => {
  beforeEach(() => {
    document.body.innerHTML = '';
  });

  it('derives initials fallback from alt and exposes ::part()', () => {
    expect(customElements.get('omni-avatar')).toBe(OmniAvatarElement);
    expect(customElements.get('omni-avatar-group')).toBe(OmniAvatarGroupElement);

    const avatar = document.createElement('omni-avatar') as OmniAvatarElement;
    avatar.setAttribute('alt', 'Balaji Dharma');
    avatar.setAttribute('status', 'online');
    document.body.appendChild(avatar);

    expect(avatar.hasAttribute('style')).toBe(false);
    expect(avatar.shadowRoot!.querySelector('[part="fallback"]')!.textContent).toBe('BD');
    expect(avatar.shadowRoot!.querySelector('[part="status"]')).not.toBeNull();
  });
});
