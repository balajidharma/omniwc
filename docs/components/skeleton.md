<script setup lang="ts">
import '../../packages/skeleton/src/index';
</script>

# Skeleton (`@omniwc/skeleton`)

Zero-dependency `<omni-skeleton>` loading placeholder Web Component supporting `text`, `circle`, and `rect` variants with `prefers-reduced-motion` support.

## Installation

::: code-group

```bash [npm]
npm install @omniwc/skeleton
```

```bash [pnpm]
pnpm add @omniwc/skeleton
```

```bash [yarn]
yarn add @omniwc/skeleton
```

```bash [bun]
bun add @omniwc/skeleton
```

:::

```ts
import '@omniwc/skeleton';
```

## Playground

<div style="display:flex;flex-direction:column;gap:10px;max-width:320px;margin:16px 0;">
  <div style="display:flex;gap:12px;align-items:center;">
    <omni-skeleton variant="circle" width="40px" height="40px"></omni-skeleton>
    <omni-skeleton width="180px" height="16px"></omni-skeleton>
  </div>
  <omni-skeleton width="100%" height="12px"></omni-skeleton>
  <omni-skeleton variant="rect" width="100%" height="64px" radius="8px"></omni-skeleton>
</div>

```html
<omni-skeleton variant="circle" width="40px" height="40px"></omni-skeleton>
<omni-skeleton width="180px" height="16px"></omni-skeleton>
<omni-skeleton variant="rect" width="100%" height="64px" radius="8px"></omni-skeleton>
```

## Attributes

| Attribute | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `'text' \| 'circle' \| 'rect'` | `'text'` | Placeholder shape variant. |
| `width` | `string` | `'100%'` (`'2.5rem'` for `circle`) | Width of the placeholder. |
| `height` | `string` | `'1rem'` (`'2.5rem'` for `circle`) | Height of the placeholder. |
| `radius` | `string` | `var(--omni-radius-md, 0.375rem)` | Custom border radius. |
| `animated` | `boolean \| 'true' \| 'false'` | `true` | Enables shimmer animation (`animated="false"` disables). |

## CSS Parts (`::part()`)

- `<omni-skeleton>`: `base`
