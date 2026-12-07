<script setup lang="ts">
import { ref } from 'vue';
import { progress } from '../../packages/progress/src/index';

const topColor = ref('primary');
const topPosition = ref<'top' | 'bottom'>('top');
const topHeight = ref('3px');
const topSpinner = ref(false);

const linearVal = ref(45);
const linearHeight = ref('8px');
const linearColor = ref('success');

const bufVal = ref(35);
const bufBuffer = ref(68);

const circVal = ref(65);
const circColor = ref('secondary');
</script>

# `@omniwc/progress`

Interactive playground, installation guide, and API reference for `<omni-progress-route>`, `<omni-progress-linear>`, and `<omni-progress-circular>`.

<omni-progress-route
  :color="topColor"
  :position="topPosition"
  :height="topHeight"
  :spinner="topSpinner ? '' : null"
/>

## Installation & Setup

Install `@omniwc/progress` from npm (`@omniwc/tokens` is **not** required—all tokens and fallbacks are built in):

::: code-group

```bash [npm]
npm install @omniwc/progress
```

```bash [pnpm]
pnpm add @omniwc/progress
```

```bash [yarn]
yarn add @omniwc/progress
```

```bash [bun]
bun add @omniwc/progress
```

:::

### Subpath Exports

| Import | Description |
| --- | --- |
| `@omniwc/progress` | Registers all three custom elements (`registerAll()`) and exports the `progress` controller, classes, and types. |
| `@omniwc/progress/route` | Registers `<omni-progress-route>` only (`OmniRouteElement`, `defineRouteElement`). |
| `@omniwc/progress/linear` | Registers `<omni-progress-linear>` only (`OmniLinearElement`, `defineLinearElement`). |
| `@omniwc/progress/circular` | Registers `<omni-progress-circular>` only (`OmniCircularElement`, `defineCircularElement`). |
| `@omniwc/progress/next` | Next.js App Router client adapter (`ProgressProvider`, `useProgress`). |
| `@omniwc/progress/vue` | Type-only Vue 3 `GlobalComponents` augmentation for `<omni-progress-*>`. |
| `@omniwc/tokens/tokens.css` | Optional global `--omni-*` CSS tokens (colors, radius, spacing, `.dark` mode) with shadcn/Tailwind fallbacks. |

### Framework Setup

::: code-group

```tsx [Next.js App Router]
// app/layout.tsx
import { Suspense } from 'react';
import { ProgressProvider } from '@omniwc/progress/next';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Suspense fallback={null}>
          <ProgressProvider color="primary" delay={120}>
            {children}
          </ProgressProvider>
        </Suspense>
      </body>
    </html>
  );
}
```

```tsx [React]
import '@omniwc/progress';
import { progress } from '@omniwc/progress';

export function App() {
  return (
    <>
      <omni-progress-route color="primary" auto-links />
      <omni-progress-linear value={65} color="secondary">65%</omni-progress-linear>
      <omni-progress-circular value={80} size={48}>80%</omni-progress-circular>
      <button onClick={() => { progress.start(); setTimeout(() => progress.done(), 600); }}>
        Run
      </button>
    </>
  );
}
```

```vue [Vue 3]
<!-- vite.config.ts: isCustomElement: (tag) => tag.startsWith('omni-') -->
<script setup lang="ts">
import '@omniwc/progress';
import { ref } from 'vue';
const value = ref(45);
</script>

<template>
  <omni-progress-route color="primary" auto-links />
  <omni-progress-linear :value="value" color="secondary">{{ value }}%</omni-progress-linear>
  <omni-progress-circular :value="value" size="48">{{ value }}%</omni-progress-circular>
</template>
```

```svelte [Svelte]
<script lang="ts">
  import '@omniwc/progress';
  let value = 60;
</script>

<omni-progress-route color="primary" auto-links />
<omni-progress-linear {value}>{value}%</omni-progress-linear>
<omni-progress-circular {value} size="48">{value}%</omni-progress-circular>
```

```astro [Astro]
---
// src/layouts/Layout.astro
---
<html>
  <body>
    <omni-progress-route color="primary" auto-links></omni-progress-route>
    <slot />
    <script>
      import '@omniwc/progress';
    </script>
  </body>
</html>
```

```html [CDN]
<script src="https://unpkg.com/@omniwc/progress/dist/omni-progress.global.js"></script>

<omni-progress-route color="primary" auto-links></omni-progress-route>
<omni-progress-linear value="50">50%</omni-progress-linear>
<omni-progress-circular value="75" size="48">75%</omni-progress-circular>

<script>
  OmniProgress.progress.start();
  setTimeout(() => OmniProgress.progress.done(), 800);
</script>
```

