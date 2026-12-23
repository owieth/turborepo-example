# Turborepo Example

A modern monorepo template built with Next.js 16, React 19, Tailwind CSS v4, TypeScript 6.0, Turborepo, and pnpm workspaces.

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
- Builds on Vercel use Remote Caching. Run `pnpm turbo login` and `pnpm turbo link` to use the same cache locally.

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
