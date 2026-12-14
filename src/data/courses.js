// Course system configuration.
// The course records themselves are NOT stored here: they live in db.json and are fetched from
// the mock REST API (see src/services/courseApi.js). This file holds the fixed options and
// display settings shared by the course pages, filters, and enrollment form.

import { daysUntil, formatDate } from "../utils/formatDate";

export const COURSE_LEVELS = ["Beginner", "Intermediate", "Advanced"];

// How many bars the level indicator fills, and the order used when sorting by difficulty.
export const LEVEL_RANK = { Beginner: 1, Intermediate: 2, Advanced: 3 };

// Enrollment status display + whether new applications are accepted.
export const ENROLLMENT_STATUS = {
  Open: { variant: "brand", canEnroll: true, dot: "bg-brand-500", pulse: true },
  "Closing Soon": { variant: "amber", canEnroll: true, dot: "bg-amber-500", pulse: true },
  Upcoming: { variant: "sky", canEnroll: false, dot: "bg-sky-500", pulse: false },
  Closed: { variant: "rose", canEnroll: false, dot: "bg-rose-500", pulse: false },
};

export const ENROLLMENT_STATUSES = Object.keys(ENROLLMENT_STATUS);

export function canEnroll(course) {
  return Boolean(course && ENROLLMENT_STATUS[course.enrollmentStatus]?.canEnroll);
}

// Explains when enrollment is possible, based on the course status and dates.
export function enrollmentMessage(course) {
  const days = daysUntil(course.enrollmentDeadline);
  switch (course.enrollmentStatus) {
    case "Open":
      return days >= 0 ? `Applications close in ${days} day${days === 1 ? "" : "s"}.` : "Applications are open.";
    case "Closing Soon":
      return days >= 0
        ? `Hurry, only ${days} day${days === 1 ? "" : "s"} left to apply.`
        : "Applications are closing soon.";
    case "Upcoming":
      return course.enrollmentOpens
        ? `Enrollment opens on ${formatDate(course.enrollmentOpens, "long")}.`
        : "Enrollment will open soon.";
    default:
      return "Enrollment for this intake has closed.";
  }
}

// Visual theme per category: icon name (components/Icon.jsx) + gradient used for the
// cover placeholder when a course has no image (or the image fails to load).
export const CATEGORY_THEME = {
  Technology: { icon: "code", gradient: "from-emerald-600 via-teal-600 to-cyan-700" },
  Design: { icon: "palette", gradient: "from-fuchsia-600 via-purple-600 to-indigo-700" },
  "Data & Analytics": { icon: "barChart", gradient: "from-sky-600 via-blue-600 to-indigo-700" },
  Business: { icon: "briefcase", gradient: "from-amber-500 via-orange-500 to-rose-600" },
  "Career Development": { icon: "rocket", gradient: "from-teal-600 via-emerald-600 to-green-700" },
  Leadership: { icon: "compass", gradient: "from-brand-600 via-brand-700 to-brand-900" },
  Communication: { icon: "megaphone", gradient: "from-rose-500 via-pink-600 to-purple-700" },
  Community: { icon: "heart", gradient: "from-lime-600 via-green-600 to-emerald-700" },
};

const DEFAULT_THEME = { icon: "graduation", gradient: "from-brand-600 via-brand-700 to-brand-900" };

export function categoryTheme(category) {
  return CATEGORY_THEME[category] ?? DEFAULT_THEME;
}

export const SORT_OPTIONS = [
  { value: "featured", label: "Featured first" },
  { value: "title", label: "Title (A–Z)" },
  { value: "duration-asc", label: "Duration: shortest" },
  { value: "duration-desc", label: "Duration: longest" },
  { value: "level-asc", label: "Difficulty: easiest" },
  { value: "level-desc", label: "Difficulty: hardest" },
  { value: "start", label: "Start date: soonest" },
];

// Options for the "Current Education Level" field of the enrollment form.
export const EDUCATION_LEVELS = [
  "Secondary (SSC / O-Level)",
  "Higher Secondary (HSC / A-Level)",
  "Diploma",
  "Undergraduate (Bachelor's)",
  "Postgraduate (Master's / PhD)",
  "Recent Graduate",
  "Other",
];

// "8 Weeks" → 8 (used for sorting and comparing durations).
export function durationInWeeks(duration = "") {
  return Number.parseInt(duration, 10) || 0;
}
