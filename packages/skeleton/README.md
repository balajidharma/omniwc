# @omniwc/skeleton

[![npm version](https://img.shields.io/npm/v/@omniwc/skeleton)](https://www.npmjs.com/package/@omniwc/skeleton)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://github.com/balajidharma/omniwc/blob/main/LICENSE)

Zero-dependency `<omni-skeleton>` loading placeholder Web Component supporting `text`, `circle`, and `rect` variants with `prefers-reduced-motion` support.

- **Docs**: https://balajidharma.github.io/omniwc/components/skeleton

## Installation

```bash
npm install @omniwc/skeleton
```

## Usage

```ts
import '@omniwc/skeleton';
```

```html
<omni-skeleton variant="circle" width="40px" height="40px"></omni-skeleton>
<omni-skeleton width="180px" height="16px"></omni-skeleton>
<omni-skeleton variant="rect" width="100%" height="64px" radius="8px"></omni-skeleton>
```

## Attributes

- `variant`: `'text' | 'circle' | 'rect'` (default `'text'`)
- `width`, `height`, `radius`
- `animated`: `'true' | 'false'` (default `true`)

## CSS Parts (`::part()`)

- `<omni-skeleton>`: `base`
