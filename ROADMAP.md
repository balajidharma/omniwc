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
- [ ] `@omniwc/card`: `<omni-card>` with named slots (`header`, `footer`) and composable header, title, description, content, and footer layout

---

## Phase 3 — Form Controls (`ElementInternals`)

- [ ] `@omniwc/input`: `<omni-input>`, `<omni-textarea>` (`label`, `error` state, prefix/suffix icon slots, clearable, password toggle, validation state, and `ElementInternals` form support)
- [ ] `@omniwc/checkbox` / `@omniwc/switch`: `<omni-checkbox>`, `<omni-switch>` (indeterminate state, keyboard Space toggle, `omni-change`, `ElementInternals` form support)
- [ ] `@omniwc/radio`: `<omni-radio-group>`, `<omni-radio>` (roving `tabindex` + arrow keys)
- [ ] `@omniwc/slider`: `<omni-slider>` (single/range, RTL-aware, keyboard step)
- [ ] `@omniwc/toggle-group`: `<omni-toggle-group>`, `<omni-toggle-button>` (segmented control for view/plan switchers, single or multi-select)
- [ ] `@omniwc/otp-input`: `<omni-otp-input>` (2FA / verification code input with paste, auto-advance, and `ElementInternals`)
- [ ] `@omniwc/date-picker`: `<omni-calendar>`, `<omni-date-picker>` (single/range selection, keyboard nav, localization)
- [ ] `@omniwc/file-upload`: `<omni-file-upload>` (drag-and-drop dropzone, file validation, upload progress)

---

## Phase 4 — Overlays, Navigation & Feedback

- [ ] `@omniwc/dialog`: `<omni-dialog>`, `<omni-drawer>` (native Top Layer `<dialog>` / `popover`, Escape & backdrop click dismissal, focus trap, return-focus, `omni-request-close`)
- [ ] `@omniwc/tooltip`: `<omni-tooltip>` (hover/focus delay, smart flip positioning)
- [ ] `@omniwc/popover`: `<omni-popover>`, `<omni-hover-card>` (native `popover` API + CSS Anchor Positioning, rich contextual previews)
- [ ] `@omniwc/dropdown`: `<omni-dropdown>`, `<omni-menu>`, `<omni-menu-item>` (click-outside & Escape dismissal, typeahead search, arrow-key nav)
- [ ] `@omniwc/select`: `<omni-select>`, `<omni-option>`, and generic `<omni-combobox>` (searchable, multi-select, `ElementInternals` form value)
- [ ] `@omniwc/tabs`: `<omni-tabs>`, `<omni-tab>`, `<omni-tab-panel>` (WAI-ARIA `tablist`/`tab`/`tabpanel` roles, keyboard arrow navigation, roving `tabindex`, animated indicator)
- [ ] `@omniwc/accordion`: `<omni-accordion>`, `<omni-accordion-item>`, `<omni-collapsible>` (FAQs, settings panels, smooth height transitions)
- [ ] `@omniwc/breadcrumb`: `<omni-breadcrumb>`, `<omni-breadcrumb-item>` (accessible `nav` hierarchy with custom separator slot)
- [ ] `@omniwc/stepper`: `<omni-stepper>`, `<omni-step>` (multi-step onboarding, checkout, and wizard flows)
- [ ] `@omniwc/pagination`: `<omni-pagination>` (numbered pages, accessible navigation controls)
- [ ] `@omniwc/alert` & `@omniwc/toast`: `<omni-alert>` (inline verification/error banners) and `<omni-toast>` + `toast()` imperative controller (`aria-live="polite"`, stacking, auto-dismiss, pause on hover)

---

## Phase 5 — Modern Web & SaaS Patterns (Current Trends)

- [ ] `@omniwc/command`: `<omni-command>`, `<omni-command-dialog>` (`Cmd+K` / `Ctrl+K` command palette & spotlight search with fuzzy filtering)
- [ ] `@omniwc/table`: `<omni-table>` (accessible data table with sorting, row selection, sticky headers, and responsive overflow)
- [ ] `@omniwc/carousel`: `<omni-carousel>`, `<omni-carousel-item>` (CSS Scroll Snap media/testimonial slider with `prefers-reduced-motion`)
- [ ] `@omniwc/sidebar`: `<omni-sidebar>`, `<omni-app-shell>` (responsive collapsible navigation rail & SaaS dashboard shell)
- [ ] `@omniwc/empty-state`: `<omni-empty-state>` (standardized zero-data / error-state layout with icon, description, and action slots)
- [ ] `@omniwc/copy-button`: `<omni-copy-button>` (one-click clipboard copy with visual feedback for docs, code, and API keys)

---

## Phase 6 — Ecosystem, DX & Quality Automation

- [ ] Custom Elements Manifest (`@custom-elements-manifest/analyzer`) generating `custom-elements.json` per package
- [ ] Auto-generated VS Code `vscode.html-custom-data.json` + React / Vue / Svelte JSX typings from `custom-elements.json`
- [ ] `@axe-core/playwright` accessibility checks in `e2e/` CI runs
- [ ] Bundle-size budgets (`size-limit`) enforced in GitHub Actions CI
- [ ] Per-component interactive playgrounds and live `::part()` / token theme customizer in `docs/`
