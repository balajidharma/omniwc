import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm', 'cjs'],
  dts: {
    resolve: ['@omniwc/tokens', '@omniwc/core'],
  },
  sourcemap: true,
  clean: false,
  treeshake: true,
  noExternal: ['@omniwc/tokens', '@omniwc/core'],
});
