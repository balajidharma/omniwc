import DefaultTheme from 'vitepress/theme';
import type { Theme } from 'vitepress';
import { h } from 'vue';
import './custom.css';
import ThemeSettings from './ThemeSettings.vue';

export default {
  extends: DefaultTheme,
  Layout() {
    return h(DefaultTheme.Layout, null, {
      'layout-bottom': () => h(ThemeSettings),
    });
  },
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
