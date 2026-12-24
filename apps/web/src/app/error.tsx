'use client';

import { useEffect } from 'react';
import { Button } from '@repo/ui/components/button';

export default function Error({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-4 px-4 text-center">
      <h1 className="text-2xl font-normal text-balance">
        Something went wrong
      </h1>
      <p className="text-muted-foreground text-pretty">
        An unexpected error occurred. Please try again.
      </p>
      {error.digest && (
        <p className="text-muted-foreground text-sm">
          Error ID: <code>{error.digest}</code>
        </p>
      )}
      <Button onClick={retry}>Try again</Button>
    </main>
  );
}
