<script setup lang="ts">
import { ref } from 'vue';
import '../../packages/badge/src/index';

const tags = ref(['Web Components', 'Shadow DOM', 'Zero Deps']);

function removeTag(tag: string) {
  tags.value = tags.value.filter((t) => t !== tag);
}
</script>

# Badge & Tag (`@omniwc/badge`)

Zero-dependency `<omni-badge>` and `<omni-tag>` Web Components with solid/soft/outline variants, status dots, pill shape, and removable `omni-remove` events.

## Installation

::: code-group

```bash [npm]
npm install @omniwc/badge
```

```bash [pnpm]
pnpm add @omniwc/badge
```

```bash [yarn]
yarn add @omniwc/badge
```

```bash [bun]
bun add @omniwc/badge
```

:::

```ts
import '@omniwc/badge';
```

## Playground

<div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin:16px 0;">
  <omni-badge color="primary" dot pill>Active</omni-badge>
  <omni-badge variant="soft" color="success">Passed</omni-badge>
  <omni-badge variant="outline" color="warning">Beta</omni-badge>
  <omni-tag
    v-for="tag in tags"
    :key="tag"
    variant="soft"
    color="secondary"
    pill
    removable
    @omni-remove="removeTag(tag)"
  >
    {{ tag }}
  </omni-tag>
</div>

```html
<omni-badge color="primary" dot pill>Active</omni-badge>
<omni-badge variant="soft" color="success">Passed</omni-badge>
<omni-tag variant="soft" color="secondary" pill removable>Web Components</omni-tag>
```

## Attributes

| Attribute | Type | Default | Applies To | Description |
| --- | --- | --- | --- | --- |
| `variant` | `'solid' \| 'soft' \| 'outline'` | `'solid'` | Both | Visual style variant. |
| `color` | `OmniThemeColor \| string` | `'primary'` | Both | Semantic token or any CSS color. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Both | Badge/tag size. |
| `pill` | `boolean \| 'true' \| 'false' \| ''` | `false` | Both | Fully rounded pill border radius. |
| `dot` | `boolean \| 'true' \| 'false' \| ''` | `false` | `<omni-badge>` | Renders a status dot before the label. |
| `removable` | `boolean \| 'true' \| 'false' \| ''` | `false` | `<omni-tag>` | Shows a remove button that dispatches `omni-remove`. |

## Events

| Event | Applies To | Description |
| --- | --- | --- |
| `omni-remove` | `<omni-tag>` | Dispatched when the remove button is clicked (`bubbles: true`, `composed: true`). |

## CSS Parts (`::part()`)

- `<omni-badge>`: `base`, `dot`, `label`
- `<omni-tag>`: `base`, `label`, `remove`
