# omniwc

[![npm version](https://img.shields.io/npm/v/@omniwc/progress)](https://www.npmjs.com/package/@omniwc/progress)
[![npm bundle size](https://img.shields.io/bundlephobia/minzip/@omniwc/progress)](https://bundlephobia.com/package/@omniwc/progress)
[![CI](https://github.com/balajidharma/omniwc/actions/workflows/ci.yml/badge.svg)](https://github.com/balajidharma/omniwc/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)

Standalone, zero-dependency, open-source Web Component library, starting with **`@omniwc/progress`** — Top, Linear (determinate/buffer/indeterminate), and Circular SVG progress indicators in one Shadow DOM package.

- **Live Docs & Playground**: https://balajidharma.github.io/omniwc/

![@omniwc/progress demo](./docs/public/assets/demo.gif)

## Comparison

| Feature | `@omniwc/progress` | `bprogress` | `nprogress` |
| --- | :---: | :---: | :---: |
| **Top Route Progress Bar** (`<omni-progress-route>`) | Yes | Yes | Yes |
| **Inline Linear & Buffer Bar** (`<omni-progress-linear>`) | Yes | No | No |
| **Inline Circular SVG Ring** (`<omni-progress-circular>`) | Yes | No | No |
| **Zero Runtime Dependencies** | Yes | Yes | Yes |
| **Zero CSS Import (Shadow DOM)** | Yes | No (CSS required) | No (CSS required) |
| **Framework-Agnostic Web Components** | Yes | No (DOM/Adapters) | No (DOM only) |
| **Next.js App Router Adapter** | Yes (`./next`) | Yes (`@bprogress/next`) | No |
| **UI Kit Theme Tokens (`--omni-color-*`)** | Yes | No | No |
| **Concurrent `start()`/`done()` Ref-Counting** | Yes | Yes | No |
| **Anti-Flash `delay` Option** | Yes | Yes | No |
| **CDN / IIFE Global Bundle** | Yes | Yes | Yes |

## Packages

- [`@omniwc/progress`](./packages/progress) — Top, Linear, and Circular progress Web Components with an `nprogress`-compatible controller and optional Next.js App Router adapter (`@omniwc/progress/next`).

## Quick Start

```bash
npm install @omniwc/progress
```

```html
<script type="module">
  import '@omniwc/progress';
  import { progress } from '@omniwc/progress';

  progress.start();
  setTimeout(() => progress.done(), 800);
</script>

<omni-progress-route color="primary" height="3px" position="top" auto-links></omni-progress-route>
<omni-progress-linear value="60" color="secondary">60%</omni-progress-linear>
<omni-progress-circular value="75" size="48" color="primary">75%</omni-progress-circular>
```

> Mobile-safe & themeable: respects `env(safe-area-inset-top)` / `env(safe-area-inset-bottom)`, supports `position="bottom"`, and reads global `--omni-color-primary` / `--omni-color-secondary` CSS tokens.

### Next.js App Router (`@omniwc/progress/next`)

```tsx
// app/layout.tsx
import { Suspense } from 'react';
import { ProgressProvider } from '@omniwc/progress/next';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Suspense fallback={null}>
          <ProgressProvider color="#29d" delay={120}>
            {children}
          </ProgressProvider>
        </Suspense>
      </body>
    </html>
  );
}

// Client Component (Server Actions / mutations)
'use client';
import { useProgress } from '@omniwc/progress/next';

export function SaveButton() {
  const { start, done } = useProgress();
  return <button onClick={() => { start(); setTimeout(() => done(), 500); }}>Save</button>;
}
```

## Development

```bash
pnpm install
pnpm typecheck
pnpm test
pnpm build
```

## License

MIT
