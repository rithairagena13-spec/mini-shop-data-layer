
export default function ProductCardSkeleton() {
  return (
    <article
      className="overflow-hidden rounded-2xl border border-stone-200 bg-white"
      aria-hidden="true"
    >
      {/* Image placeholder */}
      <div className="flex h-56 items-center justify-center bg-stone-100 p-6">
        <div className="h-full w-full animate-pulse rounded-xl bg-stone-200" />
      </div>

      {/* Product information */}
      <div className="p-4">
        <div className="mb-2 h-3 w-24 animate-pulse rounded bg-stone-200" />

        <div className="mb-2 h-4 w-full animate-pulse rounded bg-stone-200" />
        <div className="mb-3 h-4 w-2/3 animate-pulse rounded bg-stone-200" />

        <div className="flex items-center justify-between">
          <div className="h-6 w-20 animate-pulse rounded bg-stone-200" />
          <div className="h-4 w-12 animate-pulse rounded bg-stone-200" />
        </div>

        <div className="mt-4 flex items-center gap-2 border-t border-stone-100 pt-3">
          <div className="h-4 w-4 animate-pulse rounded bg-stone-200" />
          <div className="h-4 w-24 animate-pulse rounded bg-stone-200" />
        </div>
      </div>
    </article>
  );
}
