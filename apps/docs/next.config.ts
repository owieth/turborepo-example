import nextra from 'nextra';

const withNextra = nextra({
  search: {
    codeblocks: false,
  },
});

export default withNextra({
  reactStrictMode: true,
  redirects() {
    return [{ source: '/', destination: '/docs', permanent: false }];
  },
});
