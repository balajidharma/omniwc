import { OmniElement, defineElement, type OmniBaseAttributes } from '@omniwc/core';

export type DividerOrientation = 'horizontal' | 'vertical';

const DIVIDER_STYLES = `
:host {
  display: block;
  font-family: var(--omni-font-sans, system-ui, sans-serif);
}

:host([orientation="vertical"]) {
  display: inline-flex;
  height: 100%;
}

.base {
  display: flex;
  align-items: center;
  width: 100%;
  margin-block: var(--divider-spacing, var(--omni-space-4, 1rem));
  color: var(--omni-color-text, #64748b);
  font-size: 0.75rem;
}

:host([orientation="vertical"]) .base {
  flex-direction: column;
  width: auto;
  height: 100%;
  margin-block: 0;
  margin-inline: var(--divider-spacing, var(--omni-space-4, 1rem));
}

.line {
  flex: 1;
  height: 1px;
  background: var(--omni-color-border, #e2e8f0);
}

:host([orientation="vertical"]) .line {
  width: 1px;
  height: auto;
}

.label {
  padding-inline: var(--omni-space-3, 0.75rem);
  white-space: nowrap;
}

.label[data-empty="true"] {
  display: none;
}

.label[data-empty="true"] + .line {
  display: none;
}
`;

export class OmniDividerElement extends OmniElement {
  static observedAttributes = ['orientation', 'spacing'];

  private baseEl: HTMLDivElement | null = null;
  private labelEl: HTMLSpanElement | null = null;
  private slotEl: HTMLSlotElement | null = null;

  constructor() {
    super(DIVIDER_STYLES);
    if (this.shadow) {
      const base = document.createElement('div');
      base.className = 'base';
      base.setAttribute('part', 'base');
      base.setAttribute('role', 'separator');

      const lineBefore = document.createElement('span');
      lineBefore.className = 'line';
      lineBefore.setAttribute('part', 'line');

      const label = document.createElement('span');
      label.className = 'label';
      label.setAttribute('part', 'label');
      label.setAttribute('data-empty', 'true');
      const slot = document.createElement('slot');
      slot.addEventListener('slotchange', () => this.syncLabel());
      label.appendChild(slot);

      const lineAfter = document.createElement('span');
      lineAfter.className = 'line';
      lineAfter.setAttribute('part', 'line');

      base.append(lineBefore, label, lineAfter);
      this.shadow.appendChild(base);

      this.baseEl = base;
      this.labelEl = label;
      this.slotEl = slot;
    }
  }

  connectedCallback(): void {
    this.render();
    this.syncLabel();
  }

  attributeChangedCallback(): void {
    this.render();
  }

  private syncLabel(): void {
    if (!this.labelEl || !this.slotEl) return;
    const nodes = this.slotEl.assignedNodes({ flatten: true });
    const hasContent = nodes.some((n) => (n.textContent ?? '').trim().length > 0 || n.nodeType === 1);
    this.labelEl.setAttribute('data-empty', String(!hasContent));
  }

  private render(): void {
    this.setHostVars({ '--divider-spacing': this.getAttribute('spacing') });
    if (this.baseEl) {
      const orientation = this.getAttribute('orientation') === 'vertical' ? 'vertical' : 'horizontal';
      this.baseEl.setAttribute('aria-orientation', orientation);
    }
  }
}

export function defineDividerElement(tagName = 'omni-divider'): void {
  defineElement(tagName, OmniDividerElement);
}

defineDividerElement();

export interface OmniDividerAttributes extends OmniBaseAttributes {
  orientation?: DividerOrientation;
  spacing?: string;
}

declare global {
  interface HTMLElementTagNameMap {
    'omni-divider': OmniDividerElement;
  }
  namespace JSX {
    interface IntrinsicElements {
      'omni-divider': OmniDividerAttributes;
    }
  }
}

declare namespace svelteHTML {
  interface IntrinsicElements {
    'omni-divider': OmniDividerAttributes;
  }
}

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'omni-divider': OmniDividerAttributes;
    }
  }
}
