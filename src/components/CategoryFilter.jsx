
import { Filter } from "lucide-react";

export default function CategoryFilter({
  categories,
  selectedCategory,
  onChange,
}) {
  return (
    <div className="flex items-center gap-3">
      <Filter size={19} className="text-stone-500" />

      <select
        value={selectedCategory}
        onChange={(event) => onChange(event.target.value)}
        className="min-w-48 rounded-xl border border-stone-300 bg-white px-4 py-3 text-sm font-medium text-stone-700 outline-none focus:border-amber-600"
      >
        <option value="all">All categories</option>

        {categories.map((category) => (
          <option key={category} value={category}>
            {category
              .replaceAll("-", " ")
              .replace(/\b\w/g, (letter) => letter.toUpperCase())}
          </option>
        ))}
      </select>
    </div>
  );
}
