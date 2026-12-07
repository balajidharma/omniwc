export {
  progress,
  ProgressController,
  type ProgressOptions,
  type ProgressState,
  type ProgressListener,
} from './controller';

export { resolveColor, type OmniThemeColor } from './theme';

export {
  OmniProgressElement,
  defineTopElement,
  isInternalNavigationClick,
} from './top-element';

export {
  OmniLinearElement,
  defineLinearElement,
  type LinearVariant,
} from './linear-element';

export {
  OmniCircularElement,
  defineCircularElement,
  type CircularVariant,
} from './circular-element';

import { defineTopElement, type OmniProgressElement } from './top-element';
import { defineLinearElement, type OmniLinearElement, type LinearVariant } from './linear-element';
import {
  defineCircularElement,
  type OmniCircularElement,
  type CircularVariant,
} from './circular-element';
import type { OmniThemeColor } from './theme';

export function registerAll(): void {
  defineTopElement();
  defineLinearElement();
  defineCircularElement();
}

registerAll();

export type ProgressColor = OmniThemeColor | (string & {});

export interface OmniBaseAttributes {
  id?: string;
  class?: string;
  className?: string;
  style?: string | Record<string, string | number | undefined>;
  slot?: string;
  children?: unknown;
}

export interface OmniProgressAttributes extends OmniBaseAttributes {
  color?: ProgressColor;
  height?: string;
  'z-index'?: number | string;
  speed?: number | string;
  delay?: number | string;
  trickle?: boolean | 'true' | 'false';
  'auto-links'?: boolean | 'true' | 'false' | '';
  indeterminate?: boolean | 'true' | 'false' | '';
  spinner?: boolean | 'true' | 'false' | '';
  position?: 'top' | 'bottom';
}

export interface OmniLinearAttributes extends OmniBaseAttributes {
  value?: number | string;
  buffer?: number | string;
  variant?: LinearVariant;
  height?: string;
  radius?: string;
  color?: ProgressColor;
  'track-color'?: ProgressColor;
}

export interface OmniCircularAttributes extends OmniBaseAttributes {
  value?: number | string;
  variant?: CircularVariant;
  size?: number | string;
  thickness?: number | string;
  color?: ProgressColor;
  'track-color'?: ProgressColor;
}

declare global {
  interface HTMLElementTagNameMap {
    'omni-progress-route': OmniProgressElement;
    'omni-progress-linear': OmniLinearElement;
    'omni-progress-circular': OmniCircularElement;
  }

  namespace JSX {
    interface IntrinsicElements {
      'omni-progress-route': OmniProgressAttributes;
      'omni-progress-linear': OmniLinearAttributes;
      'omni-progress-circular': OmniCircularAttributes;
    }
  }
}

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'omni-progress-route': OmniProgressAttributes;
      'omni-progress-linear': OmniLinearAttributes;
      'omni-progress-circular': OmniCircularAttributes;
    }
  }
}
