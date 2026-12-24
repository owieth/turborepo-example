import type { Metadata } from 'next';
import { RootProvider } from 'fumadocs-ui/provider/next';

import './globals.css';

export const metadata: Metadata = {
  metadataBase: process.env.NEXT_PUBLIC_SITE_URL || undefined,
  title: {
    default: 'Turborepo Example Docs',
    template: '%s — Turborepo Example Docs',
  },
  description:
    'Documentation for the Turborepo Example monorepo template. Built with Next.js 16, React 19, Tailwind CSS v4, and TypeScript.',
  openGraph: {
    type: 'website',
    siteName: 'Turborepo Example Docs',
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
