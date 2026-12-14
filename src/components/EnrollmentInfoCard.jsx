import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Icon from "./Icon";
import { StatusBadge, BookmarkButton } from "./CourseBadges";
import { canEnroll, enrollmentMessage } from "../data/courses";
import { formatDate } from "../utils/formatDate";

// Seats progress bar (animates when it scrolls into view).
export function SeatsMeter({ seats, seatsFilled, dark = false }) {
  const left = Math.max(seats - seatsFilled, 0);
  const percent = seats ? Math.min(100, Math.round((seatsFilled / seats) * 100)) : 0;
  const tone = percent >= 85 ? "bg-amber-500" : "bg-brand-500";

  return (
    <div>
      <div className={`mb-2 flex items-center justify-between text-xs font-semibold ${dark ? "text-brand-100" : "text-muted"}`}>
        <span>
          <span className={dark ? "text-white" : "text-ink"}>{left}</span> of {seats} seats left
        </span>
        <span>{percent}% filled</span>
      </div>
      <div className={`h-2 overflow-hidden rounded-full ${dark ? "bg-white/15" : "bg-brand-100"}`}>
        <motion.div
          className={`h-full rounded-full ${tone}`}
          initial={{ width: 0 }}
          whileInView={{ width: `${percent}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
        />
      </div>
    </div>
  );
}

// Sidebar card on the course details page: the "Enrollment Information" section.
function EnrollmentInfoCard({ course }) {
  const open = canEnroll(course);
  const facts = [
    { icon: "calendar", label: "Start date", value: formatDate(course.startDate, "long") },
    { icon: "clock", label: "Apply by", value: formatDate(course.enrollmentDeadline, "long") },
    { icon: "users", label: "Schedule", value: course.schedule },
    { icon: course.mode === "Online" ? "monitor" : "mapPin", label: "Format", value: course.mode },
    { icon: "target", label: "Commitment", value: `${course.weeklyHours} hrs / week` },
    { icon: "globe", label: "Language", value: course.language },
    { icon: "tag", label: "Course fee", value: course.fee },
    { icon: "award", label: "Certificate", value: course.certificate },
  ];

  return (
    <div className="overflow-hidden rounded-3xl border border-line bg-white shadow-card">
      <div className="bg-gradient-to-br from-brand-700 to-brand-900 p-5 text-white sm:p-6">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className="text-lg font-extrabold leading-tight">Enrollment Information</h2>
          <StatusBadge status={course.enrollmentStatus} className="shrink-0" />
        </div>
        <SeatsMeter seats={course.seats} seatsFilled={course.seatsFilled} dark />
        <p className="mt-3 flex items-start gap-2 text-sm text-brand-100">
          <Icon name="info" className="mt-0.5 h-4 w-4" />
          {enrollmentMessage(course)}
        </p>
      </div>

      <div className="flex gap-2 border-b border-line p-4 sm:p-5">
        {open ? (
          <Link
            to={`/courses/${course.id}/enroll`}
            className="group flex flex-1 items-center justify-center gap-2 rounded-full bg-brand-600 px-5 py-3 font-semibold text-white shadow-card transition hover:-translate-y-0.5 hover:bg-brand-700 hover:shadow-card-hover focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-500/30"
          >
            Enroll Now
            <Icon name="arrowRight" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        ) : (
          <button
            type="button"
            disabled
            className="flex flex-1 cursor-not-allowed items-center justify-center gap-2 rounded-full bg-line px-5 py-3 text-sm font-semibold text-muted"
          >
            {course.enrollmentStatus === "Upcoming" ? "Enrollment not open yet" : "Enrollment closed"}
          </button>
        )}
        <BookmarkButton course={course} className="h-12! w-12! shrink-0 border border-line" />
      </div>

      <dl className="grid grid-cols-2 gap-x-4 gap-y-4 p-5 text-sm sm:p-6">
        {facts.map((fact) => (
          <div key={fact.label} className="min-w-0">
            <dt className="flex items-center gap-1.5 text-xs font-medium text-muted">
              <Icon name={fact.icon} className="h-3.5 w-3.5 text-brand-600" />
              {fact.label}
            </dt>
            <dd className="mt-0.5 font-semibold leading-snug text-brand-900">{fact.value}</dd>
          </div>
        ))}
      </dl>

      <p className="flex items-start gap-2 border-t border-line bg-surface px-5 py-3 text-xs leading-relaxed text-muted sm:px-6">
        <Icon name="shield" className="mt-0.5 h-3.5 w-3.5" />
        Demonstration only: enrollment forms on this site are not sent to or stored by YSSE.
      </p>
    </div>
  );
}

export default EnrollmentInfoCard;
