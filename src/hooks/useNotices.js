import { useMemo } from "react";
import { useFetch } from "./useFetch";
import { getNotices } from "../services/api";

// Fetches notices from GET /notices and returns them newest first.
export function useNotices() {
  const { data, isLoading, error, retry } = useFetch(getNotices);

  // Derived from the fetched data, so it is calculated rather than stored in extra state.
  const notices = useMemo(() => [...data].sort((a, b) => b.date.localeCompare(a.date)), [data]);

  return { notices, isLoading, error, retry };
}
