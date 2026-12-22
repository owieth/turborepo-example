import { Button } from '@ui/components/button';
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@ui/components/card';
import { ThemeToggle } from '@ui/components/theme-toggle';

const DOCS_URL = process.env.NEXT_PUBLIC_DOCS_URL || 'http://localhost:3001';

const FEATURES = [
  {
    title: 'Turborepo Caching',
    description:
      'Incremental builds with content-aware hashing. Only rebuild what changed.',
  },
  {
    title: 'Shared UI Library',
    description:
      'shadcn/ui components with Radix primitives, shared across all apps.',
  },
  {
    title: 'TypeScript Strict',
    description:
      'Centralized tsconfig with strict type checking and declaration maps.',
  },
  {
    title: 'Tailwind CSS v4',
    description:
      'CSS-first configuration with custom theme variables and dark mode.',
  },
  {
    title: 'Nextra Documentation',
    description:
      'Full documentation site with MDX, search, and automatic navigation.',
  },
  {
    title: 'pnpm Workspaces',
    description:
      'Fast, disk-efficient package management with native monorepo support.',
  },
];

export default function Home() {
  return (
    <div className="min-h-dvh">
      <div className="fixed top-[max(1rem,env(safe-area-inset-top))] right-[max(1rem,env(safe-area-inset-right))]">
        <ThemeToggle />
      </div>
      <header className="flex flex-col items-center justify-center px-4 pt-24 pb-16 text-center sm:pt-32">
        <p className="text-muted-foreground mb-4 text-sm font-medium tracking-widest uppercase">
          Monorepo Template
        </p>
        <h1 className="max-w-2xl text-5xl font-extrabold tracking-tight text-balance sm:text-6xl lg:text-7xl">
          Turborepo
          <span className="text-muted-foreground block">Example</span>
        </h1>
        <p className="text-muted-foreground mt-6 max-w-lg text-lg text-pretty">
          Everything you need to build, ship, and scale. Next.js 16, React 19,
          Tailwind CSS v4, and TypeScript.
        </p>
        <div className="mt-8 flex gap-4">
          <Button asChild>
            <a href="https://github.com/owieth/turborepo-example">
              Get Started
            </a>
          </Button>
          <Button variant="outline" asChild>
            <a href={DOCS_URL}>Documentation</a>
          </Button>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 pb-24">
        <section>
          <h2 className="mb-8 text-center text-2xl font-bold text-balance">
            Features
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map(feature => (
              <Card key={feature.title}>
                <CardHeader>
                  <CardTitle
                    role="heading"
                    aria-level={3}
                    className="text-sm text-balance"
                  >
                    {feature.title}
                  </CardTitle>
                  <CardDescription className="text-pretty">
                    {feature.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </section>
      </main>

      <footer className="text-muted-foreground border-t px-4 py-8 text-center text-sm">
        Built with Turborepo, Next.js, and Tailwind CSS.
      </footer>
    </div>
  );
}
