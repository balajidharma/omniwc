import type {
  OmniAvatarAttributes,
  OmniAvatarElement,
  OmniAvatarGroupAttributes,
  OmniAvatarGroupElement,
} from './dist/index';

declare module 'vue' {
  export interface GlobalComponents {
    'omni-avatar': new () => OmniAvatarElement & { $props: OmniAvatarAttributes };
    'omni-avatar-group': new () => OmniAvatarGroupElement & { $props: OmniAvatarGroupAttributes };
  }
}
