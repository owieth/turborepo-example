import Link from 'next/link';
import { Button } from '@ui/components/button';

export default function NotFound() {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center gap-4 px-4 text-center">
      <h2 className="text-4xl font-bold text-balance">404</h2>
      <p className="text-muted-foreground text-pretty">
        This page could not be found.
      </p>
      <Button asChild>
        <Link href="/">Go home</Link>
      </Button>
    </div>
  );
}
