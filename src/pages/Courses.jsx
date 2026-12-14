import { useCallback, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Container from "../components/Container";
import Section from "../components/Section";
import SectionHeading from "../components/SectionHeading";
import Button from "../components/Button";
import Icon from "../components/Icon";
import Reveal from "../components/Reveal";
import SampleNote from "../components/SampleNote";
import EmptyState from "../components/EmptyState";
import ErrorState from "../components/ErrorState";
import CourseGrid from "../components/CourseGrid";
import CourseCover from "../components/CourseCover";
import CourseFilter from "../components/CourseFilter";
import AnimatedCounter from "../components/AnimatedCounter";
import { CourseGridSkeleton } from "../components/CourseSkeleton";
import { CompareBar, CompareModal } from "../components/CourseCompare";
import { LevelIndicator } from "../components/CourseBadges";
import { useCourses } from "../hooks/useCourses";
import { useBookmarks } from "../hooks/useBookmarks";
import { useCourseFilters } from "../hooks/useCourseFilters";
import { canEnroll } from "../data/courses";

const MAX_COMPARE = 3;

function HeroCollage({ courses }) {
  const picks = courses.filter((c) => c.image).slice(0, 3);
  if (picks.length < 3) return null;

  const layout = [
    "left-0 top-6 w-[62%] rotate-[-4deg]",
    "right-0 top-0 w-[52%] rotate-[5deg]",
    "left-[18%] bottom-0 w-[60%] rotate-[1deg]",
  ];

  return (
    <div className="relative mx-auto hidden aspect-[5/4] w-full max-w-lg lg:block" aria-hidden="true">
      {picks.map((course, i) => (
        <motion.div
          key={course.id}
          className={`absolute ${layout[i]}`}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: [0, i % 2 ? -10 : 10, 0] }}
          transition={{
            opacity: { duration: 0.6, delay: 0.15 + i * 0.12 },
            y: { duration: 6 + i, repeat: Infinity, ease: "easeInOut", delay: i * 0.4 },
          }}
        >
          <div className="overflow-hidden rounded-2xl border-4 border-white bg-white shadow-card-hover">
            <CourseCover course={course} className="aspect-[16/10]" eager />
            <div className="flex items-center justify-between gap-2 px-3 py-2">
              <span className="truncate text-xs font-bold text-brand-900">{course.title}</span>
              <LevelIndicator level={course.level} className="shrink-0 text-[10px]" />
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

function FeaturedCourse({ course, index }) {
  return (
    <Reveal delay={index * 0.08} className="h-full">
      <Link
        to={`/courses/${course.id}`}
        className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/5 ring-brand-400 transition duration-300 hover:-translate-y-1 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-4 sm:flex-row"
      >
        <CourseCover
          course={course}
          className="aspect-[16/9] shrink-0 sm:aspect-auto sm:w-44"
          imgClassName="transition-transform duration-700 group-hover:scale-105"
        />
        <div className="flex flex-1 flex-col p-5">
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-brand-300">{course.category}</span>
            <span className="text-white/30" aria-hidden="true">•</span>
            <LevelIndicator level={course.level} light />
          </div>
          <h3 className="text-lg font-bold leading-snug text-white">{course.title}</h3>
          <p className="mt-1.5 line-clamp-2 text-sm text-brand-100/75">{course.description}</p>
          <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-brand-300 transition group-hover:gap-2.5 group-hover:text-white">
            Explore course <Icon name="arrowRight" className="h-4 w-4" />
          </span>
        </div>
      </Link>
    </Reveal>
  );
}

function Courses() {
  const { courses, isLoading, error, retry } = useCourses();
  const { savedIds } = useBookmarks();
  const filterState = useCourseFilters(courses, savedIds);
  const { filteredCourses, resetFilters } = filterState;

  // Comparison selection (ids) + modal visibility, local to this page.
  const [compareIds, setCompareIds] = useState([]);
  const [compareOpen, setCompareOpen] = useState(false);

  const compareCourses = useMemo(
    () => compareIds.map((id) => courses.find((c) => c.id === id)).filter(Boolean),
    [compareIds, courses],
  );

  const toggleCompare = useCallback((course) => {
    setCompareIds((ids) =>
      ids.includes(course.id)
        ? ids.filter((id) => id !== course.id)
        : ids.length < MAX_COMPARE
          ? [...ids, course.id]
          : ids,
    );
  }, []);

  const closeCompare = useCallback(() => setCompareOpen(false), []);

  const stats = useMemo(
    () => [
      { label: "Courses available", value: courses.length, icon: "bookOpen" },
      { label: "Categories", value: new Set(courses.map((c) => c.category)).size, icon: "layers" },
      { label: "Open for enrollment", value: courses.filter(canEnroll).length, icon: "checkCircle" },
    ],
    [courses],
  );

  const featured = useMemo(() => courses.filter((c) => c.featured).slice(0, 4), [courses]);

  let catalogContent;
  if (isLoading) {
    catalogContent = <CourseGridSkeleton count={6} />;
  } else if (error) {
    catalogContent = (
      <ErrorState title="We couldn't load the courses" message={error.message} onRetry={retry} />
    );
  } else if (courses.length === 0) {
    catalogContent = (
      <EmptyState
        icon="📚"
        title="No courses available right now"
        message="There are no courses in the catalogue at the moment. New courses will appear here as soon as they are published."
        action={
          <Button onClick={retry} variant="outline" size="sm">
            <Icon name="refresh" className="h-4 w-4" /> Check again
          </Button>
        }
      />
    );
  } else {
    catalogContent = (
      <>
        <CourseFilter
          {...filterState}
          resultCount={filteredCourses.length}
          totalCount={courses.length}
          savedCount={savedIds.filter((id) => courses.some((c) => c.id === id)).length}
        />
        {filteredCourses.length > 0 ? (
          <CourseGrid courses={filteredCourses} compareIds={compareIds} onToggleCompare={toggleCompare} />
        ) : (
          <EmptyState
            title="No courses match your search"
            message={
              filterState.filters.saved && savedIds.length === 0
                ? "You haven't saved any courses yet. Tap the heart on a course card to save it for later."
                : "Try a different keyword, choose another category or difficulty level, or reset all filters."
            }
            action={
              <Button onClick={resetFilters} variant="outline" size="sm">
                <Icon name="refresh" className="h-4 w-4" /> Reset Filters
              </Button>
            }
          />
        )}
      </>
    );
  }

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-white via-brand-50 to-brand-100">
        <motion.div
          className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-brand-300/30 blur-3xl"
          animate={{ scale: [1, 1.15, 1], opacity: [0.6, 0.9, 0.6] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          aria-hidden="true"
        />
        <motion.div
          className="pointer-events-none absolute -bottom-32 right-0 h-96 w-96 rounded-full bg-brand-500/15 blur-3xl"
          animate={{ scale: [1.1, 1, 1.1] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          aria-hidden="true"
        />

        <Container className="relative grid items-center gap-12 py-14 sm:py-16 lg:grid-cols-2 lg:py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="text-center lg:text-left"
          >
            <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-brand-600 shadow-card">
              <Icon name="graduation" className="h-4 w-4" /> Course Catalogue
            </p>
            <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight text-brand-900 sm:text-5xl lg:text-[3.4rem]">
              Learn new skills.
              <span className="block bg-gradient-to-r from-brand-600 to-teal-500 bg-clip-text text-transparent">
                Shape your future.
              </span>
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg lg:mx-0">
              Browse practical courses in technology, design, business, leadership, and communication.
              Compare options, save favourites, and apply in a few minutes.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
              <a
                href="#catalog"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-600 px-8 py-3.5 text-base font-semibold text-white shadow-card transition hover:-translate-y-0.5 hover:bg-brand-700 hover:shadow-card-hover focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-500/30"
              >
                Browse all courses <Icon name="arrowRight" className="h-4 w-4" />
              </a>
              <Button to="/contact" variant="outline" size="lg">
                Ask a question
              </Button>
            </div>

            <dl className="mt-10 grid grid-cols-3 gap-3 sm:gap-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.25 + i * 0.1 }}
                  className="rounded-2xl border border-white bg-white/70 p-3 text-center shadow-card backdrop-blur sm:p-4 lg:text-left"
                >
                  <dt className="flex flex-col items-center gap-1 text-[11px] font-semibold uppercase leading-tight tracking-wide text-muted sm:text-xs lg:flex-row lg:gap-1.5">
                    <Icon name={stat.icon} className="h-4 w-4 text-brand-600" />
                    {stat.label}
                  </dt>
                  <dd className="mt-1 text-2xl font-extrabold text-brand-900 sm:text-3xl">
                    {isLoading ? "–" : <AnimatedCounter value={stat.value} />}
                  </dd>
                </motion.div>
              ))}
            </dl>
          </motion.div>

          <HeroCollage courses={courses} />
        </Container>
      </section>

      {/* Featured courses */}
      {featured.length > 0 && (
        <section className="relative overflow-hidden bg-brand-950 py-16 sm:py-20">
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgb(255_255_255/0.06)_1px,transparent_0)] bg-[size:22px_22px]"
            aria-hidden="true"
          />
          <Container className="relative">
            <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-brand-300">
                  <Icon name="sparkles" className="h-4 w-4" filled strokeWidth={1} /> Featured
                </p>
                <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">Popular picks this season</h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-brand-100/70">
                A hand-picked selection of sample courses to help you get started.
              </p>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              {featured.map((course, index) => (
                <FeaturedCourse key={course.id} course={course} index={index} />
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* Catalogue */}
      <Section tone="surface" id="catalog" className="scroll-mt-16">
        <SectionHeading
          eyebrow="All Courses"
          title="Find the right course for you"
          subtitle="Search by keyword, then narrow the list by category, difficulty, or enrollment status."
        />
        <SampleNote>
          These courses are demonstration data created for this frontend project. They are not officially
          offered YSSE programs, and dates, seats, and fees are illustrative only.
        </SampleNote>
        {catalogContent}
      </Section>

      {/* Help CTA */}
      <section className="bg-white py-16 sm:py-20">
        <Container>
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-600 to-brand-800 px-6 py-12 text-center shadow-card-hover sm:px-12">
              <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/10" aria-hidden="true" />
              <div className="pointer-events-none absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-white/10" aria-hidden="true" />
              <h2 className="relative text-2xl font-extrabold text-white sm:text-3xl">Not sure which course fits you?</h2>
              <p className="relative mx-auto mt-3 max-w-xl text-brand-100">
                Use the compare tool to see courses side by side, or get in touch and we&apos;ll help you choose.
              </p>
              <div className="relative mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <Button to="/contact" variant="light" size="lg">
                  Contact us
                </Button>
                <Button to="/programs" variant="outline-light" size="lg">
                  Explore programs
                </Button>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <CompareBar
        courses={compareCourses}
        max={MAX_COMPARE}
        onRemove={toggleCompare}
        onClear={() => setCompareIds([])}
        onCompare={() => setCompareOpen(true)}
      />
      <CompareModal open={compareOpen} onClose={closeCompare} courses={compareCourses} />
    </>
  );
}

export default Courses;

