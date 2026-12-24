import { llms, loader } from 'fumadocs-core/source';
import { defineDocs } from 'fumadocs-mdx/macro';

const docs = defineDocs({
  dir: 'content/docs',
  docs: {
    lastModified: true,
    postprocess: {
      includeProcessedMarkdown: {
        // The code below each preview shows the same example.
        filterElement: node =>
          !(node.type === 'mdxJsxFlowElement' && node.name === 'Preview'),
      },
    },
  },
});

export const source = loader(docs.toFumadocsSource(), {
  baseUrl: '/docs',
});

// Serves each page as Markdown for the "Copy Markdown" button.
export const markdown = llms(source, {
  renderPage: async page =>
    `# ${page.data.title}\n\n${await page.data.getText('processed')}`,
});
