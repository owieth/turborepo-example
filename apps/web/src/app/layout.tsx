import type { Metadata, Viewport } from 'next';
import { Fragment_Mono, Instrument_Sans } from 'next/font/google';

import '@repo/ui/styles/globals.css';

import { Providers } from './providers';

const instrumentSans = Instrument_Sans({
  subsets: ['latin'],
  variable: '--font-instrument-sans',
});

const fragmentMono = Fragment_Mono({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-fragment-mono',
});

export const metadata: Metadata = {
  metadataBase: process.env.NEXT_PUBLIC_APP_URL || undefined,
  title: {
    default: 'Web — Turborepo Example',
    template: '%s — Turborepo Example',
  },
  description:
    'A modern monorepo template built with Next.js 16, React 19, Tailwind CSS v4, and TypeScript.',
  openGraph: {
    type: 'website',
    siteName: 'Turborepo Example',
    url: './',
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fbfbfa' },
    { media: '(prefers-color-scheme: dark)', color: '#121314' },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${instrumentSans.variable} ${fragmentMono.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
