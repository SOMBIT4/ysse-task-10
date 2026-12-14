import { useMemo, useState } from "react";

// Shared search + category filtering used by the Notices and Programs pages.
// Matches the search text against each item's title and description.
export function useSearchFilter(items) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  const categories = useMemo(() => ["All", ...new Set(items.map((item) => item.category))], [items]);

  const filteredItems = useMemo(() => {
    const query = search.trim().toLowerCase();
    return items.filter((item) => {
      const matchesCategory = activeCategory === "All" || item.category === activeCategory;
      const matchesSearch =
        !query ||
        item.title.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [items, activeCategory, search]);

  const resetFilters = () => {
    setActiveCategory("All");
    setSearch("");
  };

  return { categories, activeCategory, setActiveCategory, search, setSearch, filteredItems, resetFilters };
}
