import type { Metadata } from 'next';
import { RootProvider } from 'fumadocs-ui/provider/next';

import './globals.css';

import './globals.css';

import { SITE_URL } from '@/lib/site-url';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Turborepo Example — Documentation',
  description:
    'Documentation for the Turborepo Example monorepo template. Built with Next.js 16, React 19, Tailwind CSS v4, and TypeScript.',
  openGraph: {
    type: 'website',
    siteName: 'Turborepo Example — Documentation',
    url: './',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <body className="flex min-h-dvh flex-col">
        <RootProvider>{children}</RootProvider>
      </body>
    </html>
  );
}
