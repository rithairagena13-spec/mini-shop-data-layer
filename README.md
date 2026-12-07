# Week 9 Day 1 — Product Catalogue

## Overview

A React-based product catalogue built to practise fetching and managing API data using Axios, React hooks, and `useEffect`.

The application retrieves products from the DummyJSON API and provides search, category filtering, pagination, product details, and product management features.

## Features

- **Axios Service Layer:** Centralized API requests with request and response interceptors.
- **Custom Hooks:** Reusable data-fetching logic using `useProducts` and `useProduct`.
- **Parallel Data Fetching:** Loads categories and featured products using `Promise.all`.
- **Request Cancellation:** Uses `AbortController` to cancel outdated requests.
- **Search:** Search products by name.
- **Category Filtering:** Filter products by category.
- **URL Synchronization:** Keeps category and pagination state in URL parameters.
- **Pagination:** Navigate through product pages.
- **Product Details:** View individual product information in a dialog.
- **Add Products:** Create products using the DummyJSON API.
- **Optimistic Deletion:** Remove products immediately and restore them if deletion fails.
- **Loading and Error States:** Provides feedback during API requests.

## Technologies Used

- React
- JavaScript
- Vite
- Axios
- Tailwind CSS
- Lucide React
- DummyJSON API

## Installation and Setup

1. Clone the repository:

   ```bash
   git clone <your-repository-url>
   ```

2. Navigate into the project directory:

   ```bash
   cd week9-shop
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL provided by Vite in your browser.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run lint` | Runs ESLint |
| `npm run build` | Builds the application for production |
| `npm run preview` | Previews the production build |

## API

This project uses the [DummyJSON API](https://dummyjson.com/) for product data.

## Important Note

DummyJSON simulates product creation and deletion. These operations are not permanently saved on the server.

## Learning Outcomes

Through this project, I practised:

- Organizing API logic into a reusable service layer.
- Fetching data with `useEffect`.
- Managing loading, error, and data states.
- Creating reusable custom hooks.
- Handling asynchronous requests and cancellation.
- Fetching multiple resources in parallel.
- Synchronizing application state with URL parameters.
- Implementing API mutations and optimistic updates.

## Author

**Ritha IRAGENA**

Week 9 — Day 1: Fetching Data in React with useEffect.