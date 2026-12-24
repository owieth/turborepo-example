import { remarkStructureDefaultOptions } from 'fumadocs-core/mdx-plugins/remark-structure';
import { defineConfig } from 'fumadocs-mdx/config';

export default defineConfig({
  mdxOptions: {
    remarkStructureOptions: {
      // Lets the search find commands such as `pnpm ui:add`.
      types: [...remarkStructureDefaultOptions.types, 'code'],
    },
    rehypeCodeOptions: {
      // The default light theme drops below 4.5:1 contrast on code blocks.
      themes: { light: 'github-light-high-contrast', dark: 'github-dark' },
    },
  },
});
