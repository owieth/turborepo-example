import { Card, CardHeader } from '@ui/components/card';
import { Skeleton } from '@ui/components/skeleton';

const FEATURE_COUNT = 6;

export default function Loading() {
  return (
    <div role="status" className="min-h-dvh">
      <span className="sr-only">Loading...</span>
      <div className="flex flex-col items-center px-4 pt-24 pb-16 sm:pt-32">
        <Skeleton className="mb-4 h-5 w-40" />
        <Skeleton className="h-24 w-full max-w-md sm:h-30 lg:h-36" />
        <Skeleton className="mt-6 h-14 w-full max-w-lg" />
        <div className="mt-8 flex gap-4">
          <Skeleton className="h-10 w-28" />
          <Skeleton className="h-10 w-32" />
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-4 pb-24">
        <Skeleton className="mx-auto mb-8 h-8 w-32" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: FEATURE_COUNT }, (_, index) => (
            <Card key={index}>
              <CardHeader>
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-10 w-full" />
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
