
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ErrorBoundary } from "react-error-boundary";
import { AlertTriangle } from "lucide-react";
import "./index.css";
import App from "./App.jsx";

function AppErrorFallback({ resetErrorBoundary }) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-stone-100 px-6">
      <section
        className="w-full max-w-md rounded-2xl border border-red-200 bg-white p-8 text-center shadow-sm"
        role="alert"
      >
        <AlertTriangle
          size={40}
          className="mx-auto mb-4 text-red-600"
        />

        <h1 className="text-2xl font-bold text-stone-900">
          Something unexpected happened
        </h1>

        <p className="mt-3 text-stone-600">
          The application encountered an unexpected error. Please try again.
        </p>

        <button
          type="button"
          onClick={resetErrorBoundary}
          className="mt-6 rounded-xl bg-stone-900 px-5 py-3 font-semibold text-white transition hover:bg-stone-700"
        >
          Try again
        </button>
      </section>
    </main>
  );
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ErrorBoundary FallbackComponent={AppErrorFallback}>
      <App />
    </ErrorBoundary>
  </StrictMode>,
);
