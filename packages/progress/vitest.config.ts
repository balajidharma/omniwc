import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: {
    alias: {
      '@omniwc/core': fileURLToPath(new URL('../core/src/index.ts', import.meta.url)),
      '@omniwc/tokens': fileURLToPath(new URL('../tokens/src/index.ts', import.meta.url)),
    },
  },
  test: {
    environment: 'happy-dom',
    globals: true,
    include: ['tests/**/*.test.ts'],
  },
});
