import customConfig from '@repo/eslint-config-custom';

/** @type {import('eslint').Linter.Config[]} */
const config = [
  ...customConfig,
  {
    name: 'root/settings',
    settings: {
      next: {
        rootDir: ['apps/*/'],
      },
    },
  },
];

export default config;
