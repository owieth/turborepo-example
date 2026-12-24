# Docs

Nextra-powered documentation site with MDX, full-text search, and theme customization.

## Development

From the repository root:

```bash
pnpm dev --filter @repo/docs
```

Runs on [http://localhost:3001/docs](http://localhost:3001/docs).

## Content Structure

Documentation pages live in `content/docs/`. Add `.mdx` files to create new pages. `content/docs/_meta.ts` sets their order in the sidebar; pages it does not list come last.

## Search

Search is powered by Pagefind and works after building from the repository root:

```bash
pnpm build --filter @repo/docs
```

## Tech Stack

- Next.js 16
- Nextra 4.6
- MDX
