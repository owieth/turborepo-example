import type { Metadata, Viewport } from 'next';
import { RootProvider } from 'fumadocs-ui/provider/next';
import { Fragment_Mono, Instrument_Sans } from 'next/font/google';

import './globals.css';

const instrumentSans = Instrument_Sans({
  subsets: ['latin'],
  display: 'optional',
  variable: '--font-instrument-sans',
});

const fragmentMono = Fragment_Mono({
  subsets: ['latin'],
  weight: '400',
  // The adjusted fallback is Arial, which is not monospaced.
  adjustFontFallback: false,
  variable: '--font-fragment-mono',
});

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
      dir="ltr"
      className={`${instrumentSans.variable} ${fragmentMono.variable}`}
      suppressHydrationWarning
    >
      <body className="flex min-h-dvh flex-col antialiased">
        <RootProvider>{children}</RootProvider>
      </body>
    </html>
  );
}
