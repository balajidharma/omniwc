const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

export function getFocusableElements(root: ParentNode): HTMLElement[] {
  return Array.from(root.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
    (el) => !el.hasAttribute('hidden') && el.getAttribute('aria-hidden') !== 'true',
  );
}

/**
 * Traps Tab/Shift+Tab keyboard focus inside `container` while active.
 */
export class FocusTrap {
  private active = false;
  private previouslyFocused: HTMLElement | null = null;
  private handler: ((e: KeyboardEvent) => void) | null = null;

  constructor(private container: HTMLElement) {}

  activate(): void {
    if (this.active || typeof document === 'undefined') return;
    this.active = true;
    this.previouslyFocused = document.activeElement as HTMLElement | null;

    const focusables = getFocusableElements(this.container);
    focusables[0]?.focus();

    this.handler = (event: KeyboardEvent) => {
      if (event.key !== 'Tab') return;
      const items = getFocusableElements(this.container);
      if (items.length === 0) return;

      const first = items[0]!;
      const last = items[items.length - 1]!;
      const activeEl = document.activeElement;

      if (event.shiftKey && activeEl === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && activeEl === last) {
        event.preventDefault();
        first.focus();
      }
    };

    this.container.addEventListener('keydown', this.handler);
  }

  deactivate(restoreFocus = true): void {
    if (!this.active) return;
    this.active = false;
    if (this.handler) {
      this.container.removeEventListener('keydown', this.handler);
      this.handler = null;
    }
    if (restoreFocus && this.previouslyFocused?.focus) {
      this.previouslyFocused.focus();
    }
    this.previouslyFocused = null;
  }
}

/**
 * Manages arrow-key roving `tabindex` across a list of elements (tabs, menus, radio groups).
 */
export class RovingTabIndex {
  private index = 0;

  constructor(
    private getItems: () => HTMLElement[],
    private orientation: 'horizontal' | 'vertical' | 'both' = 'horizontal',
  ) {}

  sync(activeIndex = this.index): void {
    const items = this.getItems();
    if (items.length === 0) return;
    this.index = Math.max(0, Math.min(activeIndex, items.length - 1));
    items.forEach((el, i) => {
      el.setAttribute('tabindex', i === this.index ? '0' : '-1');
    });
  }

  handleKeyDown(event: KeyboardEvent): number {
    const items = this.getItems();
    if (items.length === 0) return -1;

    const isHorizontal = this.orientation === 'horizontal' || this.orientation === 'both';
    const isVertical = this.orientation === 'vertical' || this.orientation === 'both';

    let next = this.index;
    if ((isHorizontal && event.key === 'ArrowRight') || (isVertical && event.key === 'ArrowDown')) {
      next = (this.index + 1) % items.length;
    } else if ((isHorizontal && event.key === 'ArrowLeft') || (isVertical && event.key === 'ArrowUp')) {
      next = (this.index - 1 + items.length) % items.length;
    } else if (event.key === 'Home') {
      next = 0;
    } else if (event.key === 'End') {
      next = items.length - 1;
    } else {
      return -1;
    }

    event.preventDefault();
    this.sync(next);
    items[next]?.focus();
    return next;
  }
}

/**
 * Stack-aware Escape key and outside-click dismissal controller for overlays.
 */
export class DismissableLayer {
  private static stack: DismissableLayer[] = [];
  private keyHandler: ((e: KeyboardEvent) => void) | null = null;
  private pointerHandler: ((e: PointerEvent) => void) | null = null;

  constructor(
    private element: HTMLElement,
    private onDismiss: (reason: 'escape' | 'outside-click') => void,
  ) {}

  mount(): void {
    if (typeof document === 'undefined') return;
    DismissableLayer.stack.push(this);

    this.keyHandler = (event: KeyboardEvent) => {
      const top = DismissableLayer.stack[DismissableLayer.stack.length - 1];
      if (top === this && event.key === 'Escape') {
        this.onDismiss('escape');
      }
    };

    this.pointerHandler = (event: PointerEvent) => {
      const top = DismissableLayer.stack[DismissableLayer.stack.length - 1];
      if (top !== this) return;
      const path = event.composedPath();
      if (!path.includes(this.element)) {
        this.onDismiss('outside-click');
      }
    };

    document.addEventListener('keydown', this.keyHandler);
    document.addEventListener('pointerdown', this.pointerHandler, true);
  }

  unmount(): void {
    const idx = DismissableLayer.stack.indexOf(this);
    if (idx !== -1) DismissableLayer.stack.splice(idx, 1);

    if (typeof document !== 'undefined') {
      if (this.keyHandler) document.removeEventListener('keydown', this.keyHandler);
      if (this.pointerHandler) document.removeEventListener('pointerdown', this.pointerHandler, true);
    }
    this.keyHandler = null;
    this.pointerHandler = null;
  }
}
