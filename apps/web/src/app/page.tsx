import { Button } from '@repo/ui/components/button';
import { Card } from '@repo/ui/components/card';
import { ThemeToggle } from '@repo/ui/components/theme-toggle';

const REPOSITORY_URL = 'https://github.com/owieth/turborepo-example';
const DOCS_URL =
  process.env.NEXT_PUBLIC_DOCS_URL || 'http://localhost:3001/docs';

const CONTENTS = [
  {
    title: 'Web app',
    description: 'Next.js 16, React 19 and Tailwind CSS v4',
    code: 'apps/web',
  },
  {
    title: 'Docs site',
    description: 'Fumadocs with MDX pages and full text search',
    code: 'apps/docs',
  },
  {
    title: 'Shared UI',
    description: 'Seven components, light and dark tokens',
    code: 'packages/ui',
  },
  {
    title: 'Tests',
    description: 'A unit test per component; pnpm test:smoke checks both apps',
    code: 'pnpm test',
  },
  {
    title: 'CI',
    description:
      'Format, versions, lint, types, tests and build on every pull request',
    code: 'ci.yml',
  },
];

const NEXT_STEPS = [
  {
    title: 'Replace the home page',
    description: 'One file, plus its loading state',
    code: 'apps/web/src/app/page.tsx',
  },
  {
    title: 'Change the look',
    description: 'Colors and radius of both apps',
    code: 'packages/ui/styles/globals.css',
  },
  {
    title: 'Write your docs',
    description: 'One MDX file per page',
    code: 'apps/docs/content/docs',
  },
];

const START_COMMANDS = `git clone ${REPOSITORY_URL}.git
cd turborepo-example
pnpm install
pnpm dev`;

function DetailList({ items }: { items: typeof CONTENTS }) {
  return (
    <ul className="mt-8 border-t">
      {items.map(({ title, description, code }) => (
        <li
          key={title}
          className="grid gap-x-6 gap-y-0.5 border-b py-4 md:grid-cols-[11.25rem_1fr_auto] md:items-baseline"
        >
          <span className="font-medium">{title}</span>
          <span className="text-muted-foreground text-pretty">
            {description}
          </span>
          <code className="text-sm break-words">{code}</code>
        </li>
      ))}
    </ul>
  );
}

export default function Home() {
  return (
    <div className="min-h-dvh">
      <header className="mx-auto flex w-[90%] max-w-7xl items-center gap-4 border-b py-4 text-sm font-bold sm:gap-7 sm:py-6">
        <span className="mr-auto font-serif text-base font-normal tracking-tight sm:text-2xl">
          Turborepo Example
        </span>
        <nav
          aria-label="Main"
          className="flex gap-4 sm:gap-7 [&_a:hover]:underline"
        >
          <a href="#start" className="hidden sm:inline">
            Start
          </a>
          <a href={DOCS_URL}>Docs</a>
          <a href={REPOSITORY_URL}>GitHub</a>
        </nav>
        <ThemeToggle />
      </header>
      <main>
        <section className="mx-auto grid w-[88%] max-w-6xl items-center justify-items-center gap-11 py-12 text-center md:grid-cols-[42%_1fr] md:gap-[9%] md:py-[min(6vw,6rem)] md:text-left">
          <div>
            <p className="text-rust font-mono text-xs font-bold tracking-[0.16em] uppercase">
              A Next.js starter
            </p>
            <h1 className="my-5 text-[clamp(3.5rem,6.8vw,6.5rem)] leading-[1.05] tracking-[-0.055em]">
              Two apps,
              <br />
              <em className="text-rust">one root.</em>
            </h1>
            <p className="mb-7 max-w-md text-lg text-pretty lg:text-xl/relaxed">
              A web app and a Fumadocs site grow from the same UI package. Edit
              a component once and see it change in both.
            </p>
            <Button asChild size="lg" className="h-14 gap-6 px-6 text-base">
              <a href={DOCS_URL}>
                Read the guide <span aria-hidden="true">→</span>
              </a>
            </Button>
          </div>
          <div
            aria-hidden="true"
            className="grove w-56 md:order-first md:w-full"
          />
        </section>
        <div className="mx-auto flex w-[90%] max-w-7xl justify-between border-y py-5 font-serif text-xs sm:text-lg">
          <span>apps/web　:3000</span>
          <span>packages/ui</span>
          <span>apps/docs　:3001</span>
        </div>
        <div className="mx-auto grid max-w-4xl gap-16 px-4 pt-16 sm:px-6 md:gap-24 md:pt-24">
          <section>
            <h2 className="text-rust text-4xl text-balance">What is in it</h2>
            <DetailList items={CONTENTS} />
          </section>

          <section id="start">
            <h2 className="text-rust text-4xl text-balance">Start</h2>
            <p className="text-muted-foreground mt-1.5 text-pretty">
              You need a current release of Node.js 22, 24 or 26, and pnpm 10 or
              later.
            </p>
            <Card className="bg-muted mt-7 border-0 px-6 py-5">
              <pre className="text-sm/loose wrap-anywhere whitespace-pre-wrap">
                {START_COMMANDS}
              </pre>
            </Card>
          </section>

          <section>
            <h2 className="text-rust text-4xl text-balance">Make it yours</h2>
            <DetailList items={NEXT_STEPS} />
          </section>
        </div>
      </main>

      <footer className="text-muted-foreground mx-auto flex max-w-4xl gap-6 px-4 pt-22 pb-10 text-sm sm:px-6 md:pt-34">
        <span className="mr-auto">MIT License</span>
        <a href={DOCS_URL} className="hover:text-foreground">
          Docs
        </a>
        <a href={REPOSITORY_URL} className="hover:text-foreground">
          GitHub
        </a>
      </footer>
    </div>
  );
}
