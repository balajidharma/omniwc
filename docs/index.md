---
layout: home

hero:
  name: Omni Web Components
  text: Zero-Dependency Web Components
  tagline: Standalone Shadow DOM primitives — Progress, Button, Badge, Avatar, Skeleton, and Divider — with ::part(), RTL, and shadcn/Tailwind token support.
  actions:
    - theme: brand
      text: Getting Started
      link: /guide/getting-started
    - theme: alt
      text: Components
      link: /components/progress

features:
  - title: Zero Dependencies & Zero CSS Imports
    details: Encapsulated in Shadow DOM using Constructable Stylesheets with SSR-safe host elements and GPU-composited animations.
  - title: Modular Package Suite
    details: "@omniwc/progress, @omniwc/button, @omniwc/badge, @omniwc/avatar, @omniwc/skeleton, and @omniwc/divider — install only what you need."
  - title: Tokens, ::part() & RTL
    details: Optional @omniwc/tokens with shadcn/Tailwind fallbacks, ::part() styling hooks, and CSS logical properties for RTL languages.
  - title: Typed for Every Framework
    details: Ships HTMLElementTagNameMap, React JSX, Svelte svelteHTML, and Vue GlobalComponents declarations out of the box.
---

<div class="omni-hero-banner" style="margin: 24px 0 32px;">
  <a href="/omniwc/components/progress.html">
    <img class="omni-banner-light" src="/assets/hero-banner-light.jpg" alt="Omni Web Components" style="width: 100%; border-radius: 14px; border: 1px solid var(--vp-c-divider);" />
    <img class="omni-banner-dark" src="/assets/hero-banner.jpg" alt="Omni Web Components" style="width: 100%; border-radius: 14px; border: 1px solid var(--vp-c-divider);" />
  </a>
</div>

## Quick Start

Install only the standalone packages you need — no external CSS imports or runtime dependencies required:

::: code-group

```bash [npm]
npm install @omniwc/progress @omniwc/button @omniwc/badge
```

```bash [pnpm]
pnpm add @omniwc/progress @omniwc/button @omniwc/badge
```

```bash [yarn]
yarn add @omniwc/progress @omniwc/button @omniwc/badge
```

```bash [bun]
bun add @omniwc/progress @omniwc/button @omniwc/badge
```

:::

```html
<script type="module">
  import '@omniwc/progress';
  import '@omniwc/button';
  import '@omniwc/badge';
</script>

<omni-progress-route color="primary" auto-links></omni-progress-route>
<omni-button color="primary">Save</omni-button>
<omni-badge variant="soft" color="success" dot pill>Ready</omni-badge>
```

## Packages at a Glance

| Package | Custom Elements | Highlights | Docs |
| --- | --- | --- | --- |
| `@omniwc/progress` | `<omni-progress-route>`, `<omni-progress-linear>`, `<omni-progress-circular>` | Route loader, determinate/buffer/indeterminate bars, `ProgressController`, `./next` | [Progress](/components/progress) |
| `@omniwc/button` | `<omni-button>`, `<omni-icon-button>` | Variants (`solid`, `outline`, `ghost`, `danger`), sizes, loading spinner, link mode | [Button](/components/button) |
| `@omniwc/badge` | `<omni-badge>`, `<omni-tag>` | Solid/soft/outline variants, status dot, pill shape, removable `omni-remove` event | [Badge & Tag](/components/badge) |
| `@omniwc/avatar` | `<omni-avatar>`, `<omni-avatar-group>` | Image fallback to initials, circle/square shapes, online/busy/away status dot | [Avatar](/components/avatar) |
| `@omniwc/skeleton` | `<omni-skeleton>` | `text`, `circle`, and `rect` placeholders with `prefers-reduced-motion` support | [Skeleton](/components/skeleton) |
| `@omniwc/divider` | `<omni-divider>` | Horizontal & vertical orientation, spacing, and optional centered label `<slot>` | [Divider](/components/divider) |
| `@omniwc/tokens` | *(Optional CSS & TS tokens)* | Global `--omni-*` colors, typography, radius, shadows, `.dark` mode, shadcn fallbacks | [Theming](/guide/theming) |

## Works Everywhere

- **React 18 / 19 & Next.js App Router** — SSR-safe Shadow DOM hosts with zero hydration warnings plus `@omniwc/progress/next`.
- **Vue 3** — Configure `isCustomElement: (tag) => tag.startsWith('omni-')` and optionally import `@omniwc/<pkg>/vue` for `GlobalComponents` types.
- **Svelte 4 / 5, Astro & Plain HTML / CDN** — Native custom elements with global `svelteHTML` typings and IIFE bundles.
