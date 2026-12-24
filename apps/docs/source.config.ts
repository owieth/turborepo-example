import { defineConfig } from 'fumadocs-mdx/config';

export default defineConfig({
  mdxOptions: {
    rehypeCodeOptions: {
      // The default light theme drops below 4.5:1 contrast on code blocks.
      themes: { light: 'github-light-high-contrast', dark: 'github-dark' },
    },
  },
});
