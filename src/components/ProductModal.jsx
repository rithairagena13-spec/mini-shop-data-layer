
import { useEffect, useRef } from "react";
import { X, Star } from "lucide-react";
import useProduct from "../hooks/useProduct";
import ProductDetailsSkeleton from "./ProductDetailsSkeleton";
import ErrorMessage from "./ErrorMessage";

export default function ProductModal({ productId, onClose }) {
  const dialogRef = useRef(null);
  const { product, loading, error } = useProduct(productId);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (productId) {
      dialog?.showModal();
    } else if (dialog?.open) {
      dialog.close();
    }
  }, [productId]);

  function handleClose() {
    onClose();
  }

  return (
    <dialog
      ref={dialogRef}
      onClose={handleClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) {
          dialogRef.current.close();
        }
      }}
      className="m-auto w-[min(92%,700px)] rounded-3xl p-0 shadow-2xl backdrop:bg-black/50"
    >
      <div className="relative p-6 md:p-8">
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          className="absolute right-5 top-5 rounded-full bg-stone-100 p-2 text-stone-600 hover:bg-stone-200"
          aria-label="Close product details"
        >
          <X size={20} />
        </button>

        {loading && <ProductDetailsSkeleton />}

        {error && (
          <ErrorMessage
            message={error}
            onRetry={() => window.location.reload()}
          />
        )}

        {product && !loading && !error && (
          <div className="grid gap-8 md:grid-cols-2">
            <div className="flex min-h-64 items-center justify-center rounded-2xl bg-stone-100 p-6">
              <img
                src={product.thumbnail}
                alt={product.title}
                className="max-h-64 w-full object-contain"
              />
            </div>

            <div className="py-4">
              <p className="text-xs font-bold uppercase tracking-wider text-amber-700">
                {product.category}
              </p>

              <h2 className="mt-3 text-2xl font-bold text-stone-900">
                {product.title}
              </h2>

              <p className="mt-4 text-sm leading-7 text-stone-600">
                {product.description}
              </p>

              <div className="mt-5 flex items-center gap-2 text-sm text-stone-500">
                <Star size={17} className="fill-amber-400 text-amber-400" />
                {product.rating} / 5
              </div>

              <p className="mt-5 text-3xl font-bold text-stone-900">
                ${product.price}
              </p>
            </div>
          </div>
        )}
      </div>
    </dialog>
  );
}
