import type {
  OmniCircularAttributes,
  OmniCircularElement,
  OmniLinearAttributes,
  OmniLinearElement,
  OmniRouteAttributes,
  OmniRouteElement,
} from './dist/index';

declare module 'vue' {
  export interface GlobalComponents {
    'omni-progress-route': new () => OmniRouteElement & { $props: OmniRouteAttributes };
    'omni-progress-linear': new () => OmniLinearElement & { $props: OmniLinearAttributes };
    'omni-progress-circular': new () => OmniCircularElement & { $props: OmniCircularAttributes };
  }
}
