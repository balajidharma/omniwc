import { defineConfig } from 'tsup';

export default defineConfig([
  {
    entry: {
      index: 'src/index.ts',
      'linear-element': 'src/linear-element.ts',
      'circular-element': 'src/circular-element.ts',
    },
    format: ['esm', 'cjs'],
    dts: true,
    sourcemap: true,
    clean: true,
    treeshake: true,
  },
  {
    entry: {
      next: 'src/next.tsx',
    },
    format: ['esm', 'cjs'],
    dts: true,
    sourcemap: true,
    clean: false,
    treeshake: true,
    external: ['react', 'react/jsx-runtime', 'next', 'next/navigation'],
    banner: {
      js: '"use client";',
    },
  },
  {
    entry: {
      'omni-progress': 'src/index.ts',
    },
    format: ['iife'],
    globalName: 'OmniProgress',
    minify: true,
    sourcemap: true,
    clean: false,
  },
]);
