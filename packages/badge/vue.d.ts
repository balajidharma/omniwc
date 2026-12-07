import type {
  OmniBadgeAttributes,
  OmniBadgeElement,
  OmniTagAttributes,
  OmniTagElement,
} from './dist/index';

declare module 'vue' {
  export interface GlobalComponents {
    'omni-badge': new () => OmniBadgeElement & { $props: OmniBadgeAttributes };
    'omni-tag': new () => OmniTagElement & { $props: OmniTagAttributes };
  }
}
