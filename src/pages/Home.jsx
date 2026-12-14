import { motion } from "framer-motion";
import Button from "../components/Button";
import Container from "../components/Container";
import Section from "../components/Section";
import SectionHeading from "../components/SectionHeading";
import Reveal from "../components/Reveal";
import ProgramCard from "../components/ProgramCard";
import NoticeCard from "../components/NoticeCard";
import EventCard from "../components/EventCard";
import EmptyState from "../components/EmptyState";
import LoadingState from "../components/LoadingState";
import ErrorState from "../components/ErrorState";
import { programs } from "../data/programs";
import { useNotices } from "../hooks/useNotices";
import { useEvents } from "../hooks/useEvents";
import { useCourses } from "../hooks/useCourses";
import CourseGrid from "../components/CourseGrid";
import { CourseGridSkeleton } from "../components/CourseSkeleton";
import heroImg1 from "../assets/images/hero-1.jpg";
import heroImg2 from "../assets/images/hero-2.jpg";
import heroImg3 from "../assets/images/hero-3.jpg";

const heroHighlights = ["Skills training", "Mentorship", "Community impact"];

const pillars = [
  {
    icon: "🎓",
    title: "Learn",
    text: "Practical workshops in leadership, digital skills, and career readiness.",
  },
  {
    icon: "🤝",
    title: "Connect",
    text: "Mentors and peers who guide personal and professional growth.",
  },
  {
    icon: "🌱",
    title: "Lead",
    text: "Community projects where young people turn ideas into action.",
  },
];

