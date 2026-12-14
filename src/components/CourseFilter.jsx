import { motion, AnimatePresence } from "framer-motion";
import Icon from "./Icon";
import SearchBar from "./SearchBar";
import { COURSE_LEVELS, ENROLLMENT_STATUSES, categoryTheme } from "../data/courses";

const selectClass =
  "h-12 w-full appearance-none rounded-xl border border-line bg-white pl-4 pr-10 text-sm font-medium text-ink shadow-sm transition hover:border-brand-300 focus:border-brand-500 focus:outline-none focus:ring-4 focus:ring-brand-500/15";

function SelectField({ id, label, value, onChange, children, className = "" }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-xs font-bold uppercase tracking-[0.1em] text-muted">
        {label}
      </label>
      <div className="relative">
        <select id={id} value={value} onChange={(e) => onChange(e.target.value)} className={selectClass}>
          {children}
        </select>
        <Icon
          name="chevronDown"
          className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
        />
      </div>
    </div>
  );
}

// Search box, category chips, difficulty segmented control, status/sort selects, saved toggle,
// active filter chips and Reset Filters. All values come from useCourseFilters (URL-driven).
function CourseFilter({
  filters,
  setFilter,
  clearFilter,
  resetFilters,
  categories,
  activeFilters,
  hasActiveFilters,
  sortOptions,
  resultCount,
  totalCount,
  savedCount,
}) {
  const categoryOptions = ["All", ...categories];
  const levelOptions = ["All", ...COURSE_LEVELS];

  return (
    <div className="mb-10 rounded-3xl border border-line bg-white p-4 shadow-card sm:p-6">
      {/* Row 1: search + difficulty */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end">
        <div className="flex-1">
          <p className="mb-1.5 text-xs font-bold uppercase tracking-[0.1em] text-muted" aria-hidden="true">
            Search
          </p>
          <SearchBar
            value={filters.q}
            onChange={(value) => setFilter("q", value)}
            label="Search courses by title or description"
            placeholder="Search by course title or description…"
          />
        </div>

        <div>
          <p id="level-filter-label" className="mb-1.5 text-xs font-bold uppercase tracking-[0.1em] text-muted">
            Difficulty level
          </p>
          <div
            role="group"
            aria-labelledby="level-filter-label"
            className="grid h-12 grid-cols-4 rounded-xl bg-surface p-1 ring-1 ring-inset ring-line"
          >
            {levelOptions.map((level) => {
              const active = filters.level === level;
              return (
                <button
                  key={level}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter("level", level)}
                  className={`relative rounded-lg px-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-500/20 sm:px-3.5 sm:text-sm ${
                    active ? "text-white" : "text-muted hover:text-brand-700"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="level-pill"
                      className="absolute inset-0 rounded-lg bg-brand-600 shadow-card"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    />
                  )}
                  <span className="relative">{level === "All" ? "All levels" : level}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Row 2: categories */}
      <div className="mt-5">
        <p id="category-filter-label" className="mb-2 text-xs font-bold uppercase tracking-[0.1em] text-muted">
          Category
        </p>
        <div
          role="group"
          aria-labelledby="category-filter-label"
          className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden"
        >
          {categoryOptions.map((category) => {
            const active = filters.category === category;
            const icon = category === "All" ? "layers" : categoryTheme(category).icon;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter("category", category)}
                className={`relative inline-flex shrink-0 items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-500/20 ${
                  active
                    ? "border-brand-600 text-white"
                    : "border-line bg-white text-muted hover:border-brand-300 hover:text-brand-700"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="category-pill"
                    className="absolute inset-0 rounded-full bg-brand-600 shadow-card"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  />
                )}
                <Icon name={icon} className="relative h-4 w-4" />
                <span className="relative">{category === "All" ? "All categories" : category}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Row 3: status, sort, saved */}
      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_auto] lg:items-end">
        <SelectField
          id="status-filter"
          label="Enrollment status"
          value={filters.status}
          onChange={(value) => setFilter("status", value)}
        >
          <option value="All">All statuses</option>
          {ENROLLMENT_STATUSES.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </SelectField>

        <SelectField id="sort-courses" label="Sort by" value={filters.sort} onChange={(value) => setFilter("sort", value)}>
          {sortOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </SelectField>

        <button
          type="button"
          aria-pressed={filters.saved}
          onClick={() => setFilter("saved", !filters.saved)}
          className={`inline-flex h-12 items-center justify-center gap-2 rounded-xl border px-5 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-rose-500/20 sm:col-span-2 lg:col-span-1 ${
            filters.saved
              ? "border-rose-300 bg-rose-50 text-rose-700"
              : "border-line bg-white text-ink hover:border-rose-200 hover:text-rose-700"
          }`}
        >
          <Icon name="heart" filled={filters.saved} className="h-4 w-4" />
          Saved only
          <span
            className={`rounded-full px-2 py-0.5 text-xs ${filters.saved ? "bg-rose-600 text-white" : "bg-surface text-muted"}`}
          >
            {savedCount}
          </span>
        </button>
      </div>

      {/* Footer: result count, active chips, reset */}
      <div className="mt-5 flex flex-col gap-3 border-t border-line pt-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <p className="mr-1 text-sm text-muted" aria-live="polite">
            Showing <span className="font-bold text-brand-700">{resultCount}</span> of{" "}
            <span className="font-semibold text-ink">{totalCount}</span> courses
          </p>
          <AnimatePresence initial={false}>
            {activeFilters.map((chip) => (
              <motion.button
                key={chip.key}
                type="button"
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                onClick={() => clearFilter(chip.key)}
                className="inline-flex items-center gap-1 rounded-full bg-brand-50 py-1 pl-3 pr-2 text-xs font-semibold text-brand-800 ring-1 ring-inset ring-brand-200 transition hover:bg-brand-100"
                aria-label={`Remove filter ${chip.label}`}
              >
                {chip.label}
                <Icon name="x" className="h-3.5 w-3.5" />
              </motion.button>
            ))}
          </AnimatePresence>
        </div>

        <button
          type="button"
          onClick={resetFilters}
          disabled={!hasActiveFilters && filters.sort === "featured"}
          className="inline-flex items-center justify-center gap-2 self-start rounded-full border-2 border-brand-600 px-4 py-2 text-sm font-semibold text-brand-700 transition hover:bg-brand-600 hover:text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-500/30 disabled:pointer-events-none disabled:opacity-40 sm:self-auto"
        >
          <Icon name="refresh" className="h-4 w-4" />
          Reset Filters
        </button>
      </div>
    </div>
  );
}

export default CourseFilter;
