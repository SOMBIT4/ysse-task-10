// Formats an ISO date string ("2026-11-10") for display.
// timeZone: "UTC" keeps the calendar day stable regardless of the visitor's timezone.
export function formatDate(isoDate, month = "short") {
  return new Date(isoDate).toLocaleDateString("en-US", {
    year: "numeric",
    month,
    day: "numeric",
    timeZone: "UTC",
  });
}

// Returns { day: "12", month: "Dec" } for calendar-style date blocks.
export function dateParts(isoDate) {
  const date = new Date(isoDate);
  return {
    day: date.toLocaleDateString("en-US", { day: "2-digit", timeZone: "UTC" }),
    month: date.toLocaleDateString("en-US", { month: "short", timeZone: "UTC" }),
  };
}

// Today's date as "YYYY-MM-DD" in the visitor's local timezone.
export function todayISO() {
  return new Date().toLocaleDateString("en-CA");
}

// Whole days from today until an ISO date (0 = today, negative = in the past).
export function daysUntil(isoDate) {
  const msPerDay = 24 * 60 * 60 * 1000;
  return Math.round((Date.parse(isoDate) - Date.parse(todayISO())) / msPerDay);
}
