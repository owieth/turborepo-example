# ESLint Config Custom

Shared ESLint configuration extending Next.js, Turborepo, and Prettier rules.

## What's Included

- `eslint-config-next` — Next.js and TypeScript rules
- `eslint-config-turbo` — Turborepo best practices
- `eslint-config-prettier` — Disables rules that conflict with Prettier

## Usage

Add `"@repo/eslint-config-custom": "workspace:*"` to the `devDependencies` of your app or package, then create an `eslint.config.mjs`:

```js
import customConfig from '@repo/eslint-config-custom';

/** @type {import('eslint').Linter.Config[]} */
const config = [...customConfig];

export default config;
```
