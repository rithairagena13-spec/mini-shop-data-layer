
import { useState } from "react";
import { MessageSquare } from "lucide-react";

export default function Reviews() {
  const [shouldCrash, setShouldCrash] = useState(false);

  if (shouldCrash) {
    throw new Error("boom");
  }

  return (
    <section className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
      <div className="mb-4 flex items-center gap-3">
        <MessageSquare className="text-amber-700" size={22} />
        <h2 className="text-xl font-bold text-stone-900">
          Customer Reviews
        </h2>
      </div>

      <p className="mb-5 text-sm text-stone-500">
        Read what customers think about our products.
      </p>

      <label className="flex items-center gap-3 text-sm font-medium text-stone-700">
        <input
          type="checkbox"
          checked={shouldCrash}
          onChange={(event) => setShouldCrash(event.target.checked)}
          className="h-4 w-4 accent-amber-700"
        />
        Simulate a Reviews error
      </label>
    </section>
  );
}