:::

### Imperative Hook in Next.js (`useProgress`)

```tsx
'use client';
import { useProgress } from '@omniwc/progress/next';

export function SaveButton() {
  const { start, done } = useProgress();

  async function handleSave() {
    start();
    try {
      await fetch('/api/save', { method: 'POST' });
    } finally {
      done();
    }
  }

  return <button onClick={handleSave}>Save</button>;
}
```

## Top / Bottom Route Loader

`<omni-progress-route>` renders a fixed top or bottom viewport progress bar in Shadow DOM with GPU-composited `transform: scaleX()` transitions and safe-area inset support.

<div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin:16px 0;">
  <button class="vp-btn" @click="progress.start()">Start</button>
  <button class="vp-btn" @click="progress.inc()">Inc</button>
  <button class="vp-btn" @click="progress.set(0.5)">Set 50%</button>
  <button class="vp-btn" @click="progress.start(true)">Indeterminate</button>
  <button class="vp-btn" @click="progress.done(true)">Done</button>
  <label>Color:
    <select v-model="topColor">
      <option value="primary">primary</option>
      <option value="secondary">secondary</option>
      <option value="success">success</option>
      <option value="warning">warning</option>
      <option value="danger">danger</option>
      <option value="#ec4899">#ec4899</option>
    </select>
  </label>
  <label>Position:
    <select v-model="topPosition">
      <option value="top">top</option>
      <option value="bottom">bottom</option>
    </select>
  </label>
  <label>Height:
    <select v-model="topHeight">
      <option value="2px">2px</option>
      <option value="3px">3px</option>
      <option value="5px">5px</option>
      <option value="8px">8px</option>
    </select>
  </label>
  <label><input type="checkbox" v-model="topSpinner" /> Spinner</label>
</div>

```html
<omni-progress-route color="primary" position="top" height="3px" delay="120" auto-links></omni-progress-route>
```

### Attributes

| Attribute | Type | Default | Description |
| --- | --- | --- | --- |
| `color` | `OmniThemeColor \| string` | `'#29d'` | Semantic theme token (`primary`, `secondary`, `success`, `warning`, `danger`) or any CSS color. |
| `position` | `'top' \| 'bottom'` | `'top'` | Pins the bar and spinner to the top or bottom of the viewport. |
| `height` | `string` | `'3px'` | Bar height (any valid CSS length). |
| `z-index` | `number \| string` | `9999` | Stack order (`z-index`) for the bar and spinner. |
| `speed` | `number \| string` | `200` | Transition duration in milliseconds. |
| `delay` | `number \| string` | `0` | Delay in milliseconds before showing the bar (prevents flash on fast loads). |
| `trickle` | `boolean \| 'true' \| 'false'` | `true` | Automatically increments progress while active (`trickle="false"` disables). |
| `auto-links` | `boolean \| 'true' \| 'false' \| ''` | `false` | Automatically calls `start()` on internal `<a>` navigation clicks. |
| `indeterminate` | `boolean \| 'true' \| 'false' \| ''` | `false` | Renders a continuous indeterminate animation instead of determinate progress. |
| `spinner` | `boolean \| 'true' \| 'false' \| ''` | `false` | Shows the corner loading spinner while active. |

### Element Methods

| Method | Signature | Description |
| --- | --- | --- |
| `start` | `start(indeterminate?: boolean): void` | Starts the progress bar (uses `indeterminate` attribute if omitted). |
| `done` | `done(force?: boolean): void` | Completes the progress bar; `force = true` bypasses active ref-count. |
| `set` | `set(n: number): void` | Sets progress to a normalized value (`0`–`1`). |
| `inc` | `inc(amount?: number): void` | Increments progress by `amount` (or auto-step if omitted). |

### CSS Custom Properties

| Property | Default | Description |
| --- | --- | --- |
| `--progress-color` | `var(--omni-color-primary, #29d)` | Bar, glow, and spinner color. |
| `--progress-height` | `3px` | Bar thickness. |
| `--progress-z-index` | `9999` | Bar and spinner `z-index`. |
| `--progress-speed` | `200ms` | Opacity and transform transition duration. |
| `--progress-easing` | `ease` | Bar transform timing function. |
| `--progress-top` | `env(safe-area-inset-top, 0px)` | Top offset when `position="top"`. |
| `--progress-bottom` | `env(safe-area-inset-bottom, 0px)` | Bottom offset when `position="bottom"`. |

### CSS Parts (`::part()`)

`container`, `bar`, `spinner`

## Linear

