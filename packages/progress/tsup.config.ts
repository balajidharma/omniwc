import { readFile, writeFile } from 'node:fs/promises';
import { defineConfig } from 'tsup';

async function ensureUseClient(filePath: string): Promise<void> {
  const content = await readFile(filePath, 'utf8');
  if (!content.startsWith('"use client";') && !content.startsWith("'use client';")) {
    await writeFile(filePath, `"use client";\n${content}`, 'utf8');
  }
}

export default defineConfig([
  {
    entry: {
      index: 'src/index.ts',
      'route-element': 'src/route-element.ts',
      'linear-element': 'src/linear-element.ts',
      'circular-element': 'src/circular-element.ts',
    },
    format: ['esm', 'cjs'],
    dts: {
      resolve: ['@omniwc/tokens', '@omniwc/core'],
    },
    sourcemap: true,
    clean: false,
    treeshake: true,
    noExternal: ['@omniwc/tokens', '@omniwc/core'],
  },
  {
    entry: {
      next: 'src/next.tsx',
    },
    format: ['esm', 'cjs'],
    dts: {
      resolve: ['@omniwc/tokens', '@omniwc/core'],
    },
    sourcemap: true,
    clean: false,
    treeshake: true,
    noExternal: ['@omniwc/tokens', '@omniwc/core'],
    external: ['react', 'react/jsx-runtime', 'next', 'next/navigation'],
    async onSuccess() {
      await ensureUseClient('dist/next.js');
      await ensureUseClient('dist/next.cjs');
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
