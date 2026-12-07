# @omniwc/button

[![npm version](https://img.shields.io/npm/v/@omniwc/button)](https://www.npmjs.com/package/@omniwc/button)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://github.com/balajidharma/omniwc/blob/main/LICENSE)

Zero-dependency `<omni-button>` and `<omni-icon-button>` Web Components with variants, sizes, loading state, anchor link mode, and `::part()` styling.

- **Docs**: https://balajidharma.github.io/omniwc/components/button

## Installation

```bash
npm install @omniwc/button
```

## Usage

```ts
import '@omniwc/button';
```

```html
<omni-button color="primary">Save</omni-button>
<omni-button variant="outline" color="secondary">Cancel</omni-button>
<omni-button variant="danger" loading>Deleting...</omni-button>
<omni-icon-button label="Favorite" variant="outline">★</omni-icon-button>
```

## Attributes

- `variant`: `'solid' | 'outline' | 'ghost' | 'danger'` (default `'solid'`)
- `color`: `'primary' | 'secondary' | 'success' | 'warning' | 'danger'` or any CSS color
- `size`: `'sm' | 'md' | 'lg'` (default `'md'`)
- `loading`, `disabled`, `href`, `target`, `type` (`<omni-button>`), `label` (`<omni-icon-button>`)

## CSS Parts (`::part()`)

- `<omni-button>`: `base`, `spinner`, `label`
- `<omni-icon-button>`: `base`, `spinner`, `icon`
