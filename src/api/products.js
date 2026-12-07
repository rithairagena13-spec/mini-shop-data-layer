
import apiClient from "./client";

export async function fetchProducts(limit = 12, skip = 0, signal) {
  const response = await apiClient.get("/products", {
    params: { limit, skip },
    signal,
  });

  return response.data;
}

export async function fetchProduct(id, signal) {
  const response = await apiClient.get(`/products/${id}`, {
    signal,
  });

  return response.data;
}

export async function fetchCategories(signal) {
  const response = await apiClient.get("/products/category-list", {
    signal,
  });

  return response.data;
}

export async function fetchProductsByCategory(
  category,
  limit = 12,
  skip = 0,
  signal,
) {
  const response = await apiClient.get(
    `/products/category/${encodeURIComponent(category)}`,
    {
      params: { limit, skip },
      signal,
    },
  );

  return response.data;
}

export async function searchProducts(query, limit = 12, skip = 0, signal) {
  const response = await apiClient.get("/products/search", {
    params: { q: query, limit, skip },
    signal,
  });

  return response.data;
}

export async function createProduct(product) {
  const response = await apiClient.post("/products/add", product);

  return response.data;
}

export async function deleteProduct(id) {
  const response = await apiClient.delete(`/products/${id}`);

  return response.data;
}
