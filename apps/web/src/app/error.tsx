'use client';

import { useEffect } from 'react';
import { Button } from '@ui/components/button';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-4 px-4 text-center">
      <h1 className="text-2xl font-bold text-balance">Something went wrong</h1>
      <p className="text-muted-foreground text-pretty">
        An unexpected error occurred. Please try again.
      </p>
      {error.digest && (
        <p className="text-muted-foreground text-sm">
          Error ID: <code>{error.digest}</code>
        </p>
      )}
      <Button onClick={reset}>Try again</Button>
    </main>
  );
}