`<omni-progress-linear>` renders an inline linear progress bar supporting `determinate`, `buffer`, and `indeterminate` modes with an optional label `<slot>`.

<div style="margin:16px 0;">
  <omni-progress-linear :value="linearVal" :color="linearColor" :height="linearHeight">
    <span>{{ linearVal }}%</span>
  </omni-progress-linear>
</div>

<div style="display:flex;flex-wrap:wrap;gap:12px;align-items:center;margin-bottom:20px;">
  <label>Value: <input type="range" min="0" max="100" v-model.number="linearVal" /></label>
  <label>Color:
    <select v-model="linearColor">
      <option value="primary">primary</option>
      <option value="secondary">secondary</option>
      <option value="success">success</option>
      <option value="warning">warning</option>
      <option value="danger">danger</option>
    </select>
  </label>
  <label>Height:
    <select v-model="linearHeight">
      <option value="4px">4px</option>
      <option value="8px">8px</option>
      <option value="12px">12px</option>
    </select>
  </label>
</div>

<div style="margin:16px 0;">
  <omni-progress-linear variant="buffer" :value="bufVal" :buffer="bufBuffer" color="secondary" height="8px">
    <span>Buffer</span>
  </omni-progress-linear>
</div>

<div style="display:flex;flex-wrap:wrap;gap:12px;align-items:center;margin-bottom:20px;">
  <label>Value: <input type="range" min="0" max="100" v-model.number="bufVal" /></label>
  <label>Buffer: <input type="range" min="0" max="100" v-model.number="bufBuffer" /></label>
</div>

<div style="margin:16px 0;">
  <omni-progress-linear variant="indeterminate" color="warning" height="6px"></omni-progress-linear>
</div>

### Attributes & Properties

