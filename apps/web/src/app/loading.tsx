import { Skeleton } from '@repo/ui/components/skeleton';

export default function Loading() {
  return (
    <div role="status" className="mx-auto w-[88%] max-w-6xl py-6">
      <span className="sr-only">Loading...</span>
      <Skeleton className="h-10 w-48" />
      <div className="mt-16 grid items-center gap-12 md:grid-cols-2">
        <div className="space-y-6">
          <Skeleton className="h-40" />
          <Skeleton className="h-20" />
          <Skeleton className="h-14 w-48 rounded-full" />
        </div>
        <Skeleton className="aspect-[6/7] rounded-t-full md:order-first" />
      </div>
    </div>
  );
}
