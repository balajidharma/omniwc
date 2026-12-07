import { defineConfig } from 'vitepress';

export default defineConfig({
  title: 'Omni Web Components',
  description: 'Zero-dependency Web Component library starting with @omniwc/progress',
  base: '/omniwc/',
  vue: {
    template: {
      compilerOptions: {
        isCustomElement: (tag) => tag.startsWith('omni-'),
      },
    },
  },
  themeConfig: {
    search: {
      provider: 'local',
    },
    nav: [
      { text: 'Guide', link: '/guide/getting-started' },
      { text: 'Theming', link: '/guide/theming' },
      {
        text: 'Components',
        items: [
          { text: 'Progress', link: '/components/progress' },
          { text: 'Button', link: '/components/button' },
          { text: 'Badge & Tag', link: '/components/badge' },
          { text: 'Avatar', link: '/components/avatar' },
          { text: 'Skeleton', link: '/components/skeleton' },
          { text: 'Divider', link: '/components/divider' },
        ],
      },
    ],
    sidebar: [
      {
        text: 'Guide',
        items: [
          { text: 'Getting Started', link: '/guide/getting-started' },
          { text: 'Theming & Colors', link: '/guide/theming' },
        ],
      },
      {
        text: 'Components',
        items: [
          { text: 'Progress', link: '/components/progress' },
          { text: 'Button', link: '/components/button' },
          { text: 'Badge & Tag', link: '/components/badge' },
          { text: 'Avatar', link: '/components/avatar' },
          { text: 'Skeleton', link: '/components/skeleton' },
          { text: 'Divider', link: '/components/divider' },
        ],
      },
    ],
    socialLinks: [{ icon: 'github', link: 'https://github.com/balajidharma/omniwc' }],
  },
});
