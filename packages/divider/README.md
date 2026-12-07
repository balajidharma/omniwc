# @omniwc/divider

[![npm version](https://img.shields.io/npm/v/@omniwc/divider)](https://www.npmjs.com/package/@omniwc/divider)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://github.com/balajidharma/omniwc/blob/main/LICENSE)

Zero-dependency `<omni-divider>` Web Component supporting horizontal and vertical orientations, custom spacing, and an optional centered label `<slot>`.

- **Docs**: https://balajidharma.github.io/omniwc/components/divider

## Installation

```bash
npm install @omniwc/divider
```

## Usage

```ts
import '@omniwc/divider';
```

```html
<omni-divider></omni-divider>
<omni-divider>OR</omni-divider>
<omni-divider orientation="vertical" spacing="12px"></omni-divider>
```

## Attributes & Slots

- `orientation`: `'horizontal' | 'vertical'` (default `'horizontal'`)
- `spacing`: CSS length (default `var(--omni-space-4, 1rem)`)
- Default `<slot>`: optional centered label

## CSS Parts (`::part()`)

- `<omni-divider>`: `base`, `line`, `label`
