<script setup lang="ts">
import { ref } from 'vue';
import '../../packages/button/src/index';

const loading = ref(false);

function triggerLoading() {
  loading.value = true;
  setTimeout(() => {
    loading.value = false;
  }, 1000);
}
</script>

# Button (`@omniwc/button`)

Zero-dependency `<omni-button>` and `<omni-icon-button>` Web Components with variants, sizes, loading state, anchor link mode, and `::part()` styling.

## Installation

::: code-group

```bash [npm]
npm install @omniwc/button
```

```bash [pnpm]
pnpm add @omniwc/button
```

```bash [yarn]
yarn add @omniwc/button
```

```bash [bun]
bun add @omniwc/button
```

:::

```ts
import '@omniwc/button';
```

## Playground

<div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin:16px 0;">
  <omni-button color="primary" :loading="loading ? '' : null" @click="triggerLoading">
    {{ loading ? 'Loading...' : 'Click to Load' }}
  </omni-button>
  <omni-button variant="outline" color="secondary">Outline</omni-button>
  <omni-button variant="ghost">Ghost</omni-button>
  <omni-button variant="danger">Danger</omni-button>
  <omni-button size="sm">Small</omni-button>
  <omni-button size="lg">Large</omni-button>
  <omni-icon-button label="Star" variant="outline" color="warning">★</omni-icon-button>
</div>

```html
<omni-button color="primary">Save</omni-button>
<omni-button variant="outline" color="secondary">Cancel</omni-button>
<omni-button variant="danger" loading>Deleting...</omni-button>
<omni-icon-button label="Favorite" variant="outline">★</omni-icon-button>
```

## Attributes

| Attribute | Type | Default | Applies To | Description |
| --- | --- | --- | --- | --- |
| `variant` | `'solid' \| 'outline' \| 'ghost' \| 'danger'` | `'solid'` | Both | Visual style variant. |
| `color` | `OmniThemeColor \| string` | `'primary'` | Both | Semantic token or any CSS color. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Both | Button size. |
| `loading` | `boolean \| 'true' \| 'false' \| ''` | `false` | Both | Shows spinner and disables interaction (`aria-busy="true"`). |
| `disabled` | `boolean \| 'true' \| 'false' \| ''` | `false` | Both | Disables the button (`aria-disabled="true"`). |
| `href` | `string` | `undefined` | Both | Renders an `<a>` inside Shadow DOM when set. |
| `target` | `string` | `undefined` | Both | Link target when `href` is set. |
| `type` | `'button' \| 'submit' \| 'reset'` | `'button'` | `<omni-button>` | Native button type. |
| `label` | `string` | `undefined` | `<omni-icon-button>` | Accessible `aria-label` forwarded to the internal button. |

## CSS Parts (`::part()`)

- `<omni-button>`: `base`, `spinner`, `label`
- `<omni-icon-button>`: `base`, `spinner`, `icon`
