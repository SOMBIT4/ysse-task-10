import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { motion, useInView } from "framer-motion";
import Container from "../components/Container";
import Section from "../components/Section";
import SectionHeading from "../components/SectionHeading";
import Button from "../components/Button";
import Icon from "../components/Icon";
import Reveal from "../components/Reveal";
import SampleNote from "../components/SampleNote";
import EmptyState from "../components/EmptyState";
import ErrorState from "../components/ErrorState";
import CourseCover from "../components/CourseCover";
import CourseGrid from "../components/CourseGrid";
import CurriculumAccordion from "../components/CurriculumAccordion";
import EnrollmentInfoCard from "../components/EnrollmentInfoCard";
import { CourseDetailsSkeleton } from "../components/CourseSkeleton";
import { StatusBadge, LevelIndicator, BookmarkButton } from "../components/CourseBadges";
import { useCourse, useCourses } from "../hooks/useCourses";
import { canEnroll, categoryTheme } from "../data/courses";
import { formatDate } from "../utils/formatDate";

const sections = [
  { id: "overview", label: "Overview" },
  { id: "objectives", label: "Objectives" },
  { id: "curriculum", label: "Curriculum" },
  { id: "prerequisites", label: "Prerequisites" },
  { id: "enrollment", label: "Enrollment" },
];

// A content block that reports when it is the section being read (for the in-page nav).
function ContentBlock({ id, title, icon, onActive, children }) {
  const ref = useRef(null);
  const inView = useInView(ref, { margin: "-35% 0px -60% 0px" });

  useEffect(() => {
    if (inView) onActive(id);
  }, [inView, id, onActive]);

  return (
    <section ref={ref} id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-36">
      <Reveal>
        <h2 id={`${id}-heading`} className="mb-5 flex items-center gap-3 text-2xl font-extrabold text-brand-900">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
            <Icon name={icon} className="h-5 w-5" />
          </span>
          {title}
        </h2>
        {children}
      </Reveal>
    </section>
  );
}

