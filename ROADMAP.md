# `omniwc` Roadmap

A living roadmap for scaling `omniwc` into a full, zero-dependency Web Component library alongside **Shoelace**, **Adobe Spectrum**, **Material Web**, and **Radix UI / shadcn/ui** — powered by `@omniwc/tokens` and shared internal `@omniwc/core` utilities.

---

## Completed Foundation

- [x] Monorepo setup with `pnpm` workspaces (`packages/*`, `apps/*`), Changesets, and npm OIDC Trusted Publishing
- [x] `@omniwc/progress` (`0.6.1`): `<omni-progress-route>`, `<omni-progress-linear>`, `<omni-progress-circular>`, `ProgressController`, and `@omniwc/progress/next`
- [x] `@omniwc/tokens` (`0.1.0`): Optional `--omni-color-*`, `--omni-radius-*`, `--omni-space-*`, `.dark` mode, and shadcn/Tailwind fallbacks (`--primary`, `--secondary`, `--destructive`, `--radius`)
- [x] `::part()` styling hooks across all `@omniwc/progress` Shadow DOM elements
- [x] RTL support using CSS logical properties (`inset-inline-start`, `inset-inline-end`, `:host(:dir(rtl))`)
- [x] SSR-safe host elements (dynamic styles and `role`/`aria-*` kept inside Shadow DOM)
- [x] Framework JSX TypeScript declarations (`HTMLElementTagNameMap`, React, `svelteHTML`, `@omniwc/progress/vue`)
- [x] Multi-framework test & example apps (`apps/react`, `apps/vue`, `apps/svelte`, `apps/next`, `apps/cdn`) + Playwright E2E suite
- [x] VitePress documentation site (`docs/`)

---

## Phase 1 — Core Foundation (`@omniwc/core` + `@omniwc/tokens` v0.2)

- [x] Create internal `@omniwc/core` (`packages/core`, `"private": true` — bundled into each component at build time so end users never install it) with `OmniElement`:
  - [x] SSR-safe `HTMLElement` global guard
  - [x] Constructable Stylesheets (`adoptedStyleSheets`) with `<style>` fallback
  - [x] Internal Shadow DOM dynamic `:host` style helper (zero host `this.style` mutation)
  - [x] Typed `emit(name, detail)` `CustomEvent` helper (`bubbles`, `composed`, `cancelable`)
  - [x] Idempotent `defineElement(tagName, Class)` registration helper
- [x] Shared behavior base / controllers in `@omniwc/core`:
  - [x] `OmniFormElement` (`ElementInternals` for `formAssociated`, `FormData`, validation, `disabled`)
  - [x] `FocusTrap` & `RovingTabIndex` keyboard navigation controllers
  - [x] `DismissableLayer` (Escape key + outside-click stack)
- [x] Refactor `@omniwc/progress` onto `OmniElement` (inlined via `tsup` `noExternal` + `dts.resolve` to keep 0 runtime dependencies)
- [x] Expand `@omniwc/tokens` (`v0.2.0`) with typography (`--omni-font-*`), shadows (`--omni-shadow-*`), z-index scale (`--omni-z-*`), motion (`--omni-duration-*`), and focus ring (`--omni-ring-*`) tokens

---

## Phase 2 — Essential Primitives

- [x] `@omniwc/button`: `<omni-button>`, `<omni-icon-button>` (`solid | outline | ghost | danger`, `size`, `loading`, `disabled`, `href`, `::part(base | label | spinner)`)
- [x] `@omniwc/badge`: `<omni-badge>`, `<omni-tag>` (variants, dot indicator, removable `omni-remove` event)
- [x] `@omniwc/avatar`: `<omni-avatar>`, `<omni-avatar-group>` (image fallback, initials, status dot)
- [x] `@omniwc/skeleton`: `<omni-skeleton>` (text, circle, rect, shimmer with `prefers-reduced-motion`)
- [x] `@omniwc/divider`: `<omni-divider>` (horizontal/vertical, label `<slot>`)

---

## Phase 3 — Form Controls (`ElementInternals`)

- [ ] `@omniwc/input`: `<omni-input>`, `<omni-textarea>` (prefix/suffix slots, clearable, password toggle, validation state)
- [ ] `@omniwc/checkbox`: `<omni-checkbox>`, `<omni-switch>` (indeterminate state, keyboard Space toggle, `omni-change`)
- [ ] `@omniwc/radio`: `<omni-radio-group>`, `<omni-radio>` (roving `tabindex` + arrow keys)
- [ ] `@omniwc/slider`: `<omni-slider>` (single/range, RTL-aware, keyboard step)

---

## Phase 4 — Overlays, Navigation & Feedback

- [ ] `@omniwc/dialog`: `<omni-dialog>`, `<omni-drawer>` (native Top Layer `<dialog>` / `popover`, focus trap, return-focus, `omni-request-close`)
- [ ] `@omniwc/tooltip`: `<omni-tooltip>` (hover/focus delay, smart flip positioning)
- [ ] `@omniwc/dropdown`: `<omni-dropdown>`, `<omni-menu>`, `<omni-menu-item>` (typeahead search, arrow-key nav)
- [ ] `@omniwc/select`: `<omni-select>`, `<omni-option>` (searchable, multi-select, `ElementInternals` form value)
- [ ] `@omniwc/tabs`: `<omni-tabs>`, `<omni-tab>`, `<omni-tab-panel>` (roving `tabindex`, animated indicator)
- [ ] `@omniwc/toast`: `<omni-toast>`, `toast()` imperative controller (stacking, auto-dismiss, pause on hover)

---

## Phase 5 — Ecosystem, DX & Quality Automation

- [ ] Custom Elements Manifest (`@custom-elements-manifest/analyzer`) generating `custom-elements.json` per package
- [ ] Auto-generated VS Code `vscode.html-custom-data.json` + React / Vue / Svelte JSX typings from `custom-elements.json`
- [ ] `@axe-core/playwright` accessibility checks in `e2e/` CI runs
- [ ] Bundle-size budgets (`size-limit`) enforced in GitHub Actions CI
- [ ] Per-component interactive playgrounds and live `::part()` / token theme customizer in `docs/`
