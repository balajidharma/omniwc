# @omniwc/progress

Zero-dependency Web Components for top, linear, and circular progress indicators with an `nprogress`-compatible controller and optional Next.js App Router adapter.

## Features

- **`<omni-progress>`**: Fixed top-of-viewport GPU-composited (`transform: scaleX()`) progress bar in Shadow DOM with concurrent `start()`/`done()` ref-counting, configurable `delay`, `auto-links`, and `indeterminate` mode.
- **`<omni-linear>`**: Inline linear bar supporting `determinate`, `indeterminate`, and `buffer` variants with a label `<slot>`.
- **`<omni-circular>`**: Inline SVG progress ring supporting `determinate` and `indeterminate` variants with a centered `<slot>`.
- **`@omniwc/progress/next`**: Optional `<ProgressProvider>` for Next.js App Router.

## Subpath Exports

- `@omniwc/progress` — Full bundle & auto-registration
- `@omniwc/progress/linear` — `<omni-linear>` only
- `@omniwc/progress/circular` — `<omni-circular>` only
- `@omniwc/progress/next` — Next.js App Router `<ProgressProvider>`
