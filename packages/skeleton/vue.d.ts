import type { OmniSkeletonAttributes, OmniSkeletonElement } from './dist/index';

declare module 'vue' {
  export interface GlobalComponents {
    'omni-skeleton': new () => OmniSkeletonElement & { $props: OmniSkeletonAttributes };
  }
}
