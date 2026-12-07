import type { OmniDividerAttributes, OmniDividerElement } from './dist/index';

declare module 'vue' {
  export interface GlobalComponents {
    'omni-divider': new () => OmniDividerElement & { $props: OmniDividerAttributes };
  }
}
