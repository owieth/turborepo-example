import { Skeleton } from '@repo/ui/components/skeleton';

const INTRODUCTION_LINES = 12;

export default function Loading() {
  return (
    <div role="status" className="min-h-dvh">
      <span className="sr-only">Loading...</span>
      <div className="mx-auto flex max-w-4xl items-center px-4 py-5 sm:px-6">
        <Skeleton className="mr-auto h-5 w-36" />
        <Skeleton className="size-10" />
      </div>
      <div className="mx-auto grid max-w-4xl gap-4 px-4 pt-8 pb-4 sm:px-6 md:gap-4.5 md:pt-18 md:pb-4.5">
        {Array.from({ length: INTRODUCTION_LINES }, (_, index) => (
          <Skeleton
            key={index}
            className="h-7 sm:nth-[n+8]:hidden md:h-10 lg:nth-[n+7]:hidden"
          />
        ))}
      </div>
      <div className="mx-auto mt-18 max-w-6xl px-4 sm:px-6 md:mt-28 xl:px-0">
        <Skeleton className="h-125 rounded-xl" />
      </div>
    </div>
  );
}
