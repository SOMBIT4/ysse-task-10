import { useCallback, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { LEVEL_RANK, SORT_OPTIONS, durationInWeeks } from "../data/courses";

const DEFAULTS = { q: "", category: "All", level: "All", status: "All", sort: "featured", saved: "" };

const sorters = {
  featured: (a, b) => Number(b.featured) - Number(a.featured) || Number(a.id) - Number(b.id),
  title: (a, b) => a.title.localeCompare(b.title),
  "duration-asc": (a, b) => durationInWeeks(a.duration) - durationInWeeks(b.duration),
  "duration-desc": (a, b) => durationInWeeks(b.duration) - durationInWeeks(a.duration),
  "level-asc": (a, b) => (LEVEL_RANK[a.level] ?? 0) - (LEVEL_RANK[b.level] ?? 0),
  "level-desc": (a, b) => (LEVEL_RANK[b.level] ?? 0) - (LEVEL_RANK[a.level] ?? 0),
  start: (a, b) => (a.startDate ?? "").localeCompare(b.startDate ?? ""),
};

// Search + category + level + status + saved filters and sorting for the course catalogue.
// The filter values live in the URL query string (?q=web&level=Beginner), so they survive a
// page reload, can be shared as a link, and are restored when returning from a course page.
export function useCourseFilters(courses, savedIds = []) {
  const [searchParams, setSearchParams] = useSearchParams();

  const filters = useMemo(() => {
    const read = (key) => searchParams.get(key) ?? DEFAULTS[key];
    const sort = read("sort");
    return {
      q: read("q"),
      category: read("category"),
      level: read("level"),
      status: read("status"),
      sort: sorters[sort] ? sort : DEFAULTS.sort,
      saved: read("saved") === "1",
    };
  }, [searchParams]);

  const setFilter = useCallback(
    (key, value) => {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          const normalised = typeof value === "boolean" ? (value ? "1" : "") : value;
          if (!normalised || normalised === DEFAULTS[key]) next.delete(key);
          else next.set(key, normalised);
          return next;
        },
        // Typing in the search box should not create a history entry per keystroke.
        { replace: true, preventScrollReset: true },
      );
    },
    [setSearchParams],
  );

  const resetFilters = useCallback(
    () => setSearchParams({}, { replace: true, preventScrollReset: true }),
    [setSearchParams],
  );

  const categories = useMemo(
    () => [...new Set(courses.map((course) => course.category))].sort(),
    [courses],
  );

  const filteredCourses = useMemo(() => {
    const query = filters.q.trim().toLowerCase();
    const result = courses.filter((course) => {
      const matchesSearch =
        !query ||
        course.title.toLowerCase().includes(query) ||
        course.description.toLowerCase().includes(query);
      const matchesCategory = filters.category === "All" || course.category === filters.category;
      const matchesLevel = filters.level === "All" || course.level === filters.level;
      const matchesStatus = filters.status === "All" || course.enrollmentStatus === filters.status;
      const matchesSaved = !filters.saved || savedIds.includes(String(course.id));
      return matchesSearch && matchesCategory && matchesLevel && matchesStatus && matchesSaved;
    });
    return result.sort(sorters[filters.sort]);
  }, [courses, filters, savedIds]);

  // Chips describing each active filter, with the key to clear it.
  const activeFilters = useMemo(() => {
    const chips = [];
    if (filters.q.trim()) chips.push({ key: "q", label: `“${filters.q.trim()}”` });
    if (filters.category !== "All") chips.push({ key: "category", label: filters.category });
    if (filters.level !== "All") chips.push({ key: "level", label: filters.level });
    if (filters.status !== "All") chips.push({ key: "status", label: filters.status });
    if (filters.saved) chips.push({ key: "saved", label: "Saved only" });
    return chips;
  }, [filters]);

  const clearFilter = useCallback(
    (key) => setFilter(key, key === "saved" ? false : DEFAULTS[key]),
    [setFilter],
  );

  return {
    filters,
    setFilter,
    clearFilter,
    resetFilters,
    categories,
    filteredCourses,
    activeFilters,
    hasActiveFilters: activeFilters.length > 0,
    sortOptions: SORT_OPTIONS,
  };
}
