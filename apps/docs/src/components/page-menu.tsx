'use client';

import { buttonVariants } from 'fumadocs-ui/components/ui/button';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from 'fumadocs-ui/components/ui/popover';

interface PageMenuProps {
  githubUrl: string;
  markdownUrl: string;
}

function PageMenuLinks({ githubUrl, markdownUrl }: PageMenuProps) {
  const pageUrl = window.location.origin + window.location.pathname;
  const prompt = encodeURIComponent(
    `Read ${pageUrl}, I want to ask questions about it.`,
  );
  const links = [
    { title: 'GitHub', href: githubUrl },
    { title: 'Markdown', href: markdownUrl },
    {
      title: 'ChatGPT',
      href: `https://chatgpt.com/?hints=search&prompt=${prompt}`,
    },
    { title: 'Claude', href: `https://claude.ai/new?q=${prompt}` },
    { title: 'Cursor', href: `https://cursor.com/link/prompt?text=${prompt}` },
  ];

  return links.map(({ title, href }) => (
    <a
      key={title}
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      className="hover:bg-fd-accent hover:text-fd-accent-foreground rounded-lg p-2"
    >
      {title}
    </a>
  ));
}

// Replaces ViewOptionsPopover of Fumadocs, whose popup has no accessible name.
export function PageMenu(props: PageMenuProps) {
  return (
    <Popover>
      <PopoverTrigger
        className={buttonVariants({ variant: 'secondary', size: 'sm' })}
      >
        Open in…
      </PopoverTrigger>
      <PopoverContent aria-label="Open this page in" className="flex flex-col">
        <PageMenuLinks {...props} />
      </PopoverContent>
    </Popover>
  );
}
