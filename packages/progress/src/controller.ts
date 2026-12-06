export interface ProgressOptions {
  /** Minimum progress value (0..1). Default: 0.08 */
  minimum?: number;
  /** Whether to automatically trickle forward. Default: true */
  trickle?: boolean;
  /** Trickle interval in ms. Default: 200 */
  trickleSpeed?: number;
  /** Transition speed in ms. Default: 200 */
  speed?: number;
  /** CSS easing function. Default: 'ease' */
  easing?: string;
  /** Delay in ms before showing the bar (prevents flash on fast loads). Default: 0 */
  delay?: number;
  /** Primary bar color. */
  color?: string;
  /** Bar height (e.g. '3px'). */
  height?: string;
  /** Bar z-index. */
  zIndex?: number;
  /** Show corner spinner. Default: false */
  showSpinner?: boolean;
}

export interface ProgressState {
  status: number | null;
  activeCount: number;
  indeterminate: boolean;
  options: Required<ProgressOptions>;
}

export type ProgressListener = (state: ProgressState) => void;

const DEFAULT_OPTIONS: Required<ProgressOptions> = {
  minimum: 0.08,
  trickle: true,
  trickleSpeed: 200,
  speed: 200,
  easing: 'ease',
  delay: 0,
  color: '#29d',
  height: '3px',
  zIndex: 9999,
  showSpinner: false,
};

function clamp(n: number, min: number, max: number): number {
  if (n < min) return min;
  if (n > max) return max;
  return n;
}

/**
 * NProgress-compatible progress controller with concurrent ref-counting and
 * configurable delay to prevent flashes on fast transitions.
 */
export class ProgressController {
  private status: number | null = null;
  private activeCount = 0;
  private indeterminate = false;
  private options: Required<ProgressOptions> = { ...DEFAULT_OPTIONS };
  private listeners = new Set<ProgressListener>();

  private trickleTimer: ReturnType<typeof setInterval> | null = null;
  private delayTimer: ReturnType<typeof setTimeout> | null = null;
  private hideTimer: ReturnType<typeof setTimeout> | null = null;

  configure(options: ProgressOptions): this {
    this.options = { ...this.options, ...options };
    this.emit();
    return this;
  }

  getOptions(): Required<ProgressOptions> {
    return { ...this.options };
  }

  getStatus(): number | null {
    return this.status;
  }

  getState(): ProgressState {
    return {
      status: this.status,
      activeCount: this.activeCount,
      indeterminate: this.indeterminate,
      options: { ...this.options },
    };
  }

  isStarted(): boolean {
    return typeof this.status === 'number' || this.delayTimer !== null;
  }

  subscribe(listener: ProgressListener): () => void {
    this.listeners.add(listener);
    listener(this.getState());
    return () => {
      this.listeners.delete(listener);
    };
  }

  start(indeterminate = false): this {
    this.clearHideTimer();
    this.activeCount += 1;

    if (this.activeCount > 1) {
      if (indeterminate) {
        this.indeterminate = true;
        this.emit();
      }
      return this;
    }

    this.indeterminate = indeterminate;

    if (this.options.delay > 0) {
      this.clearDelayTimer();
      this.delayTimer = setTimeout(() => {
        this.delayTimer = null;
        if (this.activeCount > 0) {
          this.beginProgress();
        }
      }, this.options.delay);
      return this;
    }

    this.beginProgress();
    return this;
  }

  set(n: number): this {
    const started = typeof this.status === 'number';
    const clamped = clamp(n, this.options.minimum, 1);
    this.status = clamped === 1 ? 1 : clamped;
    this.indeterminate = false;

    if (clamped === 1) {
      this.stopTrickle();
      this.activeCount = 0;
      this.emit();
      this.scheduleHide();
      return this;
    }

    if (!started) {
      if (this.activeCount === 0) {
        this.activeCount = 1;
      }
      if (this.options.trickle) {
        this.startTrickle();
      }
    }

    this.emit();
    return this;
  }

  inc(amount?: number): this {
    let n = this.status;
    if (n === null) {
      return this.start();
    }
    if (n >= 1) {
      return this;
    }

    let delta = amount;
    if (typeof delta !== 'number') {
      if (n >= 0 && n < 0.2) delta = 0.1;
      else if (n >= 0.2 && n < 0.5) delta = 0.04;
      else if (n >= 0.5 && n < 0.8) delta = 0.02;
      else if (n >= 0.8 && n < 0.99) delta = 0.005;
      else delta = 0;
    }

    n = clamp(n + delta, 0, 0.994);
    return this.set(n);
  }

  done(force = false): this {
    if (!force && this.activeCount > 0) {
      this.activeCount -= 1;
      if (this.activeCount > 0) {
        return this;
      }
    } else if (force) {
      this.activeCount = 0;
    }

    // If still waiting for delay timer, cancel before ever showing.
    if (this.delayTimer !== null) {
      this.clearDelayTimer();
      this.indeterminate = false;
      this.emit();
      return this;
    }

    if (this.status === null) {
      this.indeterminate = false;
      this.emit();
      return this;
    }

    this.inc(0.3 + 0.5 * Math.random());
    return this.set(1);
  }

  reset(): this {
    this.clearDelayTimer();
    this.clearHideTimer();
    this.stopTrickle();
    this.status = null;
    this.activeCount = 0;
    this.indeterminate = false;
    this.options = { ...DEFAULT_OPTIONS };
    this.emit();
    return this;
  }

  private beginProgress(): void {
    if (this.status === null) {
      this.status = this.options.minimum;
    }
    if (!this.indeterminate && this.options.trickle) {
      this.startTrickle();
    }
    this.emit();
  }

  private startTrickle(): void {
    this.stopTrickle();
    this.trickleTimer = setInterval(() => {
      if (this.status !== null && !this.indeterminate) {
        this.inc();
      }
    }, this.options.trickleSpeed);
  }

  private stopTrickle(): void {
    if (this.trickleTimer !== null) {
      clearInterval(this.trickleTimer);
      this.trickleTimer = null;
    }
  }

  private scheduleHide(): void {
    this.clearHideTimer();
    this.hideTimer = setTimeout(() => {
      this.hideTimer = null;
      this.status = null;
      this.indeterminate = false;
      this.emit();
    }, this.options.speed);
  }

  private clearDelayTimer(): void {
    if (this.delayTimer !== null) {
      clearTimeout(this.delayTimer);
      this.delayTimer = null;
    }
  }

  private clearHideTimer(): void {
    if (this.hideTimer !== null) {
      clearTimeout(this.hideTimer);
      this.hideTimer = null;
    }
  }

  private emit(): void {
    const state = this.getState();
    for (const listener of this.listeners) {
      listener(state);
    }
  }
}

export const progress = new ProgressController();
