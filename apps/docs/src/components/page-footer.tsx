import { REPOSITORY_URL } from '@/lib/repository';

export function PageFooter({ pageTitle }: { pageTitle: string }) {
  const issueTitle = encodeURIComponent(`Feedback for "${pageTitle}"`);

  return (
    <footer className="text-fd-muted-foreground flex flex-wrap justify-between gap-x-4 gap-y-2 text-sm">
      <p>MIT {new Date().getFullYear()} © Olivier Winkler.</p>
      <a
        href={`${REPOSITORY_URL}/issues/new?title=${issueTitle}`}
        target="_blank"
        rel="noreferrer noopener"
        className="hover:text-fd-accent-foreground underline underline-offset-4"
      >
        Question? Give us feedback
      </a>
    </footer>
  );
}
