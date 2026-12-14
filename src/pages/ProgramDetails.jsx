import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import Button from "../components/Button";
import Badge from "../components/Badge";
import Container from "../components/Container";
import Section from "../components/Section";
import SectionHeading from "../components/SectionHeading";
import ProgramCard from "../components/ProgramCard";
import EmptyState from "../components/EmptyState";
import { programs } from "../data/programs";

const highlights = [
  "Mentor-guided sessions",
  "Hands-on practical activities",
  "Certificate of participation (placeholder)",
  "Free for registered members (placeholder)",
];

function BackLink() {
  return (
    <Link
      to="/programs"
      className="inline-flex items-center gap-2 rounded-full text-sm font-semibold text-brand-700 transition-colors hover:text-brand-900 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-500/20"
    >
      <span aria-hidden="true">&larr;</span> Back to Programs
    </Link>
  );
}

function ProgramDetails() {
  const { id } = useParams();
  const program = programs.find((p) => p.id === Number(id));

  if (!program) {
    return (
      <Section tone="surface" className="flex min-h-[60vh] items-center">
        <EmptyState
          icon="🧭"
          headingLevel="h1"
          title="Program Not Found"
          message={`Sorry, we couldn't find a program with ID "${id}". It may have been removed or the link may be incorrect.`}
          action={<Button to="/programs">Back to Programs</Button>}
        />
      </Section>
    );
  }

  const relatedPrograms = programs.filter((p) => p.id !== program.id).slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-white via-brand-50 to-brand-100">
        <Container className="py-10 sm:py-14 lg:py-16">
          <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-sm text-muted">
            <Link to="/" className="hover:text-brand-700">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/programs" className="hover:text-brand-700">Programs</Link>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-brand-900" aria-current="page">{program.title}</span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Badge>{program.category}</Badge>
              <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-brand-900 sm:text-4xl lg:text-5xl">
                {program.title}
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                {program.description}
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button to="/contact" size="lg">Apply / Inquire</Button>
                <Button to="/programs" variant="outline" size="lg">
                  <span aria-hidden="true">&larr;</span> Back to Programs
                </Button>
              </div>
            </motion.div>

            <motion.div
              className="aspect-[4/3] overflow-hidden rounded-3xl border-4 border-white shadow-card-hover"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <img src={program.image} alt={program.title} className="h-full w-full object-cover" />
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Overview + quick facts */}
      <Section containerClassName="grid gap-10 lg:grid-cols-3 lg:gap-14">
        <div className="lg:col-span-2">
          <h2 className="text-2xl font-extrabold text-brand-900 sm:text-3xl">Program Overview</h2>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{program.fullDescription}</p>

          <h3 className="mt-10 text-lg font-bold text-brand-900">What to expect</h3>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {highlights.map((item) => (
              <li key={item} className="flex items-start gap-3 rounded-xl bg-brand-50 p-4 text-sm font-medium text-ink">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-600 text-[11px] text-white" aria-hidden="true">
                  ✓
                </span>
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-10">
            <BackLink />
          </div>
        </div>

        <aside className="h-fit rounded-2xl border border-line bg-white p-6 shadow-card lg:sticky lg:top-24">
          <h3 className="text-sm font-bold uppercase tracking-[0.12em] text-muted">Quick Facts</h3>
          <dl className="mt-5 divide-y divide-line text-sm">
            <div className="flex justify-between gap-4 py-3">
              <dt className="text-muted">Category</dt>
              <dd className="text-right font-semibold text-brand-900">{program.category}</dd>
            </div>
            <div className="flex justify-between gap-4 py-3">
              <dt className="text-muted">Duration</dt>
              <dd className="text-right font-semibold text-brand-900">{program.duration}</dd>
            </div>
            <div className="flex justify-between gap-4 py-3">
              <dt className="text-muted">Program ID</dt>
              <dd className="text-right font-semibold text-brand-900">#{program.id}</dd>
            </div>
          </dl>
          <Button to="/contact" className="mt-6 w-full">Apply / Inquire</Button>
        </aside>
      </Section>

      {/* Related programs */}
      <Section tone="surface">
        <SectionHeading eyebrow="Keep Exploring" title="Other Programs You May Like" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {relatedPrograms.map((p) => (
            <ProgramCard key={p.id} program={p} />
          ))}
        </div>
      </Section>
    </>
  );
}

export default ProgramDetails;
