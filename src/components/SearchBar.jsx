import { AnimatePresence, motion } from "framer-motion";
import Icon from "./Icon";

// Controlled search input with a search icon and an animated clear button.
function SearchBar({ value, onChange, placeholder = "Search...", label = "Search", className = "" }) {
  return (
    <div className={`relative ${className}`}>
      <label htmlFor="course-search" className="sr-only">
        {label}
      </label>
      <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-muted">
        <Icon name="search" className="h-[18px] w-[18px]" />
      </span>
      <input
        id="course-search"
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoComplete="off"
        className="h-12 w-full rounded-xl border border-line bg-white pl-11 pr-11 text-sm text-ink shadow-sm transition placeholder:text-muted/70 hover:border-brand-300 focus:border-brand-500 focus:outline-none focus:ring-4 focus:ring-brand-500/15 [&::-webkit-search-cancel-button]:hidden"
      />
      <AnimatePresence>
        {value && (
          <motion.button
            type="button"
            onClick={() => onChange("")}
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            className="absolute right-3 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-muted transition hover:bg-brand-50 hover:text-brand-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-500/20"
            aria-label="Clear search"
          >
            <Icon name="x" className="h-4 w-4" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

export default SearchBar;
