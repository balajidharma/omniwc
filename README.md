<a href="https://balajidharma.github.io/omniwc/">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/public/assets/hero-banner.jpg" />
    <source media="(prefers-color-scheme: light)" srcset="./docs/public/assets/hero-banner-light.jpg" />
    <img src="./docs/public/assets/hero-banner-light.jpg" alt="Omni Web Components" width="100%" />
  </picture>
</a>

# Omni Web Components (`omniwc`)

[![CI](https://github.com/balajidharma/omniwc/actions/workflows/ci.yml/badge.svg)](https://github.com/balaji/docker/node/omniwc/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)

**Omni Web Components** (`@omniwc/*`) is a standalone, zero-dependency, open-source Web Component library built with native `HTMLElement` and Shadow DOM — featuring Progress, Button, Badge & Tag, Avatar, Skeleton, Divider, and optional `@omniwc/tokens`.

- **Live Docs & Playground**: https://balajidharma.github.io/omniwc/

## Comparison

| Feature | `omniwc` (`@omniwc/*`) | Shoelace | Material Web | Radix UI | shadcn/ui |
| --- | :---: | :---: | :---: | :---: | :---: |
| **Zero Runtime Dependencies** | Yes | No (`lit`) | No (`lit`) | No (React) | Yes (copy-paste) |
| **Install Per-Component** | Yes | No (monolith) | Partial | Yes | Copy-paste |
| **Framework-Agnostic Web Components** | Yes | Yes | Yes | No (React only) | No (React only) |
| **Zero CSS Import (Shadow DOM)** | Yes | Theme CSS | No | No | Tailwind CSS |
| **`::part()` Styling Hooks** | Yes | Yes | Limited | N/A | N/A |
| **SSR-Safe Host (No `this.style` / `role` Mutation)** | Yes | Partial | Partial | Yes | Yes |
| **Built-in RTL Logical CSS** | Yes | Yes | Yes | Manual | Manual |
| **shadcn / Tailwind Variable Fallbacks** | Yes (`@omniwc/tokens`) | No | No | No | Native |
| **React / Vue / Svelte JSX Types** | Yes | Partial | Manual | React only | React only |

## Packages

- [`@omniwc/progress`](./packages/progress) — Top/bottom route loader, linear/buffer bar, and circular SVG ring with imperative controller and Next.js App Router adapter (`@omniwc/progress/next`).
- [`@omniwc/button`](./packages/button) — `<omni-button>` and `<omni-icon-button>` with variants, sizes, loading state, and link mode.
- [`@omniwc/badge`](./packages/badge) — `<omni-badge>` and `<omni-tag>` with variants, dot indicator, and removable `omni-remove` event.
- [`@omniwc/avatar`](./packages/avatar) — `<omni-avatar>` and `<omni-avatar-group>` with image fallback, initials, and status indicator.
- [`@omniwc/skeleton`](./packages/skeleton) — `<omni-skeleton>` loading placeholder (`text`, `circle`, `rect`) with reduced-motion support.
- [`@omniwc/divider`](./packages/divider) — `<omni-divider>` horizontal/vertical separator with optional label slot.
- [`@omniwc/tokens`](./packages/tokens) — Optional shared `--omni-*` CSS design tokens with `.dark` mode and shadcn/Tailwind fallbacks.

See [ROADMAP.md](./ROADMAP.md) for upcoming Form Controls, Overlays, and Custom Elements Manifest milestones.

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

## Development & Testing

### 1. Packages (Unit & DOM Tests)

```bash
pnpm install
pnpm typecheck
pnpm test
pnpm build
```

### 2. Framework Apps (`apps/*`)

Runnable example/test apps live under `apps/` (`react`, `vue`, `svelte`, `next`, `cdn`). Build `@omniwc/progress` first, then typecheck or build all apps:

```bash
pnpm typecheck:apps
pnpm build:apps
```

To run any app locally:

```bash
pnpm --filter @omniwc/app-react dev   # http://localhost:4101
pnpm --filter @omniwc/app-vue dev     # http://localhost:4102
pnpm --filter @omniwc/app-svelte dev  # http://localhost:4103
pnpm --filter @omniwc/app-next dev    # http://localhost:4104
pnpm --filter @omniwc/app-cdn dev     # http://localhost:4105 (uses dist/omni-progress.global.js)
```

### 3. End-to-End Tests (Playwright)

Install Playwright's Chromium browser (and system dependencies on Linux if needed), then run the E2E suite across all 5 apps:

```bash
pnpm exec playwright install chromium
sudo pnpm exec playwright install-deps chromium  # Linux only, if missing shared libs
pnpm build
pnpm test:e2e
```

### 4. Documentation Site

```bash
pnpm docs:dev    # Local VitePress dev server
pnpm docs:build  # Production docs build
```

## License

MIT
