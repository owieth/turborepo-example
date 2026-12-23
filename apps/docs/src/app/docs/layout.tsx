import { DocsLayout } from 'fumadocs-ui/layouts/docs';

import { REPOSITORY_URL } from '@/lib/repository';
import { source } from '@/lib/source';

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <DocsLayout
      tree={source.getPageTree()}
      nav={{ title: 'Turborepo Example', url: '/docs' }}
      githubUrl={REPOSITORY_URL}
      themeSwitch={{ mode: 'light-dark-system' }}
    >
      {children}
    </DocsLayout>
  );
}
