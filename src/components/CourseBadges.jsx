import { motion } from "framer-motion";
import Icon from "./Icon";
import { ENROLLMENT_STATUS, LEVEL_RANK } from "../data/courses";
import { useBookmarks } from "../hooks/useBookmarks";

const statusStyles = {
  brand: "bg-white/95 text-brand-800 ring-brand-200",
  amber: "bg-white/95 text-amber-800 ring-amber-200",
  sky: "bg-white/95 text-sky-800 ring-sky-200",
  rose: "bg-white/95 text-rose-800 ring-rose-200",
};

// Enrollment status pill with a coloured (pulsing when open) availability dot.
export function StatusBadge({ status, className = "" }) {
  const config = ENROLLMENT_STATUS[status] ?? ENROLLMENT_STATUS.Closed;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold shadow-sm ring-1 ring-inset backdrop-blur ${statusStyles[config.variant]} ${className}`}
    >
      <span className="relative flex h-2 w-2" aria-hidden="true">
        {config.pulse && (
          <span className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-60 ${config.dot}`} />
        )}
        <span className={`relative inline-flex h-2 w-2 rounded-full ${config.dot}`} />
      </span>
      {status}
    </span>
  );
}

// Difficulty shown as three signal bars plus the level name.
export function LevelIndicator({ level, className = "", light = false }) {
  const rank = LEVEL_RANK[level] ?? 1;
  return (
    <span
      className={`inline-flex items-center gap-1.5 text-xs font-semibold ${light ? "text-white" : "text-muted"} ${className}`}
    >
      <span className="flex items-end gap-0.5" aria-hidden="true">
        {[1, 2, 3].map((bar) => (
          <span
            key={bar}
            className={`w-1 rounded-sm ${bar === 1 ? "h-1.5" : bar === 2 ? "h-2.5" : "h-3.5"} ${
              bar <= rank ? (light ? "bg-white" : "bg-brand-600") : light ? "bg-white/35" : "bg-brand-200"
            }`}
          />
        ))}
      </span>
      {level}
    </span>
  );
}

// Heart-style save toggle backed by localStorage (see hooks/useBookmarks.js).
export function BookmarkButton({ course, variant = "overlay", className = "" }) {
  const { isSaved, toggleSaved } = useBookmarks();
  const saved = isSaved(course.id);

  const styles =
    variant === "overlay"
      ? `h-9 w-9 justify-center rounded-full bg-white/95 shadow-sm ring-1 ring-black/5 backdrop-blur ${
          saved ? "text-rose-600" : "text-muted hover:text-rose-600"
        }`
      : `gap-2 rounded-full border-2 px-5 py-3 text-sm font-semibold ${
          saved
            ? "border-rose-200 bg-rose-50 text-rose-700"
            : "border-line bg-white text-ink hover:border-rose-200 hover:text-rose-700"
        }`;

  return (
    <motion.button
      type="button"
      onClick={() => toggleSaved(course.id)}
      whileTap={{ scale: 0.85 }}
      aria-pressed={saved}
      aria-label={variant === "overlay" ? `${saved ? "Remove" : "Save"} ${course.title}` : undefined}
      title={saved ? "Remove from saved courses" : "Save course"}
      className={`relative inline-flex items-center transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-rose-500/20 ${styles} ${className}`}
    >
      <motion.span
        key={saved ? "saved" : "unsaved"}
        initial={{ scale: 0.4, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 500, damping: 18 }}
        className="flex"
      >
        <Icon name="heart" filled={saved} className="h-[18px] w-[18px]" />
      </motion.span>
      {variant !== "overlay" && (saved ? "Saved" : "Save course")}
    </motion.button>
  );
}
