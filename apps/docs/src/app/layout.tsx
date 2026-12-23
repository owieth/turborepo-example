import type { Metadata } from 'next';
import { Footer, Layout, Navbar } from 'nextra-theme-docs';
import { Head } from 'nextra/components';
import { getPageMap } from 'nextra/page-map';
import 'nextra-theme-docs/style.css';

import './globals.css';

const REPOSITORY_URL = 'https://github.com/owieth/turborepo-example';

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

const navbar = (
  <Navbar
    logo={<b>Turborepo Example</b>}
    logoLink="/docs"
    projectLink={REPOSITORY_URL}
  />
);
const footer = (
  <Footer>MIT {new Date().getFullYear()} © Olivier Winkler.</Footer>
);

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <Head />
      <body>
        <Layout
          navbar={navbar}
          pageMap={await getPageMap()}
          docsRepositoryBase={`${REPOSITORY_URL}/tree/main/apps/docs`}
          footer={footer}
        >
          {children}
        </Layout>
      </body>
    </html>
  );
}
