
import { PackageOpen, SearchX, CheckCircle2 } from "lucide-react";

const emptyStates = {
  firstUse: {
    icon: PackageOpen,
    title: "Your cart is empty",
    description: "You haven't added any products yet. Start exploring our catalogue.",
  },
  noResults: {
    icon: SearchX,
    title: "No products found",
    description: "Try another search term or select a different category.",
  },
  completed: {
    icon: CheckCircle2,
    title: "All orders delivered!",
    description: "Everything is complete. You have no pending orders.",
  },
};

export default function EmptyState({ type = "noResults" }) {
  const state = emptyStates[type] || emptyStates.noResults;
  const Icon = state.icon;

  return (
    <div
      className="rounded-2xl border border-stone-200 bg-white px-6 py-16 text-center"
      role="status"
      aria-live="polite"
    >
      <Icon
        size={42}
        className="mx-auto mb-4 text-amber-700"
        aria-hidden="true"
      />

      <h3 className="text-xl font-semibold text-stone-800">
        {state.title}
      </h3>

      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-stone-500">
        {state.description}
      </p>
    </div>
  );
}
