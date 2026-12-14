import { useCallback, useEffect, useState } from "react";

// Reusable data-fetching hook.
// `fetcher` is an API service function such as getNotices; it receives { signal }.
// Returns the data plus the UI state needed for loading / error / empty rendering.
export function useFetch(fetcher) {
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  // Bumping this number re-runs the effect below, i.e. fetches again (used by Retry).
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    // Cancel the request if the component unmounts or a new request starts.
    const controller = new AbortController();

    fetcher({ signal: controller.signal })
      .then((result) => {
        setData(Array.isArray(result) ? result : []);
        setError(null);
      })
      .catch((err) => {
        if (err.name === "AbortError") return;
        setError(err);
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoading(false);
      });

    return () => controller.abort();
  }, [fetcher, reloadKey]);

  const retry = useCallback(() => {
    setIsLoading(true);
    setError(null);
    setReloadKey((key) => key + 1);
  }, []);

  return { data, isLoading, error, retry };
}
