import { OmniElement, defineElement, type OmniBaseAttributes } from '@omniwc/core';
import { resolveColor, type OmniSize, type OmniThemeColor } from '@omniwc/tokens';

export type BadgeVariant = 'solid' | 'soft' | 'outline';
export type BadgeColor = OmniThemeColor | (string & {});

const BADGE_STYLES = `
:host {
  display: inline-flex;
  font-family: var(--omni-font-sans, system-ui, sans-serif);
}

.base {
  display: inline-flex;
  align-items: center;
  gap: var(--omni-space-1, 0.25rem);
  padding-block: 0.125rem;
  padding-inline: var(--omni-space-2, 0.5rem);
  font-size: 0.75rem;
  font-weight: 500;
  line-height: 1.25rem;
  border-radius: var(--omni-radius-md, 0.375rem);
  border: 1px solid transparent;
  background: var(--badge-color, var(--omni-color-primary, var(--primary, #3b82f6)));
  color: #ffffff;
  white-space: nowrap;
}

:host([pill]) .base {
  border-radius: var(--omni-radius-full, 9999px);
}

:host([size="sm"]) .base {
  font-size: 0.6875rem;
  padding-inline: 0.375rem;
}

:host([size="lg"]) .base {
  font-size: 0.875rem;
  padding-inline: var(--omni-space-3, 0.75rem);
}

:host([variant="soft"]) .base {
  background: color-mix(in srgb, var(--badge-color, var(--omni-color-primary, #3b82f6)) 15%, transparent);
  color: var(--badge-color, var(--omni-color-primary, #3b82f6));
}

:host([variant="outline"]) .base {
  background: transparent;
  border-color: var(--badge-color, var(--omni-color-primary, #3b82f6));
  color: var(--badge-color, var(--omni-color-primary, #3b82f6));
}

.dot {
  display: none;
  width: 0.375rem;
  height: 0.375rem;
  border-radius: 50%;
  background: currentColor;
}

:host([dot]) .dot {
  display: inline-block;
}
`;

export class OmniBadgeElement extends OmniElement {
  static observedAttributes = ['variant', 'color', 'size', 'dot', 'pill'];

  constructor() {
    super(BADGE_STYLES);
    if (this.shadow) {
      const base = document.createElement('span');
      base.className = 'base';
      base.setAttribute('part', 'base');

      const dot = document.createElement('span');
      dot.className = 'dot';
      dot.setAttribute('part', 'dot');
      dot.setAttribute('aria-hidden', 'true');

      const label = document.createElement('span');
      label.className = 'label';
      label.setAttribute('part', 'label');
      label.appendChild(document.createElement('slot'));

      base.append(dot, label);
      this.shadow.appendChild(base);
    }
  }

  connectedCallback(): void {
    this.render();
  }

  attributeChangedCallback(): void {
    this.render();
  }

  private render(): void {
    this.setHostVars({ '--badge-color': resolveColor(this.getAttribute('color')) });
  }
}

const TAG_STYLES = `
${BADGE_STYLES}
.remove {
  display: none;
  align-items: center;
  justify-content: center;
  border: none;
  background: transparent;
  color: inherit;
  cursor: pointer;
  padding: 0;
  margin-inline-start: 0.125rem;
  font-size: 0.875em;
  line-height: 1;
  opacity: 0.8;
}
.remove:hover {
  opacity: 1;
}
:host([removable]) .remove {
  display: inline-flex;
}
`;

export class OmniTagElement extends OmniElement {
  static observedAttributes = ['variant', 'color', 'size', 'removable', 'pill'];

  constructor() {
    super(TAG_STYLES);
    if (this.shadow) {
      const base = document.createElement('span');
      base.className = 'base';
      base.setAttribute('part', 'base');

      const label = document.createElement('span');
      label.className = 'label';
      label.setAttribute('part', 'label');
      label.appendChild(document.createElement('slot'));

      const removeBtn = document.createElement('button');
      removeBtn.type = 'button';
      removeBtn.className = 'remove';
      removeBtn.setAttribute('part', 'remove');
      removeBtn.setAttribute('aria-label', 'Remove');
      removeBtn.textContent = '×';
      removeBtn.addEventListener('click', () => {
        this.emit('omni-remove');
      });

      base.append(label, removeBtn);
      this.shadow.appendChild(base);
    }
  }

  connectedCallback(): void {
    this.render();
  }

  attributeChangedCallback(): void {
    this.render();
  }

  private render(): void {
    this.setHostVars({ '--badge-color': resolveColor(this.getAttribute('color')) });
  }
}

export function defineBadgeElements(): void {
  defineElement('omni-badge', OmniBadgeElement);
  defineElement('omni-tag', OmniTagElement);
}

defineBadgeElements();

export interface OmniBadgeAttributes extends OmniBaseAttributes {
  variant?: BadgeVariant;
  color?: BadgeColor;
  size?: OmniSize;
  dot?: boolean | 'true' | 'false' | '';
  pill?: boolean | 'true' | 'false' | '';
}

export interface OmniTagAttributes extends OmniBaseAttributes {
  variant?: BadgeVariant;
  color?: BadgeColor;
  size?: OmniSize;
  removable?: boolean | 'true' | 'false' | '';
  pill?: boolean | 'true' | 'false' | '';
}

declare global {
  interface HTMLElementTagNameMap {
    'omni-badge': OmniBadgeElement;
    'omni-tag': OmniTagElement;
  }
  namespace JSX {
    interface IntrinsicElements {
      'omni-badge': OmniBadgeAttributes;
      'omni-tag': OmniTagAttributes;
    }
  }
}

declare namespace svelteHTML {
  interface IntrinsicElements {
    'omni-badge': OmniBadgeAttributes;
    'omni-tag': OmniTagAttributes;
  }
}

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'omni-badge': OmniBadgeAttributes;
      'omni-tag': OmniTagAttributes;
    }
  }
}
