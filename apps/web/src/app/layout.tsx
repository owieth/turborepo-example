import type { Metadata, Viewport } from 'next';

import './globals.css';

import { Providers } from './providers';

export const metadata: Metadata = {
  metadataBase: process.env.NEXT_PUBLIC_APP_URL || undefined,
  title: {
    default: 'Web — Turborepo Example',
    template: '%s — Turborepo Example',
  },
  description:
    'A modern monorepo template built with Next.js 16, React 19, Tailwind CSS v4, and TypeScript.',
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fafafa' },
    { media: '(prefers-color-scheme: dark)', color: '#18181b' },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-background text-foreground">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