| Attribute / Property | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number \| string` | `0` | Current progress percentage (`0`–`100`, clamped). |
| `buffer` | `number \| string` | `0` | Buffer percentage (`0`–`100`, clamped) when `variant="buffer"`. |
| `variant` | `'determinate' \| 'indeterminate' \| 'buffer'` | `'determinate'` | Rendering mode for the linear bar. |
| `height` | `string` | `'6px'` | Track and bar height. |
| `radius` | `string` | `'999px'` | Border radius of the track and bar. |
| `color` | `OmniThemeColor \| string` | `var(--omni-color-primary, #29d)` | Fill bar color. |
| `track-color` | `OmniThemeColor \| string` | `'rgba(41, 157, 255, 0.2)'` | Background track color. |

### Slots

| Slot | Description |
| --- | --- |
| *(default)* | Optional inline label rendered to the right of the track (hidden when empty). |

### CSS Custom Properties

| Property | Default | Description |
| --- | --- | --- |
| `--progress-height` | `6px` | Track height. |
| `--progress-radius` | `999px` | Track border radius. |
| `--progress-color` | `var(--omni-color-primary, #29d)` | Primary progress bar color. |
| `--progress-track-color` | `rgba(41, 157, 255, 0.2)` | Track background color. |
| `--progress-buffer-color` | `rgba(41, 157, 255, 0.4)` | Buffer bar color (`variant="buffer"`). |

### CSS Parts (`::part()`)

`wrapper`, `track`, `buffer`, `bar`, `label`

## Circular

`<omni-progress-circular>` renders an inline SVG circular progress ring supporting `determinate` and `indeterminate` modes with a centered `<slot>`.

<div style="display:flex;align-items:center;gap:24px;margin:16px 0;">
  <omni-progress-circular :value="circVal" size="64" thickness="5" :color="circColor">
    <span>{{ circVal }}%</span>
  </omni-progress-circular>
  <omni-progress-circular variant="indeterminate" size="48" thickness="4" color="primary"></omni-progress-circular>
</div>

<div style="display:flex;flex-wrap:wrap;gap:12px;align-items:center;">
  <label>Value: <input type="range" min="0" max="100" v-model.number="circVal" /></label>
  <label>Color:
    <select v-model="circColor">
      <option value="primary">primary</option>
      <option value="secondary">secondary</option>
      <option value="success">success</option>
      <option value="warning">warning</option>
      <option value="danger">danger</option>
    </select>
  </label>
</div>

### Attributes & Properties

| Attribute / Property | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number \| string` | `0` | Current progress percentage (`0`–`100`, clamped). |
| `variant` | `'determinate' \| 'indeterminate'` | `'determinate'` | Ring mode (`determinate` or rotating `indeterminate`). |
| `size` | `number \| string` | `'40px'` | Diameter of the SVG ring (numeric values automatically append `px`). |
| `thickness` | `number \| string` | `4` | Stroke width (`1`–`16`, clamped). |
| `color` | `OmniThemeColor \| string` | `var(--omni-color-primary, #29d)` | Indicator stroke color. |
| `track-color` | `OmniThemeColor \| string` | `'rgba(41, 157, 255, 0.2)'` | Background track stroke color. |

### Slots

| Slot | Description |
| --- | --- |
| *(default)* | Optional centered label inside the ring. |

### CSS Custom Properties

| Property | Default | Description |
| --- | --- | --- |
| `--progress-size` | `40px` | Width and height of the circular host element. |
| `--progress-color` | `var(--omni-color-primary, #29d)` | Indicator ring stroke color. |
| `--progress-track-color` | `rgba(41, 157, 255, 0.2)` | Track ring stroke color. |

### CSS Parts (`::part()`)

`svg`, `track`, `circle` (alias `indicator`), `label`

## Controller API (`progress` / `ProgressController`)

Use the `progress` singleton (or instantiate `new ProgressController()`) for imperative control with concurrent ref-counting.

### `ProgressOptions`

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `minimum` | `number` | `0.08` | Minimum progress value (`0`–`1`). |
| `trickle` | `boolean` | `true` | Whether to automatically trickle forward while active. |
| `trickleSpeed` | `number` | `200` | Trickle interval in milliseconds. |
| `speed` | `number` | `200` | Transition speed in milliseconds. |
| `easing` | `string` | `'ease'` | CSS easing function. |
| `delay` | `number` | `0` | Delay in milliseconds before showing the bar. |
| `color` | `string` | `'#29d'` | Primary bar color. |
| `height` | `string` | `'3px'` | Bar height. |
| `zIndex` | `number` | `9999` | Bar `z-index`. |
| `showSpinner` | `boolean` | `false` | Show corner spinner while active. |

### Methods

- `configure(options: ProgressOptions): this` — Merges options into controller state.
- `start(indeterminate?: boolean): this` — Increments active count and starts progress.
- `done(force?: boolean): this` — Decrements active count and completes at `0` (or immediately if `force = true`).
- `set(n: number): this` — Sets progress (`0`–`1`); `>= 1` triggers completion.
- `inc(amount?: number): this` — Increments progress (clamped to `0.994` max before `done`).
- `isStarted(): boolean` — Returns whether any active progress session is running.
- `getStatus(): number | null` — Returns current normalized status (`0`–`1`) or `null` when idle.
- `getState(): ProgressState` — Returns `{ status, activeCount, indeterminate, options }`.
- `getOptions(): Required<ProgressOptions>` — Returns a copy of active options.
- `subscribe(listener: ProgressListener): () => void` — Subscribes to state changes and returns an unsubscribe function.
- `reset(): void` — Clears timers and resets status/active count to idle.

## Next.js App Router (`@omniwc/progress/next`)

### `<ProgressProvider>` Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` | `undefined` | App content wrapped by the provider. |
| `color` | `string` | `undefined` | Bar color or semantic theme token. |
| `height` | `string` | `undefined` | Bar height (e.g. `'3px'`). |
| `delay` | `number` | `0` | Anti-flash delay in milliseconds. |
| `speed` | `number` | `200` | Transition speed in milliseconds. |
| `zIndex` | `number` | `9999` | Bar `z-index`. |
| `indeterminate` | `boolean` | `false` | Enables indeterminate mode on route transitions. |
| `showSpinner` | `boolean` | `false` | Shows corner spinner during route transitions. |
| `position` | `'top' \| 'bottom'` | `'top'` | Viewport edge for the progress bar. |

### `useProgress()`

Returns `{ start, done, set, inc, configure, isStarted, getStatus }` bound to the shared `progress` controller.

## Comparison

| Feature | `@omniwc/progress` | `bprogress` | `nprogress` |
| --- | :---: | :---: | :---: |
| Top / Bottom Route Progress Bar (`<omni-progress-route>`) | Yes | Yes | Yes |
| Inline Linear & Buffer Bar (`<omni-progress-linear>`) | Yes | No | No |
| Inline Circular SVG Ring (`<omni-progress-circular>`) | Yes | No | No |
| Zero CSS Import (Shadow DOM) | Yes | No | No |
| Framework-Agnostic Web Components | Yes | No | No |
| Next.js App Router Adapter (`./next`) | Yes | Yes | No |
| UI Kit Theme Tokens (`--omni-color-*`) | Yes | No | No |

<style>
.vp-btn {
  padding: 6px 12px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  cursor: pointer;
}
.vp-btn:hover {
  border-color: var(--vp-c-brand-1);
}
</style>
