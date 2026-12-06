export {
  progress,
  ProgressController,
  type ProgressOptions,
  type ProgressState,
  type ProgressListener,
} from './controller';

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

import { defineTopElement } from './top-element';
import { defineLinearElement } from './linear-element';
import { defineCircularElement } from './circular-element';

export function registerAll(): void {
  defineTopElement();
  defineLinearElement();
  defineCircularElement();
}

registerAll();
