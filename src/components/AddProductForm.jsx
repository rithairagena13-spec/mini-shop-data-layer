
import { useState } from "react";
import { Plus } from "lucide-react";

export default function AddProductForm({ onAdd, adding }) {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    onAdd({
      title: title.trim(),
      price: Number(price),
      category: category.trim(),
      description: description.trim(),
    });

    setTitle("");
    setPrice("");
    setCategory("");
    setDescription("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm"
    >
      <h2 className="mb-5 text-xl font-bold text-stone-900">
        Add a new product
      </h2>

      <div className="grid gap-4 md:grid-cols-2">
        <input
          required
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Product name"
          className="rounded-xl border border-stone-300 px-4 py-3 outline-none focus:border-amber-600"
        />

        <input
          required
          type="number"
          min="0.01"
          step="0.01"
          value={price}
          onChange={(event) => setPrice(event.target.value)}
          placeholder="Price"
          className="rounded-xl border border-stone-300 px-4 py-3 outline-none focus:border-amber-600"
        />

        <input
          required
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          placeholder="Category"
          className="rounded-xl border border-stone-300 px-4 py-3 outline-none focus:border-amber-600"
        />

        <input
          required
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          placeholder="Product description"
          className="rounded-xl border border-stone-300 px-4 py-3 outline-none focus:border-amber-600"
        />
      </div>

      <button
        type="submit"
        disabled={adding}
        className="mt-5 inline-flex items-center gap-2 rounded-xl bg-stone-900 px-5 py-3 font-semibold text-white transition hover:bg-stone-700 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <Plus size={18} />
        {adding ? "Adding product..." : "Add product"}
      </button>
    </form>
  );
}
