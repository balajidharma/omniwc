import DefaultTheme from 'vitepress/theme';
import type { Theme } from 'vitepress';

export default {
  extends: DefaultTheme,
  async enhanceApp() {
    if (typeof window !== 'undefined') {
      await import('../../../packages/progress/src/index');
    }
  },
} satisfies Theme;
