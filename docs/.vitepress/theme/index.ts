import DefaultTheme from 'vitepress/theme';
import type { Theme } from 'vitepress';

export default {
  extends: DefaultTheme,
  async enhanceApp() {
    if (typeof window !== 'undefined') {
      await Promise.all([
        import('../../../packages/progress/src/index'),
        import('../../../packages/button/src/index'),
        import('../../../packages/badge/src/index'),
        import('../../../packages/avatar/src/index'),
        import('../../../packages/skeleton/src/index'),
        import('../../../packages/divider/src/index'),
      ]);
    }
  },
} satisfies Theme;
