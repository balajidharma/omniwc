# Project Context: `omniwc`

`omniwc` is a pnpm monorepo for standalone, zero-dependency, open-source Web Components published under the `@omniwc/*` npm scope.

## Repository Layout

- `packages/tokens/` — **`@omniwc/tokens`**: Shared CSS design tokens (`tokens.css` with `--omni-color-*`, `--omni-radius-*`, `--omni-space-*`, `.dark` mode, and shadcn/Tailwind fallbacks) and `resolveColor()` helper.
- `packages/progress/` — **`@omniwc/progress`**: Top, Linear, and Circular progress Web Components, `nprogress`-compatible controller, and optional Next.js App Router adapter (`@omniwc/progress/next`).
  - `src/controller.ts` — `ProgressController` & `progress` singleton (`start`, `done`, `set`, `inc`, `configure`, concurrent ref-counting, `delay` anti-flash).
  - `src/route-element.ts` — `<omni-progress-route>` fixed top/bottom GPU-composited (`transform: scaleX()`) bar in Shadow DOM with `auto-links`, `indeterminate`, `spinner`, and `env(safe-area-inset-*)`.
  - `src/linear-element.ts` — `<omni-progress-linear>` inline linear bar (`determinate`, `indeterminate`, `buffer`, label `<slot>`).
  - `src/circular-element.ts` — `<omni-progress-circular>` inline SVG ring (`determinate`, `indeterminate`, centered `<slot>`).
  - `src/theme.ts` — `resolveColor()` helper mapping `primary | secondary | success | warning | danger` to `--omni-color-*` CSS custom properties.
  - `src/next.tsx` — `@omniwc/progress/next` client-only `<ProgressProvider>` and `useProgress()` hook for Next.js App Router.
  - `src/index.ts` — Main entrypoint; exports all classes/types, `HTMLElementTagNameMap` / `JSX.IntrinsicElements` typings, and auto-registers custom elements (`registerAll()`).
  - `tests/progress.test.ts` — Vitest + `happy-dom` unit tests.
- `demo/index.html` — Local interactive playground loading `../packages/progress/dist/omni-progress.global.js`.
- `docs/` — VitePress multi-component documentation site (`docs/.vitepress/config.ts`, `docs/index.md`, `docs/guide/*`, `docs/components/*`).
- `.github/workflows/`
  - `ci.yml` — Runs `pnpm typecheck`, `pnpm test`, and `pnpm build` on PRs and pushes to `main`.
  - `pages.yml` — Builds `@omniwc/progress` and deploys `docs/index.html` + `demo/index.html` + IIFE bundle to GitHub Pages.
  - `publish.yml` — Uses Changesets + npm OIDC Trusted Publishing (`id-token: write`, Node 24) when `packages/**` or `.changeset/**` change on `main`.

## Commands

```bash
pnpm install       # Install workspace dependencies
pnpm typecheck     # Typecheck all packages (tsc --noEmit)
pnpm test          # Run Vitest unit tests across packages
pnpm build         # Build ESM, CJS, .d.ts/.d.cts, and IIFE bundles via tsup
pnpm changeset     # Create a changeset for versioning/publishing
```

## Design Conventions for `@omniwc/*` Packages

1. **Zero runtime dependencies** — Use native Web Components (`HTMLElement`, Shadow DOM, CSS custom properties) and guard browser globals (`typeof HTMLElement !== 'undefined'`, `typeof customElements !== 'undefined'`) for SSR safety.
2. **Subpath exports** — Keep framework adapters (e.g. `./next`) in optional subpath exports with optional `peerDependencies` (`peerDependenciesMeta.*.optional: true`).
3. **CDN / IIFE support** — Expose a minified IIFE bundle (`dist/omni-progress.global.js`) and set `unpkg` / `jsdelivr` fields in `package.json`.
4. **Public scoped publishing** — Include `"publishConfig": { "access": "public" }` in each `@omniwc/*` `package.json`.