function CourseDetails() {
  const { id } = useParams();
  const { state } = useLocation();
  const { course, isLoading, error, notFound, retry } = useCourse(id);
  const { courses } = useCourses();
  const [activeSection, setActiveSection] = useState("overview");

  // Return to the catalogue with the same filters the visitor had before.
  const backTo = `/courses${state?.catalogSearch ?? ""}`;

  const related = useMemo(() => {
    if (!course) return [];
    const others = courses.filter((c) => c.id !== course.id);
    const sameCategory = others.filter((c) => c.category === course.category);
    const rest = others.filter((c) => c.category !== course.category && c.level === course.level);
    return [...sameCategory, ...rest].slice(0, 3);
  }, [courses, course]);

  if (isLoading) return <CourseDetailsSkeleton />;

  if (error) {
    return (
      <Section tone="surface" className="flex min-h-[60vh] items-center">
        <ErrorState title="We couldn't load this course" message={error.message} onRetry={retry} />
        <div className="mt-6 text-center">
          <Button to={backTo} variant="ghost" size="sm">
            <Icon name="arrowLeft" className="h-4 w-4" /> Back to Courses
          </Button>
        </div>
      </Section>
    );
  }

  if (notFound) {
    return (
      <Section tone="surface" className="flex min-h-[60vh] items-center">
        <EmptyState
          icon="🧭"
          headingLevel="h1"
          title="Course Not Found"
          message={`We couldn't find a course with the ID "${id}". It may have been removed, or the link may be incorrect.`}
          action={
            <Button to="/courses">
              <Icon name="arrowLeft" className="h-4 w-4" /> Back to Courses
            </Button>
          }
        />
      </Section>
    );
  }

  const theme = categoryTheme(course.category);
  const enrollOpen = canEnroll(course);
  const quickFacts = [
    { icon: "clock", label: "Duration", value: course.duration },
    { icon: "barChart", label: "Level", value: course.level },
    { icon: course.mode === "Online" ? "monitor" : "mapPin", label: "Format", value: course.mode },
    { icon: "calendar", label: "Starts", value: formatDate(course.startDate) },
  ];

  return (
    <>
      {/* Hero / banner */}
      <section className="relative overflow-hidden bg-brand-950 text-white">
        {course.image && (
          <img
            src={course.image}
            alt=""
            className="absolute inset-0 h-full w-full scale-110 object-cover opacity-25 blur-2xl"
            aria-hidden="true"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-br from-brand-950 via-brand-950/90 to-brand-900/80" aria-hidden="true" />
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgb(255_255_255/0.06)_1px,transparent_0)] bg-[size:22px_22px]"
          aria-hidden="true"
        />

        <Container className="relative py-10 sm:py-14 lg:py-16">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-brand-100/70">
              <li>
                <Link to="/" className="transition hover:text-white">Home</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link to={backTo} className="transition hover:text-white">Courses</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="font-semibold text-white" aria-current="page">{course.title}</li>
            </ol>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.08em] text-brand-200 ring-1 ring-inset ring-white/15">
                  <Icon name={theme.icon} className="h-3.5 w-3.5" />
                  {course.category}
                </span>
                <StatusBadge status={course.enrollmentStatus} />
                {course.featured && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-400 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-amber-950">
                    <Icon name="sparkles" className="h-3.5 w-3.5" filled strokeWidth={1} /> Featured
                  </span>
                )}
              </div>

              <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                {course.title}
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-brand-100/80 sm:text-lg">{course.description}</p>

              <ul className="mt-7 grid max-w-xl grid-cols-2 gap-3 sm:grid-cols-4">
                {quickFacts.map((fact, i) => (
                  <motion.li
                    key={fact.label}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + i * 0.07 }}
                    className="rounded-2xl bg-white/[0.07] p-3 ring-1 ring-inset ring-white/10"
                  >
                    <Icon name={fact.icon} className="h-4 w-4 text-brand-300" />
                    <p className="mt-2 text-[11px] font-semibold uppercase tracking-wide text-brand-100/60">{fact.label}</p>
                    <p className="text-sm font-bold">{fact.value}</p>
                  </motion.li>
                ))}
              </ul>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                {enrollOpen ? (
                  <Link
                    to={`/courses/${course.id}/enroll`}
                    className="group inline-flex items-center justify-center gap-2 rounded-full bg-brand-400 px-8 py-3.5 text-base font-bold text-brand-950 shadow-lg shadow-brand-500/20 transition hover:-translate-y-0.5 hover:bg-brand-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-300/40"
                  >
                    Enroll Now
                    <Icon name="arrowRight" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                ) : (
                  <span className="inline-flex items-center justify-center gap-2 rounded-full bg-white/10 px-8 py-3.5 text-base font-semibold text-brand-100/80 ring-1 ring-inset ring-white/15">
                    <Icon name="info" className="h-4 w-4" />
                    {course.enrollmentStatus === "Upcoming" ? "Enrollment opens soon" : "Enrollment closed"}
                  </span>
                )}
                <Link
                  to={backTo}
                  className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white/40 px-6 py-3 text-base font-semibold text-white transition hover:bg-white hover:text-brand-800 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/30"
                >
                  <Icon name="arrowLeft" className="h-4 w-4" /> Back to Courses
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95, rotate: 1.5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="relative"
            >
              <CourseCover
                course={course}
                className="aspect-[4/3] rounded-3xl shadow-2xl ring-1 ring-white/15"
                iconSize="lg"
                eager
              />
              <div className="absolute -bottom-5 left-5 right-5 flex items-center justify-between gap-3 rounded-2xl bg-white p-4 text-ink shadow-card-hover sm:left-8 sm:right-auto sm:min-w-[260px]">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wide text-muted">Difficulty</p>
                  <LevelIndicator level={course.level} className="mt-1 text-sm text-brand-900!" />
                </div>
                <BookmarkButton course={course} />
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* In-page navigation */}
      <div className="sticky top-16 z-30 border-b border-line bg-white/90 backdrop-blur-md lg:top-[72px]">
        <Container>
          <nav aria-label="Course sections" className="-mx-4 flex gap-1 overflow-x-auto px-4 py-2 sm:mx-0 sm:px-0">
            {sections.map((section) => {
              const active = activeSection === section.id;
              return (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  onClick={() => setActiveSection(section.id)}
                  aria-current={active ? "true" : undefined}
                  className={`relative shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                    active ? "text-brand-800" : "text-muted hover:text-brand-700"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="course-section-pill"
                      className="absolute inset-0 rounded-full bg-brand-100"
                      transition={{ type: "spring", stiffness: 400, damping: 34 }}
                    />
                  )}
                  <span className="relative">{section.label}</span>
                </a>
              );
            })}
          </nav>
        </Container>
      </div>

      {/* Content */}
      <Section tone="surface" containerClassName="grid gap-12 lg:grid-cols-3 lg:gap-12">
        <div className="space-y-16 lg:col-span-2">
          <SampleNote className="">
            This is a sample course created for a frontend demonstration. It is not an officially
            offered YSSE program.
          </SampleNote>

          <ContentBlock id="overview" title="Course Overview" icon="bookOpen" onActive={setActiveSection}>
            <p className="text-base leading-relaxed text-muted sm:text-lg">{course.overview}</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {[
                { label: "Weekly commitment", value: `${course.weeklyHours} hours`, icon: "clock" },
                { label: "Language", value: course.language, icon: "globe" },
                { label: "You'll earn", value: course.certificate, icon: "award" },
              ].map((item) => (
                <div key={item.label} className="rounded-2xl border border-line bg-white p-4 shadow-card">
                  <Icon name={item.icon} className="h-5 w-5 text-brand-600" />
                  <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-muted">{item.label}</p>
                  <p className="mt-0.5 font-bold text-brand-900">{item.value}</p>
                </div>
              ))}
            </div>
          </ContentBlock>

          <ContentBlock id="objectives" title="Learning Objectives" icon="target" onActive={setActiveSection}>
            <p className="mb-5 text-muted">By the end of this course, you will be able to:</p>
            <ul className="grid gap-3 sm:grid-cols-2">
              {course.objectives.map((objective, i) => (
                <motion.li
                  key={objective}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  className="flex items-start gap-3 rounded-2xl border border-line bg-white p-4 text-sm font-medium leading-relaxed text-ink shadow-card"
                >
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-600 text-white">
                    <Icon name="check" className="h-3.5 w-3.5" strokeWidth={3} />
                  </span>
                  {objective}
                </motion.li>
              ))}
            </ul>
          </ContentBlock>

          <ContentBlock id="curriculum" title="Course Content & Curriculum" icon="layers" onActive={setActiveSection}>
            <CurriculumAccordion modules={course.curriculum} />
          </ContentBlock>

          <ContentBlock id="prerequisites" title="Prerequisites" icon="checkCircle" onActive={setActiveSection}>
            <ul className="space-y-3">
              {(Array.isArray(course.prerequisites) ? course.prerequisites : [course.prerequisites]).map((item) => (
                <li key={item} className="flex items-start gap-3 rounded-2xl bg-white p-4 text-sm font-medium text-ink ring-1 ring-inset ring-line">
                  <Icon name="checkCircle" className="h-5 w-5 text-brand-600" />
                  {item}
                </li>
              ))}
            </ul>

            {course.skills?.length > 0 && (
              <div className="mt-8">
                <h3 className="mb-3 text-sm font-bold uppercase tracking-[0.1em] text-muted">Skills you&apos;ll gain</h3>
                <ul className="flex flex-wrap gap-2">
                  {course.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full bg-brand-50 px-3.5 py-1.5 text-sm font-semibold text-brand-800 ring-1 ring-inset ring-brand-200"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </ContentBlock>
        </div>

        <aside className="lg:col-span-1">
          <div className="lg:sticky lg:top-40">
            <ContentBlockAnchor onActive={setActiveSection} />
            <EnrollmentInfoCard course={course} />
            <Link
              to={backTo}
              className="mt-5 inline-flex items-center gap-2 rounded-full text-sm font-semibold text-brand-700 transition hover:text-brand-900"
            >
              <Icon name="arrowLeft" className="h-4 w-4" /> Back to Courses
            </Link>
          </div>
        </aside>
      </Section>

      {/* Related courses */}
      {related.length > 0 && (
        <Section>
          <SectionHeading eyebrow="Keep exploring" title="You might also like" />
          <CourseGrid courses={related} />
        </Section>
      )}
    </>
  );
}

// Invisible anchor for the "Enrollment" tab: on small screens the card sits below the content,
// on large screens it is the sticky sidebar.
function ContentBlockAnchor({ onActive }) {
  const ref = useRef(null);
  const inView = useInView(ref, { margin: "-35% 0px -60% 0px" });
  useEffect(() => {
    if (inView) onActive("enrollment");
  }, [inView, onActive]);
  return <span ref={ref} id="enrollment" className="block scroll-mt-36" />;
}

export default CourseDetails;
