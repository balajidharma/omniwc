# @omniwc/core

Internal (`"private": true`) zero-dependency Web Component base class and accessibility/form utilities bundled at build time into `@omniwc/*` packages:

- `OmniElement` — SSR-safe `HTMLElement`, `adoptedStyleSheets` (+ `<style>` fallback), `setHostVars()`, `emit()`, and `defineElement()`.
- `OmniFormElement` — `ElementInternals`-backed form association.
- `FocusTrap`, `RovingTabIndex`, `DismissableLayer` — keyboard navigation and overlay dismissal helpers.