function Home() {
  const featuredPrograms = programs.slice(0, 3);

  // Notices and events are fetched from the mock REST API (see src/services/api.js).
  const noticesState = useNotices();
  const eventsState = useEvents();
  const coursesState = useCourses();
  const featuredCourses = coursesState.courses.filter((c) => c.featured).slice(0, 3);

  let coursesContent;
  if (coursesState.isLoading) {
    coursesContent = <CourseGridSkeleton count={3} label="Loading featured courses..." />;
  } else if (coursesState.error) {
    coursesContent = (
      <ErrorState
        title="We couldn't load the courses"
        message={coursesState.error.message}
        onRetry={coursesState.retry}
      />
    );
  } else if (featuredCourses.length === 0) {
    coursesContent = (
      <EmptyState
        icon="📚"
        title="No courses available yet"
        message="New courses will appear here as soon as they are published."
      />
    );
  } else {
    coursesContent = <CourseGrid courses={featuredCourses} />;
  }
  const latestNotices = noticesState.notices.slice(0, 3);
  const nextEvents = eventsState.upcomingEvents.slice(0, 3);

  let noticesContent;
  if (noticesState.isLoading) {
    noticesContent = <LoadingState label="Loading latest notices..." count={3} />;
  } else if (noticesState.error) {
    noticesContent = (
      <ErrorState
        title="We couldn't load the latest notices"
        message={noticesState.error.message}
        onRetry={noticesState.retry}
      />
    );
  } else if (latestNotices.length === 0) {
    noticesContent = (
      <EmptyState icon="📭" title="No notices yet" message="Check back soon for new announcements." />
    );
  } else {
    noticesContent = (
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
        {latestNotices.map((notice, index) => (
          <Reveal key={notice.id} delay={index * 0.08}>
            <NoticeCard notice={notice} to={`/notices?notice=${notice.id}`} />
          </Reveal>
        ))}
      </div>
    );
  }

  let eventsContent;
  if (eventsState.isLoading) {
    eventsContent = (
      <LoadingState label="Loading upcoming events..." variant="event" count={3} gridClassName="grid gap-5" />
    );
  } else if (eventsState.error) {
    eventsContent = (
      <ErrorState
        title="We couldn't load upcoming events"
        message={eventsState.error.message}
        onRetry={eventsState.retry}
      />
    );
  } else if (nextEvents.length === 0) {
    eventsContent = (
      <EmptyState
        icon="🗓️"
        title="No upcoming events"
        message="There are no upcoming events right now. Check the Events page for past events or come back soon."
      />
    );
  } else {
    eventsContent = (
      <div className="grid gap-5">
        {nextEvents.map((event, index) => (
          <Reveal key={event.id} delay={index * 0.08}>
            <EventCard event={event} />
          </Reveal>
        ))}
      </div>
    );
  }

  return (
    <>
      {/* 1. Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-white via-brand-50 to-brand-100">
        <div
          className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-brand-300/30 blur-3xl"
          aria-hidden="true"
        />
        <Container className="relative grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:py-24">
          <motion.div
            className="text-center lg:text-left"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-brand-600 shadow-card">
              <span className="h-2 w-2 rounded-full bg-brand-500" aria-hidden="true" />
              Welcome to YSSE
            </p>
            <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight text-brand-900 sm:text-5xl xl:text-6xl">
              Empowering Youth,
              <span className="block text-brand-600">Building Tomorrow&apos;s Leaders</span>
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg lg:mx-0">
              YSSE — Stage of Innovation — connects young people with the skills, mentorship, and
              opportunities they need to grow into confident leaders and changemakers.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
              <Button to="/programs" size="lg">
                Explore Programs
              </Button>
              <Button to="/contact" variant="outline" size="lg">
                Get Involved
              </Button>
            </div>

            <ul className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-medium text-muted lg:justify-start">
              {heroHighlights.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-600 text-[11px] text-white">
                    ✓
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            className="relative mx-auto w-full max-w-xl lg:max-w-none"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <div className="grid h-72 grid-cols-5 grid-rows-2 gap-3 sm:h-96 sm:gap-4 lg:h-[480px]">
              <div className="col-span-3 row-span-2 overflow-hidden rounded-3xl border-4 border-white shadow-card-hover">
                <img src={heroImg1} alt="YSSE youth community members" className="h-full w-full object-cover" />
              </div>
              <div className="col-span-2 overflow-hidden rounded-3xl border-4 border-white shadow-card-hover">
                <img src={heroImg2} alt="Students engaged in a YSSE learning session" className="h-full w-full object-cover" />
              </div>
              <div className="col-span-2 overflow-hidden rounded-3xl border-4 border-white shadow-card-hover">
                <img src={heroImg3} alt="YSSE mentorship and leadership session" className="h-full w-full object-cover" />
              </div>
            </div>

            <div className="absolute -bottom-5 left-4 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-card-hover sm:left-8">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-100 text-xl" aria-hidden="true">
                💡
              </span>
              <span className="leading-tight">
                <span className="block text-sm font-bold text-brand-900">Stage of Innovation</span>
                <span className="block text-xs text-muted">{programs.length} programs open</span>
              </span>
            </div>
          </motion.div>
        </Container>
      </section>

      {/* 2. About preview */}
      <Section containerClassName="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <SectionHeading
            align="left"
            eyebrow="About YSSE"
            title="Who We Are"
            className="mb-6!"
          />
          <p className="text-base leading-relaxed text-muted sm:text-lg">
            YSSE (Youth Stage for Skills &amp; Empowerment) is dedicated to nurturing young talent
            through hands-on training, mentorship, and community-driven programs. We believe every
            young person deserves the stage to innovate, lead, and grow.
          </p>
          <Button to="/about" variant="outline" className="mt-8">
            Learn More About Us
          </Button>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
          {pillars.map((pillar, index) => (
            <Reveal key={pillar.title} delay={index * 0.08}>
              <div className="h-full rounded-2xl border border-line bg-brand-50/60 p-6 transition hover:border-brand-200 hover:bg-white hover:shadow-card">
                <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-white text-2xl shadow-card" aria-hidden="true">
                  {pillar.icon}
                </span>
                <h3 className="text-lg font-bold text-brand-900">{pillar.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{pillar.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* 3. Programs & Activities */}
      <Section tone="tint">
        <SectionHeading
          eyebrow="Programs & Activities"
          title="Featured Programs"
          subtitle="Explore a few of the opportunities YSSE offers to help young people build real-world skills."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {featuredPrograms.map((program, index) => (
            <Reveal key={program.id} delay={index * 0.08}>
              <ProgramCard program={program} />
            </Reveal>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Button to="/programs">See All Programs</Button>
        </div>
      </Section>

      {/* Featured Courses (Week 10 course system) */}
      <Section tone="surface">
        <SectionHeading
          eyebrow="Course Catalogue"
          title="Featured Courses"
          subtitle="Build practical skills with short, structured courses. Sample courses shown for demonstration."
        />
        {coursesContent}
        <div className="mt-12 text-center">
          <Button to="/courses">Browse All Courses</Button>
        </div>
      </Section>

      {/* 4. Latest Notices */}
      <Section>
        <SectionHeading
          eyebrow="Stay Updated"
          title="Latest Notices"
          subtitle="Catch up on the latest announcements and opportunities from YSSE. Notices shown are sample content for demonstration."
        />
        {noticesContent}
        <div className="mt-12 text-center">
          <Button to="/notices" variant="outline">
            View All Notices
          </Button>
        </div>
      </Section>

      {/* 5. Upcoming Events */}
      <Section tone="surface" containerClassName="grid gap-10 lg:grid-cols-3 lg:gap-12">
        <div className="lg:pt-2">
          <SectionHeading
            align="left"
            eyebrow="Mark Your Calendar"
            title="Upcoming Events"
            subtitle="Join summits, workshops, and learning sessions organised by YSSE. These are sample events — dates and venues are placeholders."
            className="mb-6!"
          />
          <div className="flex flex-wrap items-center gap-2">
            <Button to="/events" variant="outline">
              View All Events
            </Button>
            <Button to="/contact" variant="ghost">
              Ask about an event <span aria-hidden="true">&rarr;</span>
            </Button>
          </div>
        </div>
        <div className="lg:col-span-2">{eventsContent}</div>
      </Section>

      {/* 6. Call to action */}
      <section className="bg-white py-16 sm:py-20">
        <Container>
          <Reveal className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-700 via-brand-600 to-brand-500 px-6 py-14 text-center shadow-card-hover sm:px-12 lg:py-20">
            <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10" aria-hidden="true" />
            <div className="pointer-events-none absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-white/10" aria-hidden="true" />
            <div className="relative mx-auto max-w-2xl">
              <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl">
                Ready to Start Your Journey With YSSE?
              </h2>
              <p className="mt-4 text-base leading-relaxed text-brand-50/90 sm:text-lg">
                Join a program, attend an event, or reach out to learn how you can get involved
                with YSSE today.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <Button to="/contact" variant="light" size="lg">
                  Contact Us Today
                </Button>
                <Button to="/programs" variant="outline-light" size="lg">
                  Browse Programs
                </Button>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}

export default Home;
