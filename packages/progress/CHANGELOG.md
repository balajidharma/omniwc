# @omniwc/progress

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
