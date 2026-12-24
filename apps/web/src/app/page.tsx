import { Badge } from '@repo/ui/components/badge';
import { Button } from '@repo/ui/components/button';
import { Card } from '@repo/ui/components/card';
import { Input } from '@repo/ui/components/input';
import { Skeleton } from '@repo/ui/components/skeleton';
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
    description: 'Colors and radius of the shared components',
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

const SETTINGS_SECTIONS = ['General', 'Environment', 'Domains', 'Members'];

const ENVIRONMENT_VARIABLES = [
  {
    name: 'NEXT_PUBLIC_APP_URL',
    value: 'https://example.com',
    hint: 'The public address of the web app.',
  },
  {
    name: 'NEXT_PUBLIC_DOCS_URL',
    value: 'https://docs.example.com/docs',
    hint: 'The docs link, including the /docs path.',
  },
];

const DEPLOY_PROJECTS = [
  { name: 'Web', directory: 'apps/web' },
  { name: 'Docs', directory: 'apps/docs' },
];

function Introduction() {
  return (
    <div className="text-muted-foreground mx-auto max-w-4xl px-4 pt-8 text-[1.6875rem]/11 sm:px-6 md:pt-18 md:text-4xl/relaxed">
      <h1 className="text-foreground inline font-medium">
        The smallest Next.js monorepo that is already finished.
      </h1>{' '}
      <div className="inline">
        An app, a docs site and one shared package, with tests and CI. No
        accounts needed. The package holds a{' '}
        <div className="inline whitespace-nowrap">
          <Button
            asChild
            className="relative -top-0.5 h-9 align-middle text-base md:h-11 md:px-5 md:text-lg"
          >
            <a
              href={REPOSITORY_URL}
              aria-label="Button: open the template on GitHub"
            >
              Button
            </a>
          </Button>
          ,
        </div>{' '}
        an{' '}
        <div className="inline whitespace-nowrap">
          <Input
            aria-label="Sample input"
            placeholder="Input"
            className="text-foreground relative -top-0.5 inline-flex h-9 w-44 align-middle text-base md:h-11 md:w-56 md:text-lg"
          />
          ,
        </div>{' '}
        a{' '}
        <div className="inline whitespace-nowrap">
          <Badge
            variant="secondary"
            className="relative -top-0.5 rounded-md align-middle text-sm md:px-3 md:py-1 md:text-base"
          >
            Badge
          </Badge>
          ,
        </div>{' '}
        a card{' '}
        <div className="inline whitespace-nowrap">
          <Card
            aria-hidden="true"
            className="relative -top-0.5 inline-grid h-11 w-18 content-start gap-1 rounded-md p-2 align-middle shadow-md md:h-13 md:w-23 md:gap-1.5 md:p-2.5"
          >
            <div className="bg-foreground h-1 w-1/2 rounded-full" />
            <div className="bg-input/55 h-1 w-11/12 rounded-full" />
            <div className="bg-input/55 h-1 w-2/3 rounded-full" />
          </Card>
          ,
        </div>{' '}
        a skeleton{' '}
        <div
          aria-hidden="true"
          className="relative -top-0.5 inline-grid w-20 gap-2 align-middle md:w-26"
        >
          <Skeleton className="bg-border h-2.5 animate-none md:h-3" />
          <Skeleton className="bg-border h-2.5 w-2/3 animate-none md:h-3" />
        </div>{' '}
        and a theme toggle{' '}
        <div className="inline whitespace-nowrap">
          <div className="text-foreground relative -top-0.5 inline-flex align-middle">
            <ThemeToggle />
          </div>
          .
        </div>{' '}
        Change one here and both apps change.
      </div>
    </div>
  );
}

