
export default function ProductDetailsSkeleton() {
  return (
    <div
      className="grid grid-cols-1 gap-6 sm:grid-cols-2"
      role="status"
      aria-label="Loading product details"
    >
      <div className="flex min-h-72 items-center justify-center rounded-xl bg-stone-100 p-6">
        <div className="h-56 w-full animate-pulse rounded-xl bg-stone-200" />
      </div>

      <div className="space-y-5 py-2">
        <div className="h-4 w-24 animate-pulse rounded bg-stone-200" />

        <div className="h-7 w-3/4 animate-pulse rounded bg-stone-200" />

        <div className="h-6 w-28 animate-pulse rounded bg-stone-200" />

        <div className="space-y-2">
          <div className="h-4 w-full animate-pulse rounded bg-stone-200" />
          <div className="h-4 w-full animate-pulse rounded bg-stone-200" />
          <div className="h-4 w-2/3 animate-pulse rounded bg-stone-200" />
        </div>

        <div className="h-5 w-32 animate-pulse rounded bg-stone-200" />

        <div className="h-10 w-36 animate-pulse rounded-lg bg-stone-200" />
      </div>

      <span className="sr-only">Loading product details...</span>
    </div>
  );
}
