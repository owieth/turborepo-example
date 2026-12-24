import { DocsLayout } from 'fumadocs-ui/layouts/docs';

import { REPOSITORY_URL } from '@/lib/repository';
import { source } from '@/lib/source';

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <DocsLayout
      tree={source.getPageTree()}
      nav={{
        title: (
          <span className="font-serif text-xl font-normal tracking-tight">
            Turborepo Example
          </span>
        ),
        url: '/docs',
      }}
      sidebar={{
        banner: <div aria-hidden="true" className="grove mx-auto my-5 w-24" />,
      }}
      githubUrl={REPOSITORY_URL}
      themeSwitch={{ mode: 'light-dark-system' }}
    >
      {children}
    </DocsLayout>
  );
}
