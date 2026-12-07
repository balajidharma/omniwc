export const BaseElement: typeof HTMLElement =
  typeof HTMLElement !== 'undefined' ? HTMLElement : (class {} as typeof HTMLElement);

const sheetCache = new Map<string, CSSStyleSheet>();

function supportsConstructableSheets(shadow: ShadowRoot): boolean {
  return (
    typeof CSSStyleSheet !== 'undefined' &&
    'replaceSync' in CSSStyleSheet.prototype &&
    Array.isArray(shadow.adoptedStyleSheets)
  );
}

/**
 * Base class for `@omniwc/*` Web Components.
 * Provides SSR-safe `HTMLElement` inheritance, Shadow DOM setup with
 * `adoptedStyleSheets` (and `<style>` fallback), internal `:host` CSS var
 * injection without mutating host `this.style`, and typed `CustomEvent` emission.
 */
export class OmniElement extends BaseElement {
  protected shadow: ShadowRoot | null = null;
  private dynamicStyleEl: HTMLStyleElement | null = null;

  constructor(baseStyles = '') {
    super();
    if (typeof this.attachShadow === 'function') {
      const shadow = this.attachShadow({ mode: 'open' });
      this.shadow = shadow;

      if (baseStyles) {
        if (supportsConstructableSheets(shadow)) {
          let sheet = sheetCache.get(baseStyles);
          if (!sheet) {
            sheet = new CSSStyleSheet();
            sheet.replaceSync(baseStyles);
            sheetCache.set(baseStyles, sheet);
          }
          shadow.adoptedStyleSheets = [...shadow.adoptedStyleSheets, sheet];
        } else {
          const style = document.createElement('style');
          style.textContent = baseStyles;
          shadow.appendChild(style);
        }
      }

      const dynamicStyle = document.createElement('style');
      shadow.appendChild(dynamicStyle);
      this.dynamicStyleEl = dynamicStyle;
    }
  }

  /**
   * Writes CSS custom properties or `:host` declarations into an internal
   * Shadow DOM `<style>` element so the host's `style` attribute is never mutated.
   */
  protected setHostVars(vars: Record<string, string | number | null | undefined>): void {
    if (!this.dynamicStyleEl) return;
    const entries = Object.entries(vars)
      .filter(([, value]) => value !== null && value !== undefined && value !== '')
      .map(([key, value]) => `${key}: ${value};`);
    this.dynamicStyleEl.textContent = entries.length ? `:host { ${entries.join(' ')} }` : '';
  }

  /**
   * Dispatches a bubbling, composed, cancelable `CustomEvent` from the host element.
   */
  protected emit<T = unknown>(
    name: string,
    detail?: T,
    options?: Omit<CustomEventInit<T>, 'detail'>,
  ): boolean {
    if (typeof CustomEvent === 'undefined') return true;
    return this.dispatchEvent(
      new CustomEvent<T>(name, {
        bubbles: true,
        composed: true,
        cancelable: true,
        ...options,
        detail,
      }),
    );
  }
}

/**
 * Idempotently defines a custom element in browser environments.
 */
export function defineElement(tagName: string, ctor: CustomElementConstructor): void {
  if (typeof customElements !== 'undefined' && !customElements.get(tagName)) {
    customElements.define(tagName, ctor);
  }
}

/**
 * Shared JSX base attributes for all `@omniwc/*` custom elements.
 */
export interface OmniBaseAttributes {
  id?: string;
  class?: string;
  className?: string;
  style?: string | Record<string, string | number | undefined>;
  slot?: string;
  part?: string;
  dir?: 'ltr' | 'rtl' | 'auto';
  children?: unknown;
}
