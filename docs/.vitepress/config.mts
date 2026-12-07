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
    nav: [
      { text: 'Guide', link: '/guide/getting-started' },
      { text: 'Theming', link: '/guide/theming' },
      { text: 'Progress', link: '/components/progress' },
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
        items: [{ text: 'Progress', link: '/components/progress' }],
      },
    ],
    socialLinks: [{ icon: 'github', link: 'https://github.com/balajidharma/omniwc' }],
  },
});
