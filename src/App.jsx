
import { useEffect, useRef, useState } from "react";
import { ErrorBoundary } from "react-error-boundary";
import {
  createProduct,
  deleteProduct,
  fetchCategories,
  fetchProducts,
  fetchProductsByCategory,
  searchProducts,
} from "./api/products";

import useUrlState from "./hooks/useUrlState";
import useDelayedFlag from "./hooks/useDelayedFlag";

import ProductCard from "./components/ProductCard";
import ProductGridSkeleton from "./components/ProductGridSkeleton";
import ErrorMessage from "./components/ErrorMessage";
import ProductModal from "./components/ProductModal";
import AddProductForm from "./components/AddProductForm";
import CategoryFilter from "./components/CategoryFilter";
import SearchBar from "./components/SearchBar";
import Pagination from "./components/Pagination";
import Reviews from "./components/Reviews";

const LIMIT = 12;

export default function App() {
  const { category, page, updateUrlState } = useUrlState();

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [total, setTotal] = useState(0);
  const [selectedId, setSelectedId] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const categoriesLoaded = useRef(false);

  const showRefreshing = useDelayedFlag(loading, 200);
  const totalPages = Math.ceil(total / LIMIT);

  useEffect(() => {
    const controller = new AbortController();
    const query = search.trim();

    async function loadProducts() {
      try {
        setLoading(true);
        setError(null);

        const categoryRequest = categoriesLoaded.current
          ? Promise.resolve(null)
          : fetchCategories(controller.signal);

        let productRequest;

        if (query) {
          productRequest = searchProducts(
            query,
            LIMIT,
            0,
            controller.signal,
          );
        } else if (category === "all") {
          productRequest = fetchProducts(
            LIMIT,
            (page - 1) * LIMIT,
            controller.signal,
          );
        } else {
          productRequest = fetchProductsByCategory(
            category,
            LIMIT,
            (page - 1) * LIMIT,
            controller.signal,
          );
        }

        const [categoryData, productData] = await Promise.all([
          categoryRequest,
          productRequest,
        ]);

        if (categoryData) {
          setCategories(categoryData);
          categoriesLoaded.current = true;
        }

        setProducts(productData.products);
        setTotal(productData.total);
      } catch (err) {
        if (
          err.name !== "CanceledError" &&
          err.name !== "AbortError"
        ) {
          setError(err.message || "Failed to load products.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    const timeout = setTimeout(loadProducts, query ? 350 : 0);

    return () => {
      clearTimeout(timeout);
      controller.abort();
    };
  }, [search, category, page, refreshKey]);

  function handleCategoryChange(value) {
    setSearch("");
    updateUrlState({ category: value, page: 1 });
  }

  function handlePageChange(nextPage) {
    updateUrlState({ page: nextPage });
  }

  async function handleAddProduct(product) {
    try {
      const createdProduct = await createProduct(product);

      setProducts((currentProducts) => [
        createdProduct,
        ...currentProducts,
      ]);

      setTotal((currentTotal) => currentTotal + 1);
    } catch (err) {
      setError(err.message || "Failed to add product.");
    }
  }

  async function handleDeleteProduct(id) {
    const previousProducts = products;
    const previousTotal = total;

    setProducts((currentProducts) =>
      currentProducts.filter((product) => product.id !== id),
    );

    setTotal((currentTotal) => Math.max(0, currentTotal - 1));

    try {
      await deleteProduct(id);
    } catch (err) {
      setProducts(previousProducts);
      setTotal(previousTotal);
      setError(err.message || "Failed to delete product.");
    }
  }

  function handleRetry() {
    setRefreshKey((current) => current + 1);
  }

  return (
    <main className="min-h-screen bg-stone-100">
      <header className="bg-stone-900 px-6 py-8 text-white">
        <div className="mx-auto max-w-7xl">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-amber-400">
            Week 9 · React Data Fetching
          </p>

          <h1 className="text-3xl font-bold sm:text-4xl">
            Product Catalogue
          </h1>

          <p className="mt-2 text-stone-300">
            Explore products, search, filter, and manage your catalogue.
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-8">
        <section className="mb-8 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-xl font-bold text-stone-900">
            Add a Product
          </h2>

          <AddProductForm onAdd={handleAddProduct} />
        </section>

        <section className="mb-8">
          <div className="mb-5 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-2xl font-bold text-stone-900">
                Browse Products
              </h2>

              <p className="mt-1 text-sm text-stone-500">
                {total} products available
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <SearchBar value={search} onChange={setSearch} />

              <CategoryFilter
                categories={categories}
                value={category}
                onChange={handleCategoryChange}
              />
            </div>
          </div>

          {error && (
            <div className="mb-6">
              <ErrorMessage
                message={error}
                onRetry={handleRetry}
              />
            </div>
          )}

          {loading && products.length === 0 ? (
            <ProductGridSkeleton />
          ) : products.length === 0 && !error ? (
            <div className="rounded-2xl border border-stone-200 bg-white px-6 py-16 text-center">
              <h3 className="text-xl font-semibold text-stone-800">
                No products found
              </h3>

              <p className="mt-2 text-stone-500">
                Try another search term or select a different category.
              </p>
            </div>
          ) : products.length > 0 ? (
            <div
              className={`transition-opacity duration-300 ${
                loading ? "pointer-events-none opacity-50" : "opacity-100"
              }`}
              aria-busy={loading}
            >
              {showRefreshing && (
                <p className="mb-4 text-sm font-medium text-amber-700" role="status">
                  Refreshing products...
                </p>
              )}

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {products.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onSelect={() => setSelectedId(product.id)}
                    onDelete={() => handleDeleteProduct(product.id)}
                  />
                ))}
              </div>
            </div>
          ) : null}

          {!loading && !error && !search.trim() && totalPages > 1 && (
            <div className="mt-8">
              <Pagination
                page={page}
                totalPages={totalPages}
                onPageChange={handlePageChange}
              />
            </div>
          )}
        </section>

        <section className="mb-8">
          <ErrorBoundary
            fallbackRender={({ resetErrorBoundary }) => (
              <div
                className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center"
                role="alert"
              >
                <h2 className="text-lg font-semibold text-stone-800">
                  Reviews are temporarily unavailable
                </h2>

                <p className="mt-2 text-sm text-stone-600">
                  The Reviews section encountered an unexpected error.
                </p>

                <button
                  type="button"
                  onClick={resetErrorBoundary}
                  className="mt-5 rounded-xl bg-stone-900 px-5 py-3 text-sm font-semibold text-white hover:bg-stone-700"
                >
                  Try again
                </button>
              </div>
            )}
          >
            <Reviews />
          </ErrorBoundary>
        </section>
      </div>

      {selectedId !== null && (
        <ProductModal
          productId={selectedId}
          onClose={() => setSelectedId(null)}
        />
      )}
    </main>
  );
}
