import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import Container from "../components/Container";
import Section from "../components/Section";
import Button from "../components/Button";
import Icon from "../components/Icon";
import EmptyState from "../components/EmptyState";
import { formatDate } from "../utils/formatDate";

// Small burst of dots behind the success icon.
const particles = Array.from({ length: 14 }, (_, i) => {
  const angle = (i / 14) * Math.PI * 2;
  const distance = 70 + (i % 3) * 18;
  return {
    x: Math.cos(angle) * distance,
    y: Math.sin(angle) * distance,
    color: ["bg-brand-400", "bg-amber-400", "bg-teal-400", "bg-sky-400"][i % 4],
    size: i % 2 ? "h-2 w-2" : "h-2.5 w-2.5",
  };
});

function SuccessIcon() {
  return (
    <div className="relative mx-auto flex h-28 w-28 items-center justify-center" aria-hidden="true">
      {particles.map((p, i) => (
        <motion.span
          key={i}
          className={`absolute rounded-full ${p.color} ${p.size}`}
          initial={{ x: 0, y: 0, opacity: 0, scale: 0 }}
          animate={{ x: p.x, y: p.y, opacity: [0, 1, 0], scale: [0, 1, 0.6] }}
          transition={{ duration: 1.1, delay: 0.45, ease: "easeOut" }}
        />
      ))}
      <motion.span
        className="absolute inset-0 rounded-full bg-brand-400/25"
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: [0.6, 1.25, 1], opacity: [0, 1, 0.6] }}
        transition={{ duration: 0.8 }}
      />
      <motion.svg
        viewBox="0 0 52 52"
        className="relative h-24 w-24"
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 16 }}
      >
        <circle cx="26" cy="26" r="25" className="fill-brand-600" />
        <motion.path
          d="M15 27l7 7 15-16"
          fill="none"
          stroke="white"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.5, delay: 0.35, ease: "easeOut" }}
        />
      </motion.svg>
    </div>
  );
}

function DetailRow({ label, children }) {
  return (
    <div className="grid gap-1 py-3 text-sm sm:grid-cols-[9.5rem_1fr] sm:gap-4">
      <dt className="font-semibold text-muted">{label}</dt>
      <dd className="whitespace-pre-line break-words font-medium text-ink">{children}</dd>
    </div>
  );
}

const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.45, delay },
});

