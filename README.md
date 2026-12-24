# Turborepo Example

<picture>
  <source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset=".github/assets/screenshot-dark-mobile.png">
  <source media="(max-width: 600px)" srcset=".github/assets/screenshot-light-mobile.png">
  <source media="(prefers-color-scheme: dark)" srcset=".github/assets/screenshot-dark.png">
  <img alt="Grove home page with two oranges on one branch beside the headline Two apps, one root and a link to the guide" src=".github/assets/screenshot-light.png" width="100%">
</picture>

A Next.js web app and a searchable Fumadocs site share **Grove**, a theme built around botanical illustrations, Fraunces headings and a single set of light and dark colors. Edit a button in `packages/ui` and see it change in both apps.

**[Use this template](https://github.com/new?template_name=turborepo-example&template_owner=owieth)** · [Make it yours](apps/docs/content/docs/make-it-yours.mdx) · [Architecture](apps/docs/content/docs/architecture.mdx) · [CI](https://github.com/owieth/turborepo-example/actions/workflows/ci.yml)

## Getting Started

Use [Node.js](https://nodejs.org/) 22 (22.22.2+), 24 (24.15.0+) or 26 and later, with [pnpm](https://pnpm.io/installation) 10 or later. To try the example locally, run

```sh
git clone https://github.com/owieth/turborepo-example.git
cd turborepo-example
pnpm install
pnpm dev
```

Open [the web app](http://localhost:3000) and [the docs](http://localhost:3001/docs). No accounts or API keys are required.

## Inside the workspace

| App        | Local address         | Start editing                          |
| ---------- | --------------------- | -------------------------------------- |
| @repo/web  | `localhost:3000`      | [Home page](apps/web/src/app/page.tsx) |
| @repo/docs | `localhost:3001/docs` | [MDX pages](apps/docs/content/docs)    |

Both apps use Next.js 16, React 19, Tailwind CSS v4 and TypeScript 6. Turborepo runs tasks across the pnpm workspace. Shared [TypeScript](packages/tsconfig) and [ESLint](packages/eslint-config-custom) settings live alongside the [UI package](packages/ui).

## Explore the guide

<picture>
  <source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset=".github/assets/docs-dark-mobile.png">
  <source media="(max-width: 600px)" srcset=".github/assets/docs-light-mobile.png">
  <source media="(prefers-color-scheme: dark)" srcset=".github/assets/docs-dark.png">
  <img alt="Getting Started in Fumadocs with Node.js and pnpm prerequisites and installation commands" src=".github/assets/docs-light.png" width="100%">
</picture>

- [Try the components](http://localhost:3001/docs/ui-components) with the dev server running, or [read the examples](apps/docs/content/docs/ui-components.mdx).
- [Change Grove](apps/docs/content/docs/make-it-yours.mdx#change-the-look) in the [shared stylesheet](packages/ui/styles/globals.css). The font files and their licenses are in [styles/fonts](packages/ui/styles/fonts).
- [Add an app](apps/docs/content/docs/make-it-yours.mdx) with its own development port, such as `next dev --port 3002`.
- The [GitHub Pages landing page](https://owieth.github.io/turborepo-example/) is separate from the Fumadocs app.

## Checks

Run these from the repository root. See [Contributing](CONTRIBUTING.md) for the branch and commit conventions.

| Command             | What it does                                 |
| ------------------- | -------------------------------------------- |
| `pnpm format:check` | Check formatting with Prettier               |
| `pnpm deps:lint`    | Check pinned versions and package boundaries |
| `pnpm lint`         | Run ESLint                                   |
| `pnpm check-types`  | Check TypeScript                             |
| `pnpm test`         | Run UI unit tests with coverage              |
| `pnpm build`        | Build both apps                              |
| `pnpm test:smoke`   | Build and smoke test both apps               |

## Deployment

Use a separate Vercel project for each app. Set `NEXT_PUBLIC_DOCS_URL` to the full guide URL including `/docs`.

| Project | Root directory | Environment variables                         |
| ------- | -------------- | --------------------------------------------- |
| Web     | `apps/web`     | `NEXT_PUBLIC_APP_URL`, `NEXT_PUBLIC_DOCS_URL` |
| Docs    | `apps/docs`    | `NEXT_PUBLIC_SITE_URL`                        |

[Deployment guide](apps/docs/content/docs/deployment.mdx) · [MIT license](LICENSE)
