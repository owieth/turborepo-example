import type { Metadata } from 'next';
import { NotFoundPage } from 'nextra-theme-docs';
import { SkipNavContent } from 'nextra/components';

export const metadata: Metadata = {
  title: '404: Page Not Found',
};

export default function NotFound() {
  return (
    <main>
      <SkipNavContent />
      <NotFoundPage />
    </main>
  );
}
