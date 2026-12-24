# Turborepo Example

[![CI](https://github.com/owieth/turborepo-example/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/owieth/turborepo-example/actions/workflows/ci.yml)

A small, finished Next.js monorepo with an app, a docs site and a shared UI package. No accounts needed.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/assets/screenshot-dark.png">
  <img alt="Home page of the web app: a short text about the template with a button, an input, a badge and other shared components inside the sentences" src=".github/assets/screenshot-light.png">
</picture>

## Why This Template

- **Small enough to read.** Two apps, one UI package with seven components, and two config packages.
- **Finished.** Formatting, lint, types, unit tests, builds and a smoke test of both apps run on every pull request.
- **Nothing to sign up for.** No database, login or API keys. `pnpm install` and `pnpm dev` are enough to start.

Built with Next.js 16, React 19, Tailwind CSS v4, TypeScript 6.0, Turborepo, and pnpm workspaces.

## Architecture

```mermaid
graph TD
    A[apps/web] -->|imports| D[packages/ui]
    B[apps/docs] -->|imports| D
    A -->|extends| E[packages/tsconfig]
    B -->|extends| E
    A -->|extends| F[packages/eslint-config-custom]
    B -->|extends| F
    D -->|extends| E
    D -->|extends| F
```

## What's Inside

### Apps

| App         | Description                           | Port |
| ----------- | ------------------------------------- | ---- |
| `apps/web`  | Next.js application with Tailwind CSS | 3000 |
| `apps/docs` | Fumadocs documentation site           | 3001 |

Give every new app its own port in its `dev` script, for example `next dev --port 3002`. Without one, it can take the port of another app and `pnpm dev` fails.

### Packages

| Package                         | Description                                                 |
| ------------------------------- | ----------------------------------------------------------- |
| `packages/ui`                   | Shared React component library (shadcn/ui, Radix, Tailwind) |
| `packages/tsconfig`             | Shared TypeScript configurations                            |
| `packages/eslint-config-custom` | Shared ESLint configuration                                 |

## Prerequisites

- [Node.js](https://nodejs.org/) 22 (22.22.2 or later), 24 (24.15.0 or later), or 26 and later
- [pnpm](https://pnpm.io/installation) >= 10

## Getting Started

For your own project, start with [Use this template](https://github.com/new?template_name=turborepo-example&template_owner=owieth) and follow [Make It Yours](apps/docs/content/docs/make-it-yours.mdx). It covers what to rename, removing the docs app, and adding apps and packages.

To try the template or contribute to it, clone this repository:

```bash
git clone https://github.com/owieth/turborepo-example.git
cd turborepo-example
pnpm install
pnpm dev
```

## Scripts

| Command             | Description                          |
| ------------------- | ------------------------------------ |
| `pnpm dev`          | Start all apps in development mode   |
| `pnpm build`        | Build all apps and packages          |
| `pnpm lint`         | Lint all apps and packages           |
| `pnpm check-types`  | Check types in all apps and packages |
| `pnpm test`         | Run UI unit tests with coverage      |
| `pnpm test:smoke`   | Build and smoke test both apps       |
| `pnpm clean`        | Clean all build outputs              |
| `pnpm format`       | Format all files                     |
| `pnpm format:check` | Check formatting without writing     |
| `pnpm deps:lint`    | Check that dependencies are pinned   |
| `pnpm deps:fix`     | Pin dependencies to exact versions   |

## Project Structure

```
turborepo-example/
  apps/
    web/                 Next.js application
    docs/                Fumadocs documentation
  packages/
    ui/                  Shared component library
    tsconfig/            TypeScript configurations
    eslint-config-custom/ ESLint shared config
  docs/                  GitHub Pages landing page
  turbo.json             Turborepo task orchestration
  pnpm-workspace.yaml    Workspace definition
```

## Deployment

Deploy each app as its own [Vercel](https://vercel.com/) project from the same repository:

| Project | Root Directory | Environment variables                         |
| ------- | -------------- | --------------------------------------------- |
| Web     | `apps/web`     | `NEXT_PUBLIC_APP_URL`, `NEXT_PUBLIC_DOCS_URL` |
| Docs    | `apps/docs`    | `NEXT_PUBLIC_SITE_URL`                        |

- `NEXT_PUBLIC_APP_URL` and `NEXT_PUBLIC_SITE_URL` are the public URLs of the web and docs apps. `NEXT_PUBLIC_DOCS_URL` is the docs link shown in the web app, including the `/docs` path.
- Vercel skips builds of unaffected projects for repositories connected through GitHub.
- Builds on Vercel use Remote Caching. Run `pnpm turbo login` and `pnpm turbo link` to use the same cache locally. App builds on Vercel and on your machine do not share results, because `VERCEL_ENV` is part of their cache key.

See the [deployment guide](apps/docs/content/docs/deployment.mdx) for the full setup, including other Git providers.

## Tech Stack

- [Next.js 16](https://nextjs.org/) — React framework
- [React 19](https://react.dev/) — UI library
- [Tailwind CSS v4](https://tailwindcss.com/) — Utility-first CSS
- [TypeScript 6.0](https://www.typescriptlang.org/) — Type safety
- [Turborepo](https://turbo.build/) — Build orchestration
- [pnpm](https://pnpm.io/) — Package management
- [shadcn/ui](https://ui.shadcn.com/) — Component primitives
- [Fumadocs](https://www.fumadocs.dev/) — Documentation framework

## License

MIT
