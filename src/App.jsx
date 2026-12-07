
import { useEffect, useState } from "react";
import {
  fetchCategories,
  fetchProducts,
  fetchProductsByCategory,
  searchProducts,
  createProduct,
  deleteProduct,
} from "./api/products";
import useUrlState from "./hooks/useUrlState";
import ProductCard from "./components/ProductCard";
import LoadingSkeleton from "./components/LoadingSkeleton";
import ErrorMessage from "./components/ErrorMessage";
import ProductModal from "./components/ProductModal";
import AddProductForm from "./components/AddProductForm";
import CategoryFilter from "./components/CategoryFilter";
import SearchBar from "./components/SearchBar";
import Pagination from "./components/Pagination";

const LIMIT = 12;

export default function App() {
  const { category, page, updateUrlState } = useUrlState();

  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState(null);
  const [adding, setAdding] = useState(false);
  const [mutationError, setMutationError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadShop() {
      try {
        setLoading(true);
        setError(null);

        const [categoryData, productData] = await Promise.all([
          fetchCategories(controller.signal),
          fetchProducts(LIMIT, 0, controller.signal),
        ]);

        setCategories(categoryData);
        setProducts(productData.products);
        setTotal(productData.total);
      } catch (err) {
        if (err.name !== "CanceledError" && err.name !== "AbortError") {
          setError(err.message || "Failed to load the shop.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadShop();

    return () => controller.abort();
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    async function loadFilteredProducts() {
      try {
        setLoading(true);
        setError(null);

        const data =
          category === "all"
            ? await fetchProducts(LIMIT, (page - 1) * LIMIT, controller.signal)
            : await fetchProductsByCategory(
                category,
                LIMIT,
                (page - 1) * LIMIT,
                controller.signal,
              );

        setProducts(data.products);
        setTotal(data.total);
      } catch (err) {
        if (err.name !== "CanceledError" && err.name !== "AbortError") {
          setError(err.message || "Failed to load products.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    if (category !== "all" || page !== 1) {
      loadFilteredProducts();
    }

    return () => controller.abort();
  }, [category, page]);

  
  useEffect(() => {
    const controller = new AbortController();
    const query = search.trim();

    if (!query) {
      async function restoreProducts() {
        try {
          setLoading(true);
          setError(null);

          const data =
            category === "all"
              ? await fetchProducts(
                  LIMIT,
                  (page - 1) * LIMIT,
                  controller.signal,
                )
              : await fetchProductsByCategory(
                  category,
                  LIMIT,
                  (page - 1) * LIMIT,
                  controller.signal,
                );

          setProducts(data.products);
          setTotal(data.total);
        } catch (err) {
          if (err.name !== "CanceledError" && err.name !== "AbortError") {
            setError(err.message || "Failed to restore products.");
          }
        } finally {
          if (!controller.signal.aborted) {
            setLoading(false);
          }
        }
      }

      restoreProducts();

      return () => controller.abort();
    }

    const timeout = setTimeout(async () => {
      try {
        setLoading(true);
        setError(null);

        const data = await searchProducts(
          query,
          LIMIT,
          0,
          controller.signal,
        );

        setProducts(data.products);
        setTotal(data.total);
      } catch (err) {
        if (err.name !== "CanceledError" && err.name !== "AbortError") {
          setError(err.message || "Search failed.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }, 350);

    return () => {
      clearTimeout(timeout);
      controller.abort();
    };
  }, [search, category, page]);

     
  async function handleAddProduct(product) {
    try {
      setAdding(true);
      setMutationError("");

      const createdProduct = await createProduct(product);

      setProducts((current) => [createdProduct, ...current]);
      setTotal((current) => current + 1);
    } catch (err) {
      setMutationError(err.message || "Could not add product.");
    } finally {
      setAdding(false);
    }
  }

  async function handleDeleteProduct(id) {
    const previousProducts = products;

    setProducts((current) => current.filter((item) => item.id !== id));
    setTotal((current) => Math.max(0, current - 1));
    setMutationError("");

    try {
      await deleteProduct(id);
    } catch (err) {
      setProducts(previousProducts);
      setTotal((current) => current + 1);
      setMutationError(err.message || "Delete failed. Product restored.");
    }
  }

  function handleCategoryChange(value) {
    updateUrlState({ category: value, page: 1 });
    setSearch("");
  }

  function handlePageChange(value) {
    updateUrlState({ page: value });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const totalPages = Math.max(1, Math.ceil(total / LIMIT));

  return (
    <main className="min-h-screen bg-stone-50">
      <header className="bg-stone-900 px-6 py-8 text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-amber-400">
              The everyday collection
            </p>
            <h1 className="mt-2 text-3xl font-bold">NOVA SHOP</h1>
            <p className="mt-2 text-sm text-stone-300">
              Discover products worth bringing home.
            </p>
          </div>

          <span className="rounded-full border border-stone-600 px-4 py-2 text-sm">
            {total} products
          </span>
        </div>
      </header>

      <div className="mx-auto max-w-7xl space-y-10 px-6 py-10">
        <AddProductForm onAdd={handleAddProduct} adding={adding} />

        {mutationError && (
          <p className="rounded-xl bg-red-50 p-4 text-sm text-red-700">
            {mutationError}
          </p>
        )}

        <section>
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-2xl font-bold text-stone-900">
                Explore products
              </h2>
              <p className="mt-1 text-sm text-stone-500">
                Browse our collection and find something you love.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <SearchBar value={search} onChange={setSearch} />

              <CategoryFilter
                categories={categories}
                selectedCategory={category}
                onChange={handleCategoryChange}
              />
            </div>
          </div>

          {loading ? (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {Array.from({ length: 8 }).map((_, index) => (
                <LoadingSkeleton key={index} />
              ))}
            </div>
          ) : error ? (
            <div className="mt-8">
              <ErrorMessage
                message={error}
                onRetry={() => window.location.reload()}
              />
            </div>
          ) : products.length === 0 ? (
            <p className="mt-10 text-center text-stone-500">
              No products found.
            </p>
          ) : (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onSelect={setSelectedId}
                  onDelete={handleDeleteProduct}
                />
              ))}
            </div>
          )}

          {!loading && !error && !search.trim() && (
            <div className="mt-10">
              <Pagination
                page={page}
                totalPages={totalPages}
                onChange={handlePageChange}
              />
            </div>
          )}
        </section>
      </div>

      <ProductModal
        productId={selectedId}
        onClose={() => setSelectedId(null)}
      />
    </main>
  );
}
