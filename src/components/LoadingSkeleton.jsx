
export default function LoadingSkeleton() {
  return (
    <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white">
      <div className="h-56 animate-pulse bg-stone-200" />

      <div className="space-y-4 p-4">
        <div className="h-3 w-1/3 animate-pulse rounded bg-stone-200" />
        <div className="h-5 w-4/5 animate-pulse rounded bg-stone-200" />
        <div className="h-5 w-1/2 animate-pulse rounded bg-stone-200" />

        <div className="flex justify-between pt-2">
          <div className="h-6 w-20 animate-pulse rounded bg-stone-200" />
          <div className="h-5 w-12 animate-pulse rounded bg-stone-200" />
        </div>
      </div>
    </div>
  );
}
