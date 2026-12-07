# @omniwc/progress

[![npm version](https://img.shields.io/npm/v/@omniwc/progress)](https://www.npmjs.com/package/@omniwc/progress)
[![npm bundle size](https://img.shields.io/bundlephobia/minzip/@omniwc/progress)](https://bundlephobia.com/package/@omniwc/progress)
[![CI](https://github.com/balajidharma/omniwc/actions/workflows/ci.yml/badge.svg)](https://github.com/balajidharma/omniwc/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://github.com/balajidharma/omniwc/blob/main/LICENSE)

Zero-dependency Web Components for top, linear, and circular progress indicators with a lightweight imperative controller and optional Next.js App Router adapter.

- **Live Docs & Playground**: https://balajidharma.github.io/omniwc/

## Features

- **`<omni-progress-route>`**: Fixed top or bottom-of-viewport (`position="top" | "bottom"`) GPU-composited (`transform: scaleX()`) progress bar in Shadow DOM with `env(safe-area-inset-*)` mobile support, concurrent `start()`/`done()` ref-counting, configurable `delay`, `auto-links`, and `indeterminate` mode.
- **`<omni-progress-linear>`**: Inline linear bar supporting `determinate`, `indeterminate`, and `buffer` variants with a label `<slot>`.
- **`<omni-progress-circular>`**: Inline SVG progress ring supporting `determinate` and `indeterminate` variants with a centered `<slot>`.
- **Theme Tokens**: Supports `color="primary" | "secondary" | "success" | "warning" | "danger"` backed by `--omni-color-*` CSS variables.
- **`@omniwc/progress/next`**: Optional `<ProgressProvider>` and `useProgress()` hook for Next.js App Router.

## Comparison

| Feature | `@omniwc/progress` | `bprogress` | `nprogress` |
| --- | :---: | :---: | :---: |
| Top Route Progress Bar | Yes | Yes | Yes |
| Inline Linear & Buffer Bar | Yes | No | No |
| Inline Circular SVG Ring | Yes | No | No |
| Zero CSS Import (Shadow DOM) | Yes | No | No |
| Framework-Agnostic Web Components | Yes | No | No |
| Next.js App Router Adapter | Yes | Yes | No |
| Concurrent Ref-Counting & `delay` | Yes | Yes | No |

## Subpath Exports

- `@omniwc/progress` — Full bundle & auto-registration (`<omni-progress-route>`, `<omni-progress-linear>`, `<omni-progress-circular>`)
- `@omniwc/progress/route` — `<omni-progress-route>` only
- `@omniwc/progress/linear` — `<omni-progress-linear>` only
- `@omniwc/progress/circular` — `<omni-progress-circular>` only
- `@omniwc/progress/next` — Next.js App Router `<ProgressProvider>` & `useProgress()`
