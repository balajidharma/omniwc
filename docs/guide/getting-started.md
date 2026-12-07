# Getting Started

Install `@omniwc/progress` from npm:

```bash
npm install @omniwc/progress
# or
pnpm add @omniwc/progress
```

## Framework Setup

::: code-group

```tsx [Next.js App Router]
// app/layout.tsx
import { Suspense } from 'react';
import { ProgressProvider } from '@omniwc/progress/next';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Suspense fallback={null}>
          <ProgressProvider color="primary" delay={120}>
            {children}
          </ProgressProvider>
        </Suspense>
      </body>
    </html>
  );
}
```

```tsx [React]
import '@omniwc/progress';
import { progress } from '@omniwc/progress';

export function App() {
  return (
    <>
      <omni-progress-route color="primary" auto-links />
      <omni-progress-linear value={65} color="secondary">65%</omni-progress-linear>
      <omni-progress-circular value={80} size={48}>80%</omni-progress-circular>
      <button onClick={() => { progress.start(); setTimeout(() => progress.done(), 600); }}>
        Run
      </button>
    </>
  );
}
```

```vue [Vue 3]
<!-- vite.config.ts: isCustomElement: (tag) => tag.startsWith('omni-') -->
<script setup lang="ts">
import '@omniwc/progress';
import { ref } from 'vue';
const value = ref(45);
</script>

<template>
  <omni-progress-route color="primary" auto-links />
  <omni-progress-linear :value="value" color="secondary">{{ value }}%</omni-progress-linear>
  <omni-progress-circular :value="value" size="48">{{ value }}%</omni-progress-circular>
</template>
```

```svelte [Svelte]
<script lang="ts">
  import '@omniwc/progress';
  let value = 60;
</script>

<omni-progress-route color="primary" auto-links />
<omni-progress-linear {value}>{value}%</omni-progress-linear>
<omni-progress-circular {value} size="48">{value}%</omni-progress-circular>
```

```astro [Astro]
---
// src/layouts/Layout.astro
---
<html>
  <body>
    <omni-progress-route color="primary" auto-links></omni-progress-route>
    <slot />
    <script>
      import '@omniwc/progress';
    </script>
  </body>
</html>
```

```html [CDN]
<script src="https://unpkg.com/@omniwc/progress/dist/omni-progress.global.js"></script>

<omni-progress-route color="primary" auto-links></omni-progress-route>
<omni-progress-linear value="50">50%</omni-progress-linear>
<omni-progress-circular value="75" size="48">75%</omni-progress-circular>

<script>
  OmniProgress.progress.start();
  setTimeout(() => OmniProgress.progress.done(), 800);
</script>
```

:::

## Imperative Hook in Next.js (`useProgress`)

```tsx
'use client';
import { useProgress } from '@omniwc/progress/next';

export function SaveButton() {
  const { start, done } = useProgress();

  async function handleSave() {
    start();
    try {
      await fetch('/api/save', { method: 'POST' });
    } finally {
      done();
    }
  }

  return <button onClick={handleSave}>Save</button>;
}
```
