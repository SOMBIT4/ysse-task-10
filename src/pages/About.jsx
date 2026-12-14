import PageHeader from "../components/PageHeader";
import Section from "../components/Section";
import SectionHeading from "../components/SectionHeading";
import Reveal from "../components/Reveal";
import Button from "../components/Button";
import Container from "../components/Container";
import headerImg from "../assets/images/header-about.jpg";
import heroImg2 from "../assets/images/hero-2.jpg";

const values = ["Youth-led innovation", "Inclusive opportunity", "Learning by doing"];

const activities = [
  {
    title: "Skills Training",
    description:
      "Hands-on workshops covering digital literacy, leadership, and professional skills for young people.",
    icon: "🎓",
  },
  {
    title: "Mentorship Programs",
    description:
      "Pairing youth with experienced mentors across industries to guide their personal and career growth.",
    icon: "🤝",
  },
  {
    title: "Community Outreach",
    description:
      "Organising volunteer drives and outreach initiatives that create real impact in local communities.",
    icon: "🌍",
  },
  {
    title: "Events & Showcases",
    description:
      "Summits, pitch days, and networking sessions where young people present ideas and meet partners.",
    icon: "🎤",
  },
];

// Official figures have not been published yet — these are clearly marked placeholders.
const impactStats = [
  { label: "Programs Delivered", icon: "📚" },
  { label: "Youth Engaged", icon: "🙋" },
  { label: "Partner Organisations", icon: "🏢" },
  { label: "Volunteer Hours", icon: "⏱" },
];

const involvementOptions = [
  {
    title: "Join a Program",
    text: "Enrol in a training, mentorship, or accelerator program that matches your goals.",
    to: "/programs",
    cta: "Browse programs",
  },
  {
    title: "Volunteer With Us",
    text: "Support outreach drives, events, and community projects alongside other young people.",
    to: "/notices",
    cta: "See open calls",
  },
  {
    title: "Partner or Mentor",
    text: "Organisations and professionals can share expertise, resources, or opportunities.",
    to: "/contact",
    cta: "Contact the team",
  },
];

function About() {
  return (
    <>
      <PageHeader
        eyebrow="About YSSE"
        title="Stage of Innovation for Youth"
        description="Learn about our mission, our work, and the impact we hope to create for young people."
        image={headerImg}
        imageAlt="Group of young YSSE community members smiling together"
      />

      {/* Introduction */}
      <Section containerClassName="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal className="order-2 lg:order-1">
          <div className="aspect-[4/3] overflow-hidden rounded-3xl shadow-card-hover">
            <img src={heroImg2} alt="Young people collaborating in a YSSE session" className="h-full w-full object-cover" />
          </div>
        </Reveal>
        <Reveal className="order-1 lg:order-2">
          <SectionHeading align="left" eyebrow="Introduction" title="Who We Are" className="mb-6!" />
          <div className="space-y-4 text-base leading-relaxed text-muted sm:text-lg">
            <p>
              YSSE — Youth Stage for Skills &amp; Empowerment — is an organisation dedicated to
              helping young people discover their potential.
            </p>
            <p>
              Through structured programs, mentorship, and community engagement, we create a stage
              where youth can innovate, lead, and grow into confident contributors to society.
            </p>
          </div>
          <ul className="mt-8 flex flex-wrap gap-2">
            {values.map((value) => (
              <li key={value} className="rounded-full bg-brand-50 px-4 py-2 text-sm font-semibold text-brand-700 ring-1 ring-inset ring-brand-200">
                {value}
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>

      {/* Mission & Vision */}
      <Section tone="tint" containerClassName="grid gap-6 md:grid-cols-2 lg:gap-8">
        <Reveal>
          <article className="h-full rounded-3xl border border-line bg-white p-8 shadow-card sm:p-10">
            <span className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-100 text-2xl" aria-hidden="true">
              🎯
            </span>
            <h2 className="text-2xl font-extrabold text-brand-900">Our Mission</h2>
            <p className="mt-4 leading-relaxed text-muted">
              To equip young people with practical skills, mentorship, and opportunities that
              empower them to lead meaningful change in their communities and careers.
            </p>
          </article>
        </Reveal>
        <Reveal delay={0.08}>
          <article className="h-full rounded-3xl bg-brand-700 p-8 text-white shadow-card-hover sm:p-10">
            <span className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 text-2xl" aria-hidden="true">
              🔭
            </span>
            <h2 className="text-2xl font-extrabold">Our Vision</h2>
            <p className="mt-4 leading-relaxed text-brand-50/90">
              A generation of empowered, innovative, and socially responsible youth leaders driving
              positive change across the region.
            </p>
          </article>
        </Reveal>
      </Section>

      {/* What We Do */}
      <Section>
        <SectionHeading
          eyebrow="What We Do"
          title="Our Core Activities"
          subtitle="Everything we do is designed to give young people practical experience and real opportunities."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {activities.map((activity, index) => (
            <Reveal key={activity.title} delay={index * 0.06}>
              <article className="group h-full rounded-2xl border border-line bg-white p-6 shadow-card transition duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-card-hover">
                <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-2xl transition group-hover:bg-brand-100" aria-hidden="true">
                  {activity.icon}
                </span>
                <h3 className="text-lg font-bold text-brand-900">{activity.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{activity.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Impact & Achievements */}
      <Section tone="tint">
        <SectionHeading
          eyebrow="Our Impact"
          title="Impact & Achievements"
          subtitle="Verified official figures have not been published yet. The values below are placeholders and will be updated with confirmed data."
        />
        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {impactStats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center rounded-2xl border border-dashed border-brand-300 bg-white px-4 py-8 text-center"
            >
              <span className="text-2xl" aria-hidden="true">{stat.icon}</span>
              <p className="mt-3 text-3xl font-extrabold text-brand-300" aria-label="Placeholder value">
                —
              </p>
              <p className="mt-1 text-sm font-semibold text-brand-900">{stat.label}</p>
              <span className="mt-3 rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-amber-700 ring-1 ring-inset ring-amber-200">
                Placeholder
              </span>
            </div>
          ))}
        </div>
      </Section>

      {/* Get Involved */}
      <section className="bg-brand-900 py-16 text-white sm:py-20 lg:py-24">
        <Container>
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-brand-300">
              Get Involved
            </p>
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              Want to Be Part of YSSE?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-brand-100/80 sm:text-lg">
              There are several ways to join the YSSE community — choose the one that suits you.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {involvementOptions.map((option, index) => (
              <Reveal key={option.title} delay={index * 0.08}>
                <article className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:border-brand-400/50 hover:bg-white/10 sm:p-8">
                  <span className="mb-4 text-sm font-bold text-brand-300">0{index + 1}</span>
                  <h3 className="text-xl font-bold">{option.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-brand-100/80">{option.text}</p>
                  <Button to={option.to} variant="outline-light" size="sm" className="mt-6 self-start">
                    {option.cta} <span aria-hidden="true">&rarr;</span>
                  </Button>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}

export default About;
