# UI

Shared React component library built with shadcn/ui, Radix primitives, and Tailwind CSS.

## Components

| Component | Description                                                                  |
| --------- | ---------------------------------------------------------------------------- |
| `Button`  | Button with variants (default, destructive, outline, secondary, ghost, link) |

## Adding Components

```bash
pnpm ui:add label
```

Then follow the cleanup steps in [`ui-components.mdx`](../../apps/docs/content/docs/ui-components.mdx#adding-components): the CLI adds an external `cn` package that must be replaced with `@ui/lib/utils`.

Or manually create components in the `components/` directory following the existing patterns.

## Usage

Import components in any app:

```tsx
import { Button } from 'ui/components/button';
```

## Styling

Global styles and Tailwind theme are defined in `styles/globals.css`. Apps import this file in their root layout.
