
import { Search, X } from "lucide-react";

export default function SearchBar({ value, onChange }) {
  return (
    <div className="relative w-full max-w-md">
      <Search
        size={19}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400"
      />

      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search products..."
        className="w-full rounded-xl border border-stone-300 bg-white py-3 pl-11 pr-11 text-sm outline-none transition focus:border-amber-600"
      />

      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-800"
          aria-label="Clear search"
        >
          <X size={17} />
        </button>
      )}
    </div>
  );
}
