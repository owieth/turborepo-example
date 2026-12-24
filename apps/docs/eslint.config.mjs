import customConfig from '@repo/eslint-config-custom';

/** @type {import('eslint').Linter.Config[]} */
const config = [...customConfig, { ignores: ['public/_pagefind/**'] }];

export default config;
