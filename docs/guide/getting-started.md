# Getting Started

`omniwc` is a collection of standalone, zero-dependency Web Components published under the `@omniwc/*` npm scope. Each package uses native `HTMLElement`, Shadow DOM, and CSS custom properties with zero CSS imports required.

## Core Principles

- **Zero runtime dependencies** — Built with native Web Components and Shadow DOM encapsulation.
- **SSR safe** — Browser globals (`HTMLElement`, `customElements`) are guarded so packages import safely in Node, Next.js, Astro, and other SSR environments.
- **Framework-agnostic** — Works in plain HTML, React, Next.js, Vue 3, Svelte, Astro, or via CDN `<script>` tags.
- **Typed out of the box** — Includes `HTMLElementTagNameMap` and React `JSX.IntrinsicElements` declarations for `omni-*` tags.
- **2-tier theming** — Supports global `--omni-color-*` UI kit tokens alongside per-component CSS variables.

## Vue Custom Element Config

If you use Vue 3 with Vite, configure `compilerOptions.isCustomElement` so `omni-*` tags are treated as native Web Components:

```ts
// vite.config.ts
export default {
  vue: {
    template: {
      compilerOptions: {
        isCustomElement: (tag: string) => tag.startsWith('omni-'),
      },
    },
  },
};
```

## Next Steps

- [Progress (`/components/progress`)](/components/progress) — Installation, framework setup, interactive playground, and full API/options reference for `@omniwc/progress`.
- [Theming & Colors (`/guide/theming`)](/guide/theming) — Global `--omni-color-*` tokens and component-level CSS custom properties.
