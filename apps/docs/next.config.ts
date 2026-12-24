import { createMDX } from 'fumadocs-mdx/next';

const withMDX = createMDX();

export default withMDX({
  reactStrictMode: true,
  redirects() {
    return [{ source: '/', destination: '/docs', permanent: false }];
  },
  rewrites() {
    return [
      // Next.js would serve the page of /docs here.
      { source: '/docs/index', destination: '/docs/not-found' },
      { source: '/docs/:path*.md', destination: '/markdown/docs/:path*.md' },
    ];
  },
});
