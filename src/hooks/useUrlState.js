
import { useCallback, useEffect, useState } from "react";

function readUrlState() {
  const params = new URLSearchParams(window.location.search);

  const requestedPage = Number(params.get("page"));

  return {
    category: params.get("category") || "all",
    page:
      Number.isInteger(requestedPage) && requestedPage > 0
        ? requestedPage
        : 1,
  };
}

export default function useUrlState() {
  const [urlState, setUrlState] = useState(readUrlState);

  useEffect(() => {
    function handlePopState() {
      setUrlState(readUrlState());
    }

    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  const updateUrlState = useCallback((updates) => {
    const params = new URLSearchParams(window.location.search);

    Object.entries(updates).forEach(([key, value]) => {
      if (
        (key === "category" && value === "all") ||
        (key === "page" && value === 1)
      ) {
        params.delete(key);
      } else {
        params.set(key, String(value));
      }
    });

    const query = params.toString();
    const newUrl = query
      ? `${window.location.pathname}?${query}`
      : window.location.pathname;

    window.history.pushState({}, "", newUrl);
    setUrlState(readUrlState());
  }, []);

  return { ...urlState, updateUrlState };
}
