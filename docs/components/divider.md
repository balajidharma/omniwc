<script setup lang="ts">
import '../../packages/divider/src/index';
</script>

# Divider (`@omniwc/divider`)

Zero-dependency `<omni-divider>` Web Component supporting horizontal and vertical orientations, custom spacing, and an optional centered label `<slot>`.

## Installation

::: code-group

```bash [npm]
npm install @omniwc/divider
```

```bash [pnpm]
pnpm add @omniwc/divider
```

```bash [yarn]
yarn add @omniwc/divider
```

```bash [bun]
bun add @omniwc/divider
```

:::

```ts
import '@omniwc/divider';
```

## Playground

<div style="margin:16px 0;">
  <omni-divider></omni-divider>
  <omni-divider>OR</omni-divider>
  <div style="display:flex;align-items:center;height:32px;">
    <span>Left</span>
    <omni-divider orientation="vertical" spacing="12px"></omni-divider>
    <span>Right</span>
  </div>
</div>

```html
<omni-divider></omni-divider>
<omni-divider>OR</omni-divider>
<omni-divider orientation="vertical" spacing="12px"></omni-divider>
```

## Attributes

| Attribute | Type | Default | Description |
| --- | --- | --- | --- |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Divider axis (`aria-orientation` is set in Shadow DOM). |
| `spacing` | `string` | `var(--omni-space-4, 1rem)` | Block margin (horizontal) or inline margin (vertical). |

## Slots

| Slot | Description |
| --- | --- |
| *(default)* | Optional centered label between divider lines. |

## CSS Parts (`::part()`)

- `<omni-divider>`: `base`, `line`, `label`
