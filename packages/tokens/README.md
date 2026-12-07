# `@omniwc/tokens`

Shared CSS design tokens (`--omni-color-*`, `--omni-radius-*`, `--omni-space-*`, `.dark` mode) and TypeScript color helpers for `@omniwc/*` Web Components, with automatic fallbacks to shadcn/Tailwind CSS variables (`--primary`, `--secondary`, `--destructive`, `--radius`).

## Usage

```css
@import '@omniwc/tokens/tokens.css';
```

Or in JS/TS:

```ts
import '@omniwc/tokens/tokens.css';
import { resolveColor } from '@omniwc/tokens';
```
