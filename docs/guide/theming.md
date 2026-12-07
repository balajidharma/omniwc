# Theming & Colors

`omniwc` uses a **2-tier CSS Custom Property (Design Token)** architecture that pierces Shadow DOM natively with zero runtime overhead.

## Tier 1: Global UI Kit Theme Tokens

Define your brand palette once on `:root` (and override in `[data-theme="dark"]` if needed). Every `@omniwc/*` component automatically reads these tokens:

```css
:root {
  --omni-color-primary: #3b82f6;
  --omni-color-secondary: #6366f1;
  --omni-color-success: #10b981;
  --omni-color-warning: #f59e0b;
  --omni-color-danger: #ef4444;
}

[data-theme="dark"] {
  --omni-color-primary: #60a5fa;
  --omni-color-secondary: #818cf8;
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
