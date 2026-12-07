# Week 9 Day 1 — Fetching Data in React

## Reflection: Limitations of Fetching with useEffect

Using `useEffect` to fetch data gives React components control over when API requests happen. However, this approach has several limitations.

### 1. Boilerplate Code

Fetching data requires additional state for loading, errors, and results. This can make components more complicated.

### 2. Race Conditions

When users change search terms quickly, requests may finish in a different order from when they started. Using `AbortController` helps cancel outdated requests.

### 3. No Automatic Caching

`useEffect` does not automatically cache API responses. Returning to previously viewed data may trigger another request.

### 4. Manual Error Handling

Developers must handle loading states, failed requests, and retry functionality themselves.

### 5. Repeated Requests

Components may fetch the same data multiple times, especially during development with React StrictMode.

## Improvements in This Project

- Created a reusable Axios service layer.
- Used custom hooks to organize data-fetching logic.
- Used `AbortController` to cancel unnecessary requests.
- Used `Promise.all` to fetch categories and products in parallel.
- Synchronized category and pagination state with URL parameters.
- Implemented product creation and optimistic deletion.

## Before and After Parallel Fetching

### Before Parallel Fetching

![Before parallel fetching](screenshots/before-parallel-loading.png)
Categories and products were fetched sequentially. The second request had to wait for the first request to complete.

### After Parallel Fetching

![After parallel fetching](screenshots/after-parallel-loading.png)

Categories and products are fetched simultaneously using `Promise.all()`, allowing both requests to run independently.

### Comparison

| Before | After |
|---|---|
| Sequential API requests | Parallel API requests |
| Second request waits for the first | Both requests start together |
| Additional waiting time | Improved loading efficiency |

## Conclusion

Fetching data with `useEffect` is useful for understanding React's data-fetching process. However, larger applications can benefit from libraries such as TanStack Query, which provide caching, automatic refetching, and more structured server-state management.

