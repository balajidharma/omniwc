# @omniwc/badge

[![npm version](https://img.shields.io/npm/v/@omniwc/badge)](https://www.npmjs.com/package/@omniwc/badge)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://github.com/balajidharma/omniwc/blob/main/LICENSE)

Zero-dependency `<omni-badge>` and `<omni-tag>` Web Components with solid/soft/outline variants, status dots, pill shape, and removable `omni-remove` events.

- **Docs**: https://balajidharma.github.io/omniwc/components/badge

## Installation

```bash
npm install @omniwc/badge
```

## Usage

```ts
import '@omniwc/badge';
```

```html
<omni-badge color="primary" dot pill>Active</omni-badge>
<omni-badge variant="soft" color="success">Passed</omni-badge>
<omni-tag variant="soft" color="secondary" pill removable>Web Components</omni-tag>
```

## Attributes & Events

- `variant`: `'solid' | 'soft' | 'outline'` (default `'solid'`)
- `color`: `'primary' | 'secondary' | 'success' | 'warning' | 'danger'` or any CSS color
- `size`: `'sm' | 'md' | 'lg'` (default `'md'`)
- `pill`, `dot` (`<omni-badge>`), `removable` (`<omni-tag>`)
- **Event**: `omni-remove` dispatched when `<omni-tag>` remove button is clicked

## CSS Parts (`::part()`)

- `<omni-badge>`: `base`, `dot`, `label`
- `<omni-tag>`: `base`, `label`, `remove`
