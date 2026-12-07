# @omniwc/avatar

[![npm version](https://img.shields.io/npm/v/@omniwc/avatar)](https://www.npmjs.com/package/@omniwc/avatar)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://github.com/balajidharma/omniwc/blob/main/LICENSE)

Zero-dependency `<omni-avatar>` and `<omni-avatar-group>` Web Components with automatic image error fallback to initials, circle/square shapes, and status indicators.

- **Docs**: https://balajidharma.github.io/omniwc/components/avatar

## Installation

```bash
npm install @omniwc/avatar
```

## Usage

```ts
import '@omniwc/avatar';
```

```html
<omni-avatar alt="Balaji Dharma" status="online"></omni-avatar>
<omni-avatar initials="OW" shape="square" status="busy"></omni-avatar>

<omni-avatar-group>
  <omni-avatar alt="Alice" size="sm"></omni-avatar>
  <omni-avatar alt="Bob" size="sm"></omni-avatar>
</omni-avatar-group>
```

## Attributes

- `src`, `alt`, `initials`
- `size`: `'sm' | 'md' | 'lg' | number | string`
- `shape`: `'circle' | 'square'` (default `'circle'`)
- `status`: `'online' | 'offline' | 'busy' | 'away'`

## CSS Parts (`::part()`)

- `<omni-avatar>`: `base`, `image`, `fallback`, `status`
- `<omni-avatar-group>`: `base`
