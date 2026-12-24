# Docs

Fumadocs-powered documentation site with MDX, full-text search, and theme customization.

## Development

From the repository root:

```bash
pnpm dev --filter @repo/docs
```

Runs on [http://localhost:3001/docs](http://localhost:3001/docs).

## Content Structure

Documentation pages live in `content/docs/`. Add `.mdx` files to create new pages. `content/docs/meta.json` sets their order in the sidebar; pages it does not list come last.

## Live Examples

The examples on the UI Components page live in `src/examples/`. The page renders each one in a `<Preview>` and shows its source with `<include>`.

## Search

Search is built into Fumadocs. The `/api/search` route searches the page content, also in development.

## Tech Stack

- Next.js 16
- Fumadocs 17
- MDX
- Components, colors and fonts from `packages/ui`
