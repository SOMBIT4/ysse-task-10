import Badge from "./Badge";
import { dateParts, daysUntil, formatDate } from "../utils/formatDate";

// "Today", "Tomorrow", "In 6 days" — a small countdown for upcoming events.
function countdownLabel(days) {
  if (days <= 0) return "Today";
  if (days === 1) return "Tomorrow";
  return `In ${days} days`;
}

// Reusable card for a single event object from the API.
// `event.isUpcoming` is calculated by the useEvents hook from the event date.
function EventCard({ event }) {
  const { day, month } = dateParts(event.date);
  const isUpcoming = event.isUpcoming;

  return (
    <article
      className={`flex h-full gap-5 rounded-2xl border p-5 shadow-card transition duration-300 hover:shadow-card-hover sm:p-6 ${
        isUpcoming ? "border-line bg-white hover:border-brand-200" : "border-line/70 bg-white/70"
      }`}
    >
      <time
        dateTime={event.date}
        className={`flex h-20 w-16 shrink-0 flex-col items-center justify-center rounded-xl text-white ${
          isUpcoming ? "bg-brand-600" : "bg-muted/60"
        }`}
      >
        <span className="text-2xl font-extrabold leading-none">{day}</span>
        <span className="mt-1 text-xs font-semibold uppercase tracking-wider text-white/80">{month}</span>
      </time>

      <div className="min-w-0 flex-1">
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <Badge variant="neutral">{event.category}</Badge>
          {isUpcoming ? (
            <Badge variant="brand">Upcoming · {countdownLabel(daysUntil(event.date))}</Badge>
          ) : (
            <Badge variant="rose">Past event</Badge>
          )}
        </div>
        <h3 className={`text-base font-bold leading-snug sm:text-lg ${isUpcoming ? "text-brand-900" : "text-brand-900/70"}`}>
          {event.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{event.description}</p>
        <dl className="mt-4 flex flex-col gap-1 text-xs font-medium text-muted sm:flex-row sm:flex-wrap sm:gap-x-4">
          <div className="flex items-center gap-1.5">
            <dt className="sr-only">Date</dt>
            <span aria-hidden="true">📅</span>
            <dd>{formatDate(event.date, "long")}</dd>
          </div>
          <div className="flex items-center gap-1.5">
            <dt className="sr-only">Time</dt>
            <span aria-hidden="true">🕒</span>
            <dd>{event.time}</dd>
          </div>
          <div className="flex items-center gap-1.5">
            <dt className="sr-only">Location</dt>
            <span aria-hidden="true">📍</span>
            <dd>{event.location}</dd>
          </div>
        </dl>
      </div>
    </article>
  );
}

export default EventCard;
