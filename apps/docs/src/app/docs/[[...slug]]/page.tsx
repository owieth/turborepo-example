import type { Metadata } from 'next';
import { File, Files, Folder } from 'fumadocs-ui/components/files';
import {
  DocsBody,
  DocsDescription,
  DocsPage,
  DocsTitle,
  MarkdownCopyButton,
  PageLastUpdate,
} from 'fumadocs-ui/layouts/docs/page';
import defaultMdxComponents from 'fumadocs-ui/mdx';
import { notFound } from 'next/navigation';

import { PageFooter } from '@/components/page-footer';
import { PageMenu } from '@/components/page-menu';
import { REPOSITORY_URL } from '@/lib/repository';
import { source } from '@/lib/source';

interface Props {
  params: Promise<{ slug?: string[] }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return source.generateParams();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = source.getPage((await params).slug);
  if (!page) notFound();

  return { title: page.data.title, description: page.data.description };
}

export default async function Page({ params }: Props) {
  const page = source.getPage((await params).slug);
  if (!page) notFound();

  const { body: MDX, toc } = await page.data.load();
  const markdownUrl = `${page.url}.md`;

  return (
    <DocsPage
      toc={toc}
      footer={{ children: <PageFooter pageTitle={page.data.title} /> }}
    >
      <DocsTitle>{page.data.title}</DocsTitle>
      <DocsDescription className="mb-0">
        {page.data.description}
      </DocsDescription>
      <div className="flex flex-row items-center gap-2 border-b pb-6">
        <MarkdownCopyButton markdownUrl={markdownUrl} />
        <PageMenu
          markdownUrl={markdownUrl}
          githubUrl={`${REPOSITORY_URL}/blob/main/apps/docs/content/docs/${page.path}`}
        />
      </div>
      <DocsBody>
        <MDX components={{ ...defaultMdxComponents, File, Files, Folder }} />
      </DocsBody>
      {page.data.lastModified && (
        <PageLastUpdate date={page.data.lastModified} />
      )}
    </DocsPage>
  );
}
