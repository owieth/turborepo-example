# UI

Shared React component library built with shadcn/ui, Radix primitives, and Tailwind CSS.

## Components

| Component     | Description                                                                  |
| ------------- | ---------------------------------------------------------------------------- |
| `Badge`       | Label with variants (default, secondary, destructive, outline)               |
| `Button`      | Button with variants (default, destructive, outline, secondary, ghost, link) |
| `Card`        | Container with header, title, description, content and footer parts          |
| `Input`       | Styled text input                                                            |
| `Label`       | Name of a form field                                                         |
| `Skeleton`    | Placeholder shown while content loads                                        |
| `ThemeToggle` | Button that switches between light and dark mode, using `next-themes`        |

## Adding Components

```bash
pnpm ui:add separator
```

The new files work without changes. See [`ui-components.mdx`](../../apps/docs/content/docs/ui-components.mdx#adding-components) for details.

Or manually create components in the `components/` directory following the existing patterns.

## Usage

Import components in any app:

```tsx
import { Button } from '@repo/ui/components/button';
```

Inside this package, use the package imports from `package.json`, such as `#components/button` and `#lib/utils`.

## Styling

Global styles and Tailwind theme are defined in `styles/globals.css`. `apps/web` imports this file in its root layout. `apps/docs` imports it in `src/app/globals.css` and maps the tokens to the colors of Fumadocs there.

Grove uses Fraunces for headings, DM Sans for text and Space Mono for code. The Latin WOFF2 files and their SIL Open Font License notices live in `styles/fonts`. Update the font faces and Tailwind font variables in `styles/globals.css` together. The `grove` utility loads one illustration per theme.

The `themeColor` values in `src/app/layout.tsx` of both apps repeat the light and dark `--background` tokens as hex colors, so change them together.
