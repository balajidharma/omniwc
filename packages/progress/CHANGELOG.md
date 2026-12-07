# @omniwc/progress

## 0.6.2

### Patch Changes

- Refactor elements onto internal `@omniwc/core` (`OmniElement` with Constructable Stylesheets and `defineElement`) while keeping zero runtime dependencies.

## 0.6.1

### Patch Changes

- Inline `@omniwc/tokens` TypeScript declarations into `dist/*.d.ts` via `tsup` `dts.resolve` so `@omniwc/progress` has zero runtime or type-level dependency on `@omniwc/tokens`.

## 0.6.0

### Minor Changes

- Add `::part()` attributes across all Shadow DOM elements, integrate `@omniwc/tokens` with shadcn/Tailwind CSS variable fallbacks, ship `@omniwc/progress/vue` and `svelteHTML` JSX typings, add RTL CSS logical properties (`:host(:dir(rtl))`), and make host elements SSR-safe (zero host `style` or `role`/`aria-*` mutations in `connectedCallback`).

## 0.5.1

### Patch Changes

- Clean `dist` before running parallel `tsup` builds so `dist/next.d.ts` and `dist/next.d.cts` are reliably included in the published tarball.

## 0.5.0

### Minor Changes

- Rename `top-element` entrypoint and route element symbols (`OmniRouteElement`, `defineRouteElement`, `OmniRouteAttributes`) to match `<omni-progress-route>` and `./route`.

## 0.4.1

### Patch Changes

- Add `@omniwc/progress/route` subpath export and update documentation.

## 0.4.0

### Minor Changes

- Rename custom elements to `<omni-progress-route>`, `<omni-progress-linear>`, and `<omni-progress-circular>`, and add `--omni-color-*` UI kit theme token support (`color="primary" | "secondary" | "success" | "warning" | "danger"`).

## 0.3.0

### Minor Changes

- Add `position="top" | "bottom"` attribute/prop and `env(safe-area-inset-*)` / `--progress-top` / `--progress-bottom` mobile-safe positioning to `<omni-progress>` and `<ProgressProvider>`.

## 0.2.0

### Minor Changes

- Add global `HTMLElementTagNameMap` and React `JSX.IntrinsicElements` typings, plus `useProgress()` hook in `@omniwc/progress/next`.
