import { Skeleton } from '@repo/ui/components/skeleton';

export function SkeletonExample() {
  return (
    <div className="grid w-full max-w-sm gap-3">
      <Skeleton className="h-4 motion-reduce:animate-none" />
      <Skeleton className="h-4 w-2/3 motion-reduce:animate-none" />
    </div>
  );
}
