
import { ShoppingBag, Star, Trash2 } from "lucide-react";

export default function ProductCard({ product, onSelect, onDelete }) {
  return (
    <article
      onClick={() => onSelect(product.id)}
      className="group cursor-pointer overflow-hidden rounded-2xl border border-stone-200 bg-white transition hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="relative flex h-56 items-center justify-center bg-stone-100 p-6">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="h-full w-full object-contain transition duration-300 group-hover:scale-105"
        />

        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            onDelete(product.id);
          }}
          className="absolute right-3 top-3 rounded-full bg-white p-2 text-stone-500 shadow-sm transition hover:bg-red-50 hover:text-red-600"
          aria-label={`Delete ${product.title}`}
        >
          <Trash2 size={17} />
        </button>
      </div>

      <div className="p-4">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-amber-700">
          {product.category}
        </p>

        <h3 className="mb-3 min-h-12 font-semibold text-stone-800">
          {product.title}
        </h3>

        <div className="flex items-center justify-between">
          <span className="text-lg font-bold text-stone-900">
            ${product.price}
          </span>

          <span className="flex items-center gap-1 text-sm text-stone-500">
            <Star size={15} className="fill-amber-400 text-amber-400" />
            {product.rating}
          </span>
        </div>

        <div className="mt-4 flex items-center gap-2 border-t border-stone-100 pt-3 text-sm font-medium text-stone-600">
          <ShoppingBag size={16} />
          View product
        </div>
      </div>
    </article>
  );
}
