import Link from 'next/link';
import { Button } from '@repo/ui/components/button';

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-4 px-4 text-center">
      <h1 className="text-4xl font-normal text-balance">404</h1>
      <p className="text-muted-foreground text-pretty">
        This page could not be found.
      </p>
      <Button asChild>
        <Link href="/">Go home</Link>
      </Button>
    </main>
  );
}
