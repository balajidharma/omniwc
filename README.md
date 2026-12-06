# omniwc

Standalone, zero-dependency, open-source Web Component library, starting with **`@omniwc/progress`**.

- **Live Docs &amp; Playground**: `https://balajidharma.github.io/omniwc/`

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

<omni-progress color="#29d" height="3px" auto-links></omni-progress>
<omni-linear value="60">60%</omni-linear>
<omni-circular value="75" size="48">75%</omni-circular>
```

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