function EnrollmentSuccess() {
  const { state } = useLocation();
  const enrollment = state?.enrollment;

  // Visited directly (no form was submitted in this browser tab).
  if (!enrollment) {
    return (
      <Section tone="surface" className="flex min-h-[60vh] items-center">
        <EmptyState
          icon="📝"
          headingLevel="h1"
          title="No enrollment to show"
          message="This page shows a confirmation after you complete an enrollment form. Choose a course to get started."
          action={<Button to="/courses">Browse Courses</Button>}
        />
      </Section>
    );
  }

  const { course, applicant, reference, submittedAt } = enrollment;
  const firstName = applicant.fullName.split(" ")[0];
  const submittedOn = new Date(submittedAt).toLocaleString("en-US", {
    dateStyle: "long",
    timeStyle: "short",
  });

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-brand-50 via-surface to-surface py-14 sm:py-20">
      <div className="pointer-events-none absolute left-1/2 top-0 h-96 w-[48rem] -translate-x-1/2 rounded-full bg-brand-300/25 blur-3xl" aria-hidden="true" />
      <Container className="relative max-w-4xl">
        <div className="text-center">
          <SuccessIcon />
          <motion.p
            {...fadeUp(0.5)}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-amber-100 px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-amber-900"
          >
            <Icon name="info" className="h-3.5 w-3.5" /> Demo submission
          </motion.p>
          <motion.h1 {...fadeUp(0.55)} className="mt-4 text-3xl font-extrabold tracking-tight text-brand-900 sm:text-4xl">
            Thank you, {firstName}! Your enrollment form is complete.
          </motion.h1>
          <motion.p {...fadeUp(0.6)} className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Your application for <strong className="text-brand-800">{course.title}</strong> passed all validation
            checks. Because this is a frontend demonstration, it has <strong>not</strong> been sent to, stored by, or
            received by YSSE.
          </motion.p>
        </div>

        <motion.div {...fadeUp(0.7)} className="mt-10 overflow-hidden rounded-3xl border border-line bg-white shadow-card">
          {/* Course strip */}
          <div className="flex flex-col gap-4 bg-gradient-to-r from-brand-700 to-brand-900 p-6 text-white sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-brand-200">Selected course</p>
              <p className="mt-1 text-xl font-extrabold sm:text-2xl">{course.title}</p>
              <p className="mt-1 text-sm text-brand-100/80">
                {course.category} · {course.level} · {course.duration} · {course.mode}
              </p>
            </div>
            <div className="rounded-2xl bg-white/10 px-4 py-3 text-left ring-1 ring-inset ring-white/15 sm:text-right">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-brand-200">Demo reference</p>
              <p className="font-mono text-lg font-bold tracking-wider">{reference}</p>
            </div>
          </div>

          <div className="grid gap-8 p-6 sm:p-8 md:grid-cols-2">
            <div>
              <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.1em] text-muted">
                <Icon name="user" className="h-4 w-4 text-brand-600" /> Applicant
              </h2>
              <dl className="mt-2 divide-y divide-line">
                <DetailRow label="Full name">{applicant.fullName}</DetailRow>
                <DetailRow label="Email">{applicant.email}</DetailRow>
                <DetailRow label="Phone">{applicant.phone}</DetailRow>
                <DetailRow label="Institution">{applicant.institution}</DetailRow>
                <DetailRow label="Education">{applicant.educationLevel}</DetailRow>
              </dl>
            </div>
            <div>
              <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.1em] text-muted">
                <Icon name="bookOpen" className="h-4 w-4 text-brand-600" /> Course
              </h2>
              <dl className="mt-2 divide-y divide-line">
                <DetailRow label="Course">{course.title}</DetailRow>
                <DetailRow label="Start date">{formatDate(course.startDate, "long")}</DetailRow>
                <DetailRow label="Schedule">{course.schedule}</DetailRow>
                <DetailRow label="Completed on">{submittedOn}</DetailRow>
              </dl>
            </div>
            <div className="md:col-span-2">
              <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.1em] text-muted">
                <Icon name="pen" className="h-4 w-4 text-brand-600" /> Your answers
              </h2>
              <dl className="mt-2 divide-y divide-line">
                <DetailRow label="Why this course?">{applicant.motivation}</DetailRow>
                <DetailRow label="Relevant experience">{applicant.experience || "Not provided"}</DetailRow>
              </dl>
            </div>
          </div>

          <p className="flex items-start gap-2 border-t border-line bg-amber-50 px-6 py-4 text-xs leading-relaxed text-amber-900 sm:px-8">
            <Icon name="shield" className="mt-0.5 h-4 w-4" />
            Demonstration only: no data has been transmitted or saved. In a real system, this is where you would receive
            an official confirmation email from the organisation.
          </p>
        </motion.div>

        <motion.div {...fadeUp(0.85)} className="mt-8 flex flex-col justify-center gap-3 sm:flex-row print:hidden">
          <Button to="/courses" size="lg">
            <Icon name="arrowLeft" className="h-4 w-4" /> Back to Course Listing
          </Button>
          <Button to={`/courses/${course.id}`} variant="outline" size="lg">
            View course details
          </Button>
          <Button onClick={() => window.print()} variant="ghost" size="lg">
            <Icon name="printer" className="h-4 w-4" /> Print summary
          </Button>
        </motion.div>

        <p className="mt-6 text-center text-sm text-muted print:hidden">
          Want to explore more?{" "}
          <Link to="/programs" className="font-semibold text-brand-700 hover:text-brand-900">
            See YSSE programs
          </Link>
        </p>
      </Container>
    </section>
  );
}

export default EnrollmentSuccess;
