
import { AlertCircle, RefreshCw } from "lucide-react";

export default function ErrorMessage({ message, onRetry }) {
  return (
    <section
      className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center"
      role="alert"
      aria-live="assertive"
    >
      <AlertCircle
        className="mx-auto mb-3 text-red-600"
        size={32}
        aria-hidden="true"
      />

      <h3 className="text-lg font-semibold text-stone-800">
        Unable to load content
      </h3>

      <p className="mt-2 text-sm leading-6 text-stone-600">
        {message || "Something went wrong. Please check your connection and try again."}
      </p>

      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-stone-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-stone-700 focus:outline-none focus:ring-2 focus:ring-stone-500 focus:ring-offset-2"
        >
          <RefreshCw size={16} aria-hidden="true" />
          Try again
        </button>
      )}
    </section>
  );
}
