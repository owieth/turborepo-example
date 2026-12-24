# AGENTS.md

A pnpm and Turborepo monorepo: two Next.js apps in `apps/`, shared packages in `packages/`. See [Architecture](apps/docs/content/docs/architecture.mdx). Each app has its own `AGENTS.md`, which `next dev` maintains.

## Commands

Run these from the repository root:

```bash
pnpm install
pnpm dev                    # web on port 3000, docs on port 3001
pnpm dev --filter @repo/web # one app, by its full package name
pnpm format                 # write formatting
pnpm deps:lint              # exact versions and package boundaries
pnpm lint
pnpm check-types
pnpm test
pnpm test:smoke             # build both apps, then test them
```

## Dependencies

Use exact versions, without `^` or `~`. Look up the latest version first:

```bash
pnpm view zod version
pnpm add --save-exact zod@<version> --filter @repo/web
```

## Components

Shared components live in `packages/ui`. Run `pnpm ui:add separator` there to add one, or `pnpm ui:add login-01` in `apps/web` to add a block. The command asks before it overwrites an existing file. Without a terminal it then stops with exit code 0 before it creates any files, also with `--yes`; `yes n | pnpm ui:add login-01` works and keeps the existing files. See [Adding Components](apps/docs/content/docs/ui-components.mdx#adding-components).

Apps import `@repo/ui/components/button`. Files inside `packages/ui` import `#components/button`.

## Commits

Follow [CONTRIBUTING.md](CONTRIBUTING.md) for branch names and commit messages.