function WebWindow() {
  return (
    <div className="bg-card overflow-hidden rounded-xl border shadow-2xl xl:absolute xl:top-0 xl:left-0 xl:h-125 xl:w-200">
      <div className="text-muted-foreground flex h-11 items-center gap-2.5 border-b px-4 text-xs">
        <span className="text-foreground font-semibold">Web</span>
        apps/web
      </div>
      <div className="grid h-full sm:grid-cols-[10.5rem_minmax(0,1fr)]">
        <div className="text-muted-foreground hidden border-r px-2.5 py-4 sm:block">
          {SETTINGS_SECTIONS.map(section => (
            <div
              key={section}
              data-current={section === 'Environment'}
              className="data-[current=true]:bg-secondary data-[current=true]:text-foreground rounded-md px-2.5 py-1.5 data-[current=true]:font-medium"
            >
              {section}
            </div>
          ))}
        </div>
        <div className="max-w-lg px-5 py-6 sm:px-8 sm:py-7">
          <p className="text-lg font-medium">Environment variables</p>
          <p className="text-muted-foreground mb-5">
            These are read when the app is built.
          </p>
          {ENVIRONMENT_VARIABLES.map(({ name, value, hint }) => (
            <div key={name} className="mb-4 grid gap-1.5">
              <span className="font-mono text-xs">{name}</span>
              <Input
                readOnly
                value={value}
                aria-label={name}
                className="h-9 font-mono text-xs"
              />
              <span className="text-muted-foreground text-xs">{hint}</span>
            </div>
          ))}
          <div className="mt-6 flex gap-2">
            <Button size="sm">Save</Button>
            <Button size="sm" variant="outline">
              Cancel
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

function DocsWindow() {
  return (
    <div className="bg-card overflow-hidden rounded-xl border shadow-2xl xl:absolute xl:top-24 xl:right-0 xl:h-137 xl:w-117">
      <div className="text-muted-foreground flex h-11 items-center gap-2.5 border-b px-4 text-xs">
        <span className="text-foreground font-semibold">Docs</span>
        apps/docs
        <Badge variant="secondary" className="ml-auto">
          MDX
        </Badge>
      </div>
      <div className="text-muted-foreground px-5 py-6 sm:px-8 sm:py-7">
        <p className="text-foreground mb-2 text-2xl font-medium">Deployment</p>
        <p>
          Each app deploys as its own project, both connected to the same Git
          repository.
        </p>
        <p className="text-foreground mt-6 mb-1 text-base font-semibold">
          Create the projects
        </p>
        <p>
          Import the repository twice, once per app, and set the root directory
          of each project.
        </p>
        <Card className="mt-4 divide-y text-xs">
          <div className="text-muted-foreground grid grid-cols-[4rem_1fr] px-3.5 py-2.5">
            <span>Project</span>
            <span>Root directory</span>
          </div>
          {DEPLOY_PROJECTS.map(({ name, directory }) => (
            <div key={name} className="grid grid-cols-[4rem_1fr] px-3.5 py-2.5">
              <span>{name}</span>
              <code>{directory}</code>
            </div>
          ))}
        </Card>
        <p className="text-foreground mt-6 mb-1 text-base font-semibold">
          Remote caching
        </p>
        <pre className="bg-secondary text-foreground mt-3 rounded-md px-3.5 py-3 text-xs/relaxed">
          {'pnpm turbo login\npnpm turbo link'}
        </pre>
      </div>
    </div>
  );
}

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
      <header className="mx-auto flex max-w-4xl items-center gap-4 px-4 py-5 text-sm sm:gap-6 sm:px-6">
        <span className="mr-auto font-semibold">Turborepo Example</span>
        <nav
          aria-label="Main"
          className="text-muted-foreground flex gap-4 sm:gap-6"
        >
          <a href="#start" className="hover:text-foreground hidden sm:inline">
            Start
          </a>
          <a href={DOCS_URL} className="hover:text-foreground">
            Docs
          </a>
          <a href={REPOSITORY_URL} className="hover:text-foreground">
            GitHub
          </a>
        </nav>
        <ThemeToggle />
      </header>

      <main>
        <Introduction />

        <figure className="mx-auto mt-18 max-w-6xl px-4 sm:px-6 md:mt-28 xl:px-0">
          <div
            inert
            className="relative grid gap-6 text-sm select-none xl:block xl:h-161"
          >
            <WebWindow />
            <DocsWindow />
          </div>
          <figcaption className="text-muted-foreground mt-5 text-sm text-pretty">
            A sample settings screen in the web app and a shortened example of a
            docs page. Same buttons, fields and cards, from one package.
          </figcaption>
        </figure>

        <div className="mx-auto grid max-w-4xl gap-22 px-4 pt-22 sm:px-6 md:gap-34 md:pt-34">
          <section>
            <h2 className="text-2xl font-medium text-balance">What is in it</h2>
            <DetailList items={CONTENTS} />
          </section>

          <section id="start">
            <h2 className="text-2xl font-medium text-balance">Start</h2>
            <p className="text-muted-foreground mt-1.5 text-pretty">
              You need a current release of Node.js 22, 24 or 26, and pnpm 10 or
              later.
            </p>
            <Card className="mt-7 px-6 py-5">
              <pre className="text-sm/loose wrap-anywhere whitespace-pre-wrap">
                {START_COMMANDS}
              </pre>
            </Card>
          </section>

          <section>
            <h2 className="text-2xl font-medium text-balance">Make it yours</h2>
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
