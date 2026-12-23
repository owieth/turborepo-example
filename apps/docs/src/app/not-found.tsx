import type { Metadata } from 'next';
import { DefaultNotFound } from 'fumadocs-ui/layouts/home/not-found';

import DocsLayout from './docs/layout';

export const metadata: Metadata = {
  title: '404: Page Not Found',
};

export default function NotFound() {
  return (
    <DocsLayout>
      {/* The skip link of the layout points to this id. */}
      <main id="nd-page" className="flex [grid-area:main]">
        <DefaultNotFound />
      </main>
    </DocsLayout>
  );
}
