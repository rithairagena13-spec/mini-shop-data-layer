
import { useEffect, useState } from "react";
import { fetchCategories, fetchProducts } from "./api/products";

export default function App() {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadData() {
      try {
        setLoading(true);
        setError(null);

        const [categoryData, productData] = await Promise.all([
          fetchCategories(controller.signal),
          fetchProducts(8, 0, controller.signal),
        ]);

        setCategories(categoryData);
        setProducts(productData.products);
      } catch (err) {
        if (err.name !== "CanceledError" && err.name !== "AbortError") {
          setError(err.message || "Failed to load shop data.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadData();

    return () => controller.abort();
  }, []);

  return (
    <main className="min-h-screen bg-stone-50 p-8">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-3xl font-bold text-stone-900">
          Parallel Loading Demonstration
        </h1>

        <p className="mt-2 text-stone-500">
          Categories and featured products load simultaneously.
        </p>

        {loading ? (
          <p className="mt-8 text-stone-600">Loading shop data...</p>
        ) : error ? (
          <p className="mt-8 text-red-600">{error}</p>
        ) : (
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <p className="text-sm text-stone-500">Categories loaded</p>
              <p className="mt-2 text-3xl font-bold">{categories.length}</p>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <p className="text-sm text-stone-500">Featured products loaded</p>
              <p className="mt-2 text-3xl font-bold">{products.length}</p>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
