<script setup lang="ts">
import '../../packages/avatar/src/index';
</script>

# Avatar (`@omniwc/avatar`)

Zero-dependency `<omni-avatar>` and `<omni-avatar-group>` Web Components with automatic image error fallback to initials, shapes, and status indicators.

## Installation

::: code-group

```bash [npm]
npm install @omniwc/avatar
```

```bash [pnpm]
pnpm add @omniwc/avatar
```

```bash [yarn]
yarn add @omniwc/avatar
```

```bash [bun]
bun add @omniwc/avatar
```

:::

```ts
import '@omniwc/avatar';
```

## Playground

<div style="display:flex;flex-wrap:wrap;gap:16px;align-items:center;margin:16px 0;">
  <omni-avatar alt="Balaji Dharma" status="online"></omni-avatar>
  <omni-avatar initials="OW" shape="square" status="busy"></omni-avatar>
  <omni-avatar alt="Away User" size="lg" status="away"></omni-avatar>
  <omni-avatar-group>
    <omni-avatar alt="Alice" size="sm"></omni-avatar>
    <omni-avatar alt="Bob" size="sm"></omni-avatar>
    <omni-avatar alt="Charlie" size="sm"></omni-avatar>
  </omni-avatar-group>
</div>

```html
<omni-avatar alt="Balaji Dharma" status="online"></omni-avatar>
<omni-avatar initials="OW" shape="square" status="busy"></omni-avatar>

<omni-avatar-group>
  <omni-avatar alt="Alice" size="sm"></omni-avatar>
  <omni-avatar alt="Bob" size="sm"></omni-avatar>
</omni-avatar-group>
```

## Attributes (`<omni-avatar>`)

| Attribute | Type | Default | Description |
| --- | --- | --- | --- |
| `src` | `string` | `undefined` | Image URL (falls back to `initials` or `alt` on load error). |
| `alt` | `string` | `''` | Accessible image alt text; also used to derive 2-letter initials. |
| `initials` | `string` | `undefined` | Explicit fallback initials overriding `alt`. |
| `size` | `'sm' \| 'md' \| 'lg' \| number \| string` | `'md'` (`2.5rem`) | Preset size, numeric `px`, or CSS length. |
| `shape` | `'circle' \| 'square'` | `'circle'` | Avatar shape. |
| `status` | `'online' \| 'offline' \| 'busy' \| 'away'` | `undefined` | Renders a status dot in the bottom-end corner. |

## CSS Parts (`::part()`)

- `<omni-avatar>`: `base`, `image`, `fallback`, `status`
- `<omni-avatar-group>`: `base`
