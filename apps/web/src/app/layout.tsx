import type { Metadata, Viewport } from 'next';

import '@repo/ui/styles/globals.css';

import { Providers } from './providers';

export const metadata: Metadata = {
  metadataBase: process.env.NEXT_PUBLIC_APP_URL || undefined,
  title: {
    default: 'Turborepo Example',
    template: '%s — Turborepo Example',
  },
  description:
    'A small, finished Next.js monorepo with an app, a docs site and a shared UI package. No accounts needed.',
  openGraph: {
    type: 'website',
    siteName: 'Turborepo Example',
    url: './',
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fff9eb' },
    { media: '(prefers-color-scheme: dark)', color: '#102c22' },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
