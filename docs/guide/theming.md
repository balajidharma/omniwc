# Theming & Colors

`omniwc` uses a **2-tier CSS Custom Property (Design Token)** architecture that pierces Shadow DOM natively with zero runtime overhead.

## Tier 1: Global UI Kit Theme Tokens (`@omniwc/tokens`, Optional)

`@omniwc/*` components work standalone with built-in fallbacks. If you want shared `--omni-*` variables and `.dark` mode presets across multiple components, install `@omniwc/tokens` in your app and import `tokens.css` once in your root stylesheet (every token automatically falls back to shadcn/Tailwind CSS variables `--primary`, `--secondary`, `--destructive`, `--radius` when present):

::: code-group

```bash [npm]
npm install @omniwc/tokens
```

```bash [pnpm]
pnpm add @omniwc/tokens
```

```bash [yarn]
yarn add @omniwc/tokens
```

```bash [bun]
bun add @omniwc/tokens
```

:::

```css
@import '@omniwc/tokens/tokens.css';

/* Or override manually: */
:root {
  --omni-color-primary: #3b82f6;
  --omni-color-secondary: #6366f1;
  --omni-color-success: #10b981;
  --omni-color-warning: #f59e0b;
  --omni-color-danger: #ef4444;
  /* Typography, Radius, Elevation, Z-Index, Motion, Focus Ring */
  --omni-font-sans: var(--font-sans, ui-sans-serif, system-ui, sans-serif);
  --omni-radius-md: calc(var(--radius, 0.5rem) - 2px);
  --omni-shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1);
  --omni-duration-fast: 150ms;
  --omni-ring-color: var(--ring, var(--omni-color-primary));
}

.dark,
[data-theme="dark"] {
  --omni-color-primary: #60a5fa;
  --omni-color-secondary: #818cf8;
}
```

## Styling Shadow DOM with `::part()`

Every internal element exposes a `part="..."` attribute so you can customize styles directly from standard CSS:

```css
omni-progress-linear::part(track) {
  background: rgba(0, 0, 0, 0.08);
}

omni-progress-linear::part(bar) {
  border-radius: 4px;
}

omni-progress-circular::part(circle) {
  stroke-linecap: butt;
}
```

## Tier 2: Semantic `color` Attribute & Component Overrides

Pass any semantic token name (`primary`, `secondary`, `success`, `warning`, `danger`) or any literal CSS color (`#ec4899`, `rgb(...)`) to the `color` attribute:

```html
<!-- Follows --omni-color-primary / --omni-color-secondary -->
<omni-progress-route color="primary"></omni-progress-route>
<omni-progress-linear value="60" color="secondary"></omni-progress-linear>
<omni-progress-circular value="80" color="success"></omni-progress-circular>

<!-- Or override with a literal CSS color -->
<omni-progress-linear value="45" color="#ec4899"></omni-progress-linear>
```

## Component-Level CSS Variables

| Property | Default | Applies To |
| --- | --- | --- |
| `--progress-color` | `var(--omni-color-primary, #29d)` | All progress components |
| `--progress-track-color` | `rgba(41, 157, 255, 0.2)` | `<omni-progress-linear>`, `<omni-progress-circular>` |
| `--progress-height` | `3px` / `6px` | `<omni-progress-route>`, `<omni-progress-linear>` |
| `--progress-size` | `40px` | `<omni-progress-circular>` |
| `--progress-z-index` | `9999` | `<omni-progress-route>` |
| `--progress-top` | `env(safe-area-inset-top, 0px)` | `<omni-progress-route position="top">` |
| `--progress-bottom` | `env(safe-area-inset-bottom, 0px)` | `<omni-progress-route position="bottom">` |
