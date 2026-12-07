import type {
  OmniButtonAttributes,
  OmniButtonElement,
  OmniIconButtonAttributes,
  OmniIconButtonElement,
} from './dist/index';

declare module 'vue' {
  export interface GlobalComponents {
    'omni-button': new () => OmniButtonElement & { $props: OmniButtonAttributes };
    'omni-icon-button': new () => OmniIconButtonElement & { $props: OmniIconButtonAttributes };
  }
}
