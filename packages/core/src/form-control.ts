import { OmniElement } from './element';

/**
 * Base class for form-associated `@omniwc/*` Web Components backed by `ElementInternals`.
 */
export class OmniFormElement extends OmniElement {
  static formAssociated = true;
  protected internals: ElementInternals | null = null;

  constructor(baseStyles = '') {
    super(baseStyles);
    if (typeof this.attachInternals === 'function') {
      try {
        this.internals = this.attachInternals();
      } catch {
        this.internals = null;
      }
    }
  }

  get form(): HTMLFormElement | null {
    return this.internals?.form ?? null;
  }

  get name(): string {
    return this.getAttribute('name') ?? '';
  }

  set name(val: string) {
    this.setAttribute('name', val);
  }

  get disabled(): boolean {
    return this.hasAttribute('disabled') && this.getAttribute('disabled') !== 'false';
  }

  set disabled(val: boolean) {
    if (val) {
      this.setAttribute('disabled', '');
    } else {
      this.removeAttribute('disabled');
    }
  }

  get required(): boolean {
    return this.hasAttribute('required') && this.getAttribute('required') !== 'false';
  }

  set required(val: boolean) {
    if (val) {
      this.setAttribute('required', '');
    } else {
      this.removeAttribute('required');
    }
  }

  protected syncFormValue(value: File | string | FormData | null): void {
    this.internals?.setFormValue(value);
  }

  protected syncValidity(
    flags: ValidityStateFlags,
    message?: string,
    anchor?: HTMLElement,
  ): void {
    this.internals?.setValidity(flags, message, anchor);
  }

  checkValidity(): boolean {
    return this.internals?.checkValidity() ?? true;
  }

  reportValidity(): boolean {
    return this.internals?.reportValidity() ?? true;
  }
}
