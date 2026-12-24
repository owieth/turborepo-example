import { remarkStructureDefaultOptions } from 'fumadocs-core/mdx-plugins/remark-structure';
import { defineConfig } from 'fumadocs-mdx/config';

export default defineConfig({
  mdxOptions: {
    remarkStructureOptions: {
      // Lets the search find commands such as `pnpm ui:add`.
      types: [...remarkStructureDefaultOptions.types, 'code'],
    },
    rehypeCodeOptions: {
      // Match shell commands and function names to the Grove heading colors.
      transformers: [
        {
          span(node) {
            const { style } = node.properties;
            if (typeof style === 'string') {
              node.properties.style = style
                .replace(/#622cbc|#b392f0/gi, 'var(--rust)')
                .replace(/#f97583/gi, 'var(--destructive)');
            }
          },
        },
      ],
      // The default light theme drops below 4.5:1 contrast on code blocks.
      themes: { light: 'github-light-high-contrast', dark: 'github-dark' },
    },
  },
});
