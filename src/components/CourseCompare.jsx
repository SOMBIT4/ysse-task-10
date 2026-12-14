import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import Icon from "./Icon";
import Modal from "./Modal";
import CourseCover from "./CourseCover";
import { StatusBadge, LevelIndicator } from "./CourseBadges";
import { canEnroll } from "../data/courses";
import { formatDate } from "../utils/formatDate";

// Floating bar that appears once at least one course is ticked for comparison.
export function CompareBar({ courses, max = 3, onRemove, onClear, onCompare }) {
  return (
    <AnimatePresence>
      {courses.length > 0 && (
        <motion.div
          initial={{ y: 120, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 120, opacity: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="fixed inset-x-3 bottom-[4.75rem] z-40 mx-auto max-w-4xl sm:inset-x-20 sm:bottom-6"
          role="region"
          aria-label="Course comparison"
        >
          <div className="flex flex-col gap-3 rounded-2xl border border-brand-800 bg-brand-950/95 p-3 text-white shadow-2xl backdrop-blur sm:flex-row sm:items-center sm:p-4">
            <div className="flex min-w-0 flex-1 items-center gap-2">
              <span className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 sm:flex">
                <Icon name="compare" className="h-5 w-5" />
              </span>
              <ul className="flex min-w-0 flex-1 gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                <AnimatePresence initial={false}>
                  {courses.map((course) => (
                    <motion.li
                      key={course.id}
                      layout
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      className="flex shrink-0 items-center gap-2 rounded-xl bg-white/10 py-1 pl-1 pr-2"
                    >
                      <CourseCover course={course} className="h-8 w-8 rounded-lg" iconSize="sm" />
                      <span className="max-w-[7.5rem] truncate text-xs font-semibold">{course.title}</span>
                      <button
                        type="button"
                        onClick={() => onRemove(course)}
                        className="rounded-full p-0.5 text-white/70 transition hover:bg-white/15 hover:text-white"
                        aria-label={`Remove ${course.title} from comparison`}
                      >
                        <Icon name="x" className="h-3.5 w-3.5" />
                      </button>
                    </motion.li>
                  ))}
                </AnimatePresence>
                {Array.from({ length: max - courses.length }, (_, i) => (
                  <li
                    key={`slot-${i}`}
                    className="hidden h-10 w-24 shrink-0 items-center justify-center rounded-xl border border-dashed border-white/25 text-[11px] text-white/50 xl:flex"
                  >
                    Add course
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={onClear}
                className="rounded-full px-3 py-2 text-sm font-semibold text-white/80 transition hover:bg-white/10 hover:text-white"
              >
                Clear
              </button>
              <button
                type="button"
                onClick={onCompare}
                disabled={courses.length < 2}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-brand-400 px-5 py-2 text-sm font-bold text-brand-950 transition hover:bg-brand-300 disabled:cursor-not-allowed disabled:opacity-50 sm:flex-none"
              >
                Compare {courses.length}/{max}
              </button>
            </div>
          </div>
          {courses.length < 2 && (
            <p className="mt-2 text-center text-xs font-medium text-brand-900 drop-shadow-sm">
              Select at least 2 courses to compare.
            </p>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

const rows = [
  { label: "Category", render: (c) => c.category },
  { label: "Difficulty", render: (c) => <LevelIndicator level={c.level} /> },
  { label: "Duration", render: (c) => c.duration },
  { label: "Weekly commitment", render: (c) => `${c.weeklyHours} hrs / week` },
  { label: "Format", render: (c) => c.mode },
  { label: "Schedule", render: (c) => c.schedule },
  { label: "Start date", render: (c) => formatDate(c.startDate, "long") },
  { label: "Apply by", render: (c) => formatDate(c.enrollmentDeadline, "long") },
  { label: "Seats available", render: (c) => `${Math.max(c.seats - c.seatsFilled, 0)} of ${c.seats}` },
  { label: "Status", render: (c) => <StatusBadge status={c.enrollmentStatus} /> },
  { label: "Fee", render: (c) => c.fee },
  { label: "Certificate", render: (c) => c.certificate },
  {
    label: "Key skills",
    render: (c) => (
      <span className="flex flex-wrap gap-1">
        {c.skills.slice(0, 4).map((skill) => (
          <span key={skill} className="rounded-md bg-brand-50 px-1.5 py-0.5 text-[11px] font-semibold text-brand-800">
            {skill}
          </span>
        ))}
      </span>
    ),
  },
];

// Side-by-side comparison table of up to three courses.
export function CompareModal({ open, onClose, courses }) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      size="xl"
      labelId="compare-title"
      title="Compare Courses"
      description="Sample course information shown side by side to help you choose."
    >
      <div className="-mx-6 overflow-x-auto px-6 sm:-mx-8 sm:px-8">
        <table className="w-full min-w-[640px] table-fixed border-separate border-spacing-0 text-left text-sm">
          <caption className="sr-only">Comparison of selected courses</caption>
          <thead>
            <tr>
              <th scope="col" className="w-40 pb-4 align-bottom text-xs font-bold uppercase tracking-[0.1em] text-muted">
                Course
              </th>
              {courses.map((course) => (
                <th key={course.id} scope="col" className="px-3 pb-4 align-top font-normal">
                  <CourseCover course={course} className="mb-3 aspect-[16/9] rounded-xl" />
                  <Link
                    to={`/courses/${course.id}`}
                    onClick={onClose}
                    className="text-base font-bold leading-snug text-brand-900 hover:text-brand-600"
                  >
                    {course.title}
                  </Link>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={row.label} className={i % 2 === 0 ? "bg-surface" : ""}>
                <th scope="row" className="rounded-l-lg px-3 py-3 text-xs font-bold uppercase tracking-[0.06em] text-muted">
                  {row.label}
                </th>
                {courses.map((course, j) => (
                  <td
                    key={course.id}
                    className={`px-3 py-3 font-medium text-ink ${j === courses.length - 1 ? "rounded-r-lg" : ""}`}
                  >
                    {row.render(course)}
                  </td>
                ))}
              </tr>
            ))}
            <tr>
              <td />
              {courses.map((course) => (
                <td key={course.id} className="px-3 pt-5">
                  {canEnroll(course) ? (
                    <Link
                      to={`/courses/${course.id}/enroll`}
                      onClick={onClose}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white shadow-card transition hover:bg-brand-700"
                    >
                      Enroll Now
                    </Link>
                  ) : (
                    <Link
                      to={`/courses/${course.id}`}
                      onClick={onClose}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-brand-600 px-4 py-2 text-sm font-semibold text-brand-700 transition hover:bg-brand-600 hover:text-white"
                    >
                      View Details
                    </Link>
                  )}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </Modal>
  );
}
