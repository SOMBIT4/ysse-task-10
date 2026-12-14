import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import Icon from "./Icon";
import CourseCover from "./CourseCover";
import { StatusBadge, LevelIndicator, BookmarkButton } from "./CourseBadges";
import { categoryTheme } from "../data/courses";

// Reusable course card. Compare props are optional; the checkbox only renders when
// `onToggleCompare` is provided (on the course catalogue page).
function CourseCard({ course, isCompared = false, onToggleCompare, compareDisabled = false }) {
  const { pathname, search } = useLocation();
  const theme = categoryTheme(course.category);
  const detailsPath = `/courses/${course.id}`;
  // Remember the catalogue filters so "Back to Courses" can restore them.
  const linkState = pathname === "/courses" ? { catalogSearch: search } : undefined;

  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 320, damping: 24 }}
      className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border bg-white shadow-card transition-[box-shadow,border-color] duration-300 hover:shadow-card-hover ${
        isCompared ? "border-brand-500 ring-4 ring-brand-500/15" : "border-line hover:border-brand-200"
      }`}
    >
      <div className="relative">
        <Link to={detailsPath} state={linkState} tabIndex={-1} aria-hidden="true">
          <CourseCover
            course={course}
            className="aspect-[16/10]"
            imgClassName="transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </Link>

        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between gap-2 p-3">
          <StatusBadge status={course.enrollmentStatus} className="pointer-events-auto" />
          <BookmarkButton course={course} className="pointer-events-auto" />
        </div>

        {course.featured && (
          <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full bg-amber-400 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-amber-950 shadow-sm">
            <Icon name="sparkles" className="h-3.5 w-3.5" filled strokeWidth={1} />
            Featured
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.08em] text-brand-700">
            <Icon name={theme.icon} className="h-3.5 w-3.5" />
            {course.category}
          </span>
          <LevelIndicator level={course.level} />
        </div>

        <h3 className="text-lg font-bold leading-snug text-brand-900">
          <Link
            to={detailsPath}
            state={linkState}
            className="rounded transition-colors hover:text-brand-600 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-500/20"
          >
            {course.title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">{course.description}</p>

        <ul className="mt-4 flex flex-wrap gap-2 text-xs font-medium text-ink/80">
          <li className="inline-flex items-center gap-1.5 rounded-lg bg-surface px-2.5 py-1.5">
            <Icon name="clock" className="h-3.5 w-3.5 text-brand-600" />
            {course.duration}
          </li>
          <li className="inline-flex items-center gap-1.5 rounded-lg bg-surface px-2.5 py-1.5">
            <Icon name={course.mode === "Online" ? "monitor" : "mapPin"} className="h-3.5 w-3.5 text-brand-600" />
            {course.mode}
          </li>
          <li className="inline-flex items-center gap-1.5 rounded-lg bg-surface px-2.5 py-1.5">
            <Icon name="tag" className="h-3.5 w-3.5 text-brand-600" />
            {course.fee}
          </li>
        </ul>

        <div className="flex-1" aria-hidden="true" />
        <div className="mt-5 flex items-center justify-between gap-3 border-t border-line pt-4">
          <Link
            to={detailsPath}
            state={linkState}
            aria-label={`View details for ${course.title}`}
            className="group/btn inline-flex items-center gap-2 rounded-full bg-brand-600 px-4 py-2 text-sm font-semibold text-white shadow-card transition hover:bg-brand-700 hover:shadow-card-hover focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-500/30"
          >
            View Details
            <Icon name="arrowRight" className="h-4 w-4 transition-transform group-hover/btn:translate-x-0.5" />
          </Link>

          {onToggleCompare && (
            <label
              className={`inline-flex select-none items-center gap-2 rounded-full px-2 py-1.5 text-xs font-semibold transition ${
                compareDisabled && !isCompared
                  ? "cursor-not-allowed text-muted/50"
                  : "cursor-pointer text-muted hover:text-brand-700"
              }`}
              title={compareDisabled && !isCompared ? "You can compare up to 3 courses" : undefined}
            >
              <input
                type="checkbox"
                checked={isCompared}
                disabled={compareDisabled && !isCompared}
                onChange={() => onToggleCompare(course)}
                aria-label={`Compare ${course.title}`}
                className="h-4 w-4 cursor-pointer rounded border-line accent-brand-600 disabled:cursor-not-allowed"
              />
              Compare
            </label>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default CourseCard;
