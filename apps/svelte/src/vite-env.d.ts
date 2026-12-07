import type {
  OmniCircularAttributes,
  OmniLinearAttributes,
  OmniRouteAttributes,
} from '@omniwc/progress';

declare namespace svelteHTML {
  interface IntrinsicElements {
    'omni-progress-route': OmniRouteAttributes;
    'omni-progress-linear': OmniLinearAttributes;
    'omni-progress-circular': OmniCircularAttributes;
  }
}
