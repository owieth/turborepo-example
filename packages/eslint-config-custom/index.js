import nextConfig from 'eslint-config-next';
import nextTypescriptConfig from 'eslint-config-next/typescript';
import turboConfig from 'eslint-config-turbo/flat';
import prettierConfig from 'eslint-config-prettier/flat';

/** @type {import('eslint').Linter.Config[]} */
const config = [
  ...nextConfig,
  ...nextTypescriptConfig,
  ...turboConfig,
  prettierConfig,
  {
    name: 'custom/overrides',
    rules: {
      '@next/next/no-html-link-for-pages': 'off',
    },
  },
];

export default config;
