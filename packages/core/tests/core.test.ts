import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  DismissableLayer,
  FocusTrap,
  OmniElement,
  OmniFormElement,
  RovingTabIndex,
  defineElement,
} from '../src/index';

class TestElement extends OmniElement {
  constructor() {
    super(':host { display: block; } .box { color: var(--test-color, red); }');
    if (this.shadow) {
      const box = document.createElement('div');
      box.className = 'box';
      this.shadow.appendChild(box);
    }
  }

  setTestColor(color: string): void {
    this.setHostVars({ '--test-color': color });
  }

  triggerEvent(): boolean {
    return this.emit('omni-test', { ok: true });
  }
}

defineElement('omni-test-el', TestElement);

class TestInput extends OmniFormElement {
  setValue(val: string): void {
    this.syncFormValue(val);
  }
}

defineElement('omni-test-input', TestInput);

describe('@omniwc/core', () => {
  beforeEach(() => {
    document.body.innerHTML = '';
  });

  it('sets host CSS vars inside Shadow DOM without mutating host style', () => {
    const el = document.createElement('omni-test-el') as TestElement;
    document.body.appendChild(el);
    el.setTestColor('blue');

    expect(el.hasAttribute('style')).toBe(false);
    const styles = Array.from(el.shadowRoot!.querySelectorAll('style'))
      .map((s) => s.textContent ?? '')
      .join('\n');
    expect(styles).toContain('--test-color: blue;');
  });

  it('emits composed bubbling CustomEvents', () => {
    const el = document.createElement('omni-test-el') as TestElement;
    document.body.appendChild(el);
    const listener = vi.fn();
    document.body.addEventListener('omni-test', listener);

    el.triggerEvent();
    expect(listener).toHaveBeenCalledTimes(1);
    expect((listener.mock.calls[0]![0] as CustomEvent).detail).toEqual({ ok: true });
  });

  it('supports OmniFormElement disabled/required/name attributes', () => {
    const el = document.createElement('omni-test-input') as TestInput;
    el.name = 'username';
    el.disabled = true;
    el.required = true;
    el.setValue('alice');

    expect(el.name).toBe('username');
    expect(el.disabled).toBe(true);
    expect(el.required).toBe(true);
  });

  it('supports RovingTabIndex and DismissableLayer', () => {
    const container = document.createElement('div');
    const b1 = document.createElement('button');
    const b2 = document.createElement('button');
    container.append(b1, b2);
    document.body.appendChild(container);

    const roving = new RovingTabIndex(() => [b1, b2], 'horizontal');
    roving.sync(0);
    expect(b1.getAttribute('tabindex')).toBe('0');
    expect(b2.getAttribute('tabindex')).toBe('-1');

    const next = roving.handleKeyDown(new KeyboardEvent('keydown', { key: 'ArrowRight' }));
    expect(next).toBe(1);
    expect(b2.getAttribute('tabindex')).toBe('0');

    const onDismiss = vi.fn();
    const layer = new DismissableLayer(container, onDismiss);
    layer.mount();
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    expect(onDismiss).toHaveBeenCalledWith('escape');
    layer.unmount();

    const trap = new FocusTrap(container);
    trap.activate();
    trap.deactivate(false);
  });
});
