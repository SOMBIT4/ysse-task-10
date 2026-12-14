import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import Container from "../components/Container";
import Section from "../components/Section";
import Button from "../components/Button";
import Icon from "../components/Icon";
import EmptyState from "../components/EmptyState";
import ErrorState from "../components/ErrorState";
import CourseCover from "../components/CourseCover";
import EnrollmentForm from "../components/EnrollmentForm";
import { StatusBadge, LevelIndicator } from "../components/CourseBadges";
import { useCourses } from "../hooks/useCourses";
import { canEnroll } from "../data/courses";
import { formatDate } from "../utils/formatDate";

const nextSteps = [
  { icon: "pen", title: "Complete the form", text: "Fill in your details and tell us why the course interests you." },
  { icon: "checkCircle", title: "Review your answers", text: "Check everything in the confirmation dialog before submitting." },
  { icon: "send", title: "See your summary", text: "A demo confirmation page shows a summary of what you entered." },
];

function SelectedCourseCard({ course }) {
  return (
    <AnimatePresence mode="wait">
      {course ? (
        <motion.div
          key={course.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.25 }}
          className="overflow-hidden rounded-3xl border border-line bg-white shadow-card"
        >
          <div className="relative">
            <CourseCover course={course} className="aspect-[16/9]" />
            <StatusBadge status={course.enrollmentStatus} className="absolute left-3 top-3" />
          </div>
          <div className="p-5">
            <p className="text-xs font-bold uppercase tracking-[0.1em] text-brand-600">Selected course</p>
            <h2 className="mt-1 text-lg font-extrabold leading-snug text-brand-900">{course.title}</h2>
            <dl className="mt-4 space-y-2.5 text-sm">
              {[
                ["clock", "Duration", course.duration],
                ["calendar", "Starts", formatDate(course.startDate, "long")],
                ["users", "Schedule", course.schedule],
                [course.mode === "Online" ? "monitor" : "mapPin", "Format", course.mode],
              ].map(([icon, label, value]) => (
                <div key={label} className="flex items-start justify-between gap-3">
                  <dt className="flex items-center gap-2 text-muted">
                    <Icon name={icon} className="h-4 w-4 text-brand-600" /> {label}
                  </dt>
                  <dd className="text-right font-semibold text-ink">{value}</dd>
                </div>
              ))}
              <div className="flex items-center justify-between gap-3">
                <dt className="flex items-center gap-2 text-muted">
                  <Icon name="barChart" className="h-4 w-4 text-brand-600" /> Level
                </dt>
                <dd>
                  <LevelIndicator level={course.level} />
                </dd>
              </div>
            </dl>
            <Link
              to={`/courses/${course.id}`}
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:text-brand-900"
            >
              View course details <Icon name="arrowRight" className="h-4 w-4" />
            </Link>
          </div>
        </motion.div>
      ) : (
        <motion.div
          key="none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="rounded-3xl border border-dashed border-brand-200 bg-brand-50/60 p-6 text-center"
        >
          <Icon name="bookOpen" className="mx-auto h-8 w-8 text-brand-500" />
          <p className="mt-3 font-bold text-brand-900">No course selected</p>
          <p className="mt-1 text-sm text-muted">Choose a course in the form to see its details here.</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Enrollment() {
  const { id } = useParams();
  const { courses, isLoading, error, retry } = useCourses();
  const course = courses.find((c) => c.id === id);
  // The course currently chosen in the form (it can be changed with the Course Selection field).
  const [selectedId, setSelectedId] = useState(null);

  if (isLoading) {
    return (
      <Section tone="surface" className="flex min-h-[60vh] items-center">
        <p role="status" className="flex items-center justify-center gap-3 text-sm font-semibold text-brand-700">
          <span className="h-5 w-5 animate-spin rounded-full border-[3px] border-brand-200 border-t-brand-600" aria-hidden="true" />
          Loading enrollment form...
        </p>
      </Section>
    );
  }

  if (error) {
    return (
      <Section tone="surface" className="flex min-h-[60vh] items-center">
        <ErrorState title="We couldn't load the enrollment form" message={error.message} onRetry={retry} />
      </Section>
    );
  }

  if (!course) {
    return (
      <Section tone="surface" className="flex min-h-[60vh] items-center">
        <EmptyState
          icon="🧭"
          headingLevel="h1"
          title="Course Not Found"
          message={`We couldn't find a course with the ID "${id}", so the enrollment form can't be opened.`}
          action={
            <Button to="/courses">
              <Icon name="arrowLeft" className="h-4 w-4" /> Back to Courses
            </Button>
          }
        />
      </Section>
    );
  }

  const enrollable = canEnroll(course);
  const initialCourseId = enrollable ? course.id : "";
  const selectedCourse = courses.find((c) => c.id === (selectedId ?? initialCourseId));

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-br from-white via-brand-50 to-brand-100">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-300/30 blur-3xl" aria-hidden="true" />
        <Container className="relative py-10 sm:py-12">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-muted">
              <li><Link to="/" className="hover:text-brand-700">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link to="/courses" className="hover:text-brand-700">Courses</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link to={`/courses/${course.id}`} className="hover:text-brand-700">{course.title}</Link></li>
              <li aria-hidden="true">/</li>
              <li className="font-semibold text-brand-900" aria-current="page">Enroll</li>
            </ol>
          </nav>
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
            <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-brand-600 shadow-card">
              <Icon name="pen" className="h-4 w-4" /> Enrollment Application
            </p>
            <h1 className="text-3xl font-extrabold tracking-tight text-brand-900 sm:text-4xl">
              Apply for {enrollable ? course.title : "a course"}
            </h1>
            <p className="mt-3 max-w-2xl text-muted sm:text-lg">
              Complete the form below. Fields marked <span className="font-semibold text-red-500">*</span> are required.
              It takes about 3 minutes.
            </p>
          </motion.div>
        </Container>
      </section>

      <Section tone="surface" className="pt-10!" containerClassName="grid gap-8 lg:grid-cols-3 lg:gap-10">
        <div className="lg:col-span-2">
          <div className="mb-6 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
            <Icon name="shield" className="mt-0.5 h-5 w-5 text-amber-600" />
            <p>
              <strong className="font-semibold">Demonstration form:</strong> this is a frontend project. Your answers
              stay in your browser and are <strong>not sent to, stored by, or received by YSSE</strong>. Please do not
              enter sensitive personal information.
            </p>
          </div>

          {!enrollable && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              role="status"
              className="mb-6 flex items-start gap-3 rounded-2xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-900"
            >
              <Icon name="info" className="mt-0.5 h-5 w-5 text-sky-600" />
              <p>
                Enrollment for <strong>{course.title}</strong> is currently{" "}
                <strong>{course.enrollmentStatus === "Upcoming" ? "not open yet" : "closed"}</strong>. You can choose
                another open course in the Course Selection field.
              </p>
            </motion.div>
          )}

          <div className="rounded-3xl border border-line bg-white p-5 shadow-card sm:p-8 lg:p-10">
            <EnrollmentForm courses={courses} initialCourseId={initialCourseId} onCourseChange={setSelectedId} />
          </div>
        </div>

        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <SelectedCourseCard course={selectedCourse} />

          <div className="rounded-3xl border border-line bg-white p-6 shadow-card">
            <h2 className="font-extrabold text-brand-900">How it works</h2>
            <ol className="mt-4 space-y-4">
              {nextSteps.map((step, i) => (
                <li key={step.title} className="flex gap-3">
                  <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                    <Icon name={step.icon} className="h-4 w-4" />
                    <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-brand-600 text-[10px] font-bold text-white">
                      {i + 1}
                    </span>
                  </span>
                  <span>
                    <span className="block text-sm font-bold text-ink">{step.title}</span>
                    <span className="block text-sm text-muted">{step.text}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <Link
            to={`/courses/${course.id}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand-700 hover:text-brand-900"
          >
            <Icon name="arrowLeft" className="h-4 w-4" /> Back to course details
          </Link>
        </aside>
      </Section>
    </>
  );
}

export default Enrollment;
