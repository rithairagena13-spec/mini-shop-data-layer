
import { AlertCircle, RefreshCw } from "lucide-react";

export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center">
      <AlertCircle className="mx-auto mb-3 text-red-600" size={32} />

      <h3 className="text-lg font-semibold text-stone-800">
        Something went wrong
      </h3>

      <p className="mt-2 text-sm text-stone-600">
        {message || "We couldn't load the products. Please try again."}
      </p>

      <button
        type="button"
        onClick={onRetry}
        className="mt-5 inline-flex items-center gap-2 rounded-xl bg-stone-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-stone-700"
      >
        <RefreshCw size={16} />
        Try again
      </button>
    </div>
  );
}
