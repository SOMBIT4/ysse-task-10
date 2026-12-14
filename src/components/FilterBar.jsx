// Search box + category chips shared by the Notices, Events and Programs pages.
// The search box is optional (omit onSearchChange); `children` adds extra controls (sort, status...).
function FilterBar({
  categories,
  activeCategory,
  onCategoryChange,
  search,
  onSearchChange,
  searchPlaceholder = "Search...",
  searchLabel = "Search",
  categoryLabel = "Filter by category",
  resultCount,
  children,
}) {
  return (
    <div className="mb-10 space-y-5">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        {onSearchChange && (
          <label className="relative block w-full sm:max-w-sm">
            <span className="sr-only">{searchLabel}</span>
            <span
              className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-muted"
              aria-hidden="true"
            >
              <svg
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="h-4 w-4"
              >
                <circle cx="9" cy="9" r="6" />
                <path d="m14 14 4 4" strokeLinecap="round" />
              </svg>
            </span>
            <input
              type="search"
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={searchPlaceholder}
              className="w-full rounded-full border border-line bg-white py-2.5 pl-11 pr-4 text-sm text-ink shadow-card transition placeholder:text-muted/70 hover:border-brand-300 focus:border-brand-500 focus:outline-none focus:ring-4 focus:ring-brand-500/15"
            />
          </label>
        )}

        <div className="flex flex-wrap items-center gap-3 lg:ml-auto">
          {children}
          <p className="text-sm text-muted" aria-live="polite">
            Showing <span className="font-semibold text-brand-700">{resultCount}</span>{" "}
            {resultCount === 1 ? "result" : "results"}
          </p>
        </div>
      </div>

      <div
        role="group"
        aria-label={categoryLabel}
        className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
      >
        {categories.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => onCategoryChange(category)}
              aria-pressed={isActive}
              className={`shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-500/20 ${
                isActive
                  ? "border-brand-600 bg-brand-600 text-white shadow-card"
                  : "border-line bg-white text-muted hover:border-brand-300 hover:text-brand-700"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default FilterBar;
