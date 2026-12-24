import { createMDX } from 'fumadocs-mdx/next';

const withMDX = createMDX();

export default withMDX({
  reactStrictMode: true,
  redirects() {
    return [{ source: '/', destination: '/docs', permanent: false }];
  },
  rewrites() {
    return [
      { source: '/docs/:path*.md', destination: '/markdown/docs/:path*.md' },
    ];
  },
});
