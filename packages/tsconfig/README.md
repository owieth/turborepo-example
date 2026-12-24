# TypeScript Configuration

Shared TypeScript configurations for the monorepo.

## Configurations

| File                 | Purpose                                                   |
| -------------------- | --------------------------------------------------------- |
| `base.json`          | Base strict config with declarations and isolated modules |
| `nextjs.json`        | Next.js apps — extends base with JSX, Next.js plugin      |
| `react-library.json` | React libraries — extends base with ES2022, react-jsx     |

## Usage

Extend in your `tsconfig.json`:

```json
{
  "extends": "@repo/tsconfig/nextjs.json",
  "compilerOptions": {
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

Each app sets its own `paths`: TypeScript resolves them relative to the file that defines them, and does not merge them with the preset. Use them only for files of the same app. Import other packages by name, for example `@repo/ui/components/button`, so that their `exports` apply.
