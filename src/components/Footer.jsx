import { Link } from "react-router-dom";
import logo from "../assets/images/ysse-logo.png";
import Container from "./Container";
import { navLinks } from "../data/navigation";

const programLinks = [
  { label: "Leadership", to: "/programs/1" },
  { label: "Digital Skills", to: "/programs/2" },
  { label: "Entrepreneurship", to: "/programs/3" },
  { label: "Career Readiness", to: "/programs/4" },
  { label: "Course Catalogue", to: "/courses" },
  { label: "Beginner Courses", to: "/courses?level=Beginner" },
];

// Placeholder social links — replace with official YSSE accounts when available.
const socials = [
  { label: "Facebook", short: "f", href: "https://facebook.com" },
  { label: "Instagram", short: "ig", href: "https://instagram.com" },
  { label: "LinkedIn", short: "in", href: "https://linkedin.com" },
  { label: "YouTube", short: "yt", href: "https://youtube.com" },
];

const headingClass = "mb-4 text-sm font-bold uppercase tracking-[0.12em] text-white";
const linkClass = "text-sm text-brand-100/80 transition-colors hover:text-white";

const year = new Date().getFullYear();

function Footer() {
  return (
    <footer className="bg-brand-950 text-brand-100">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8 lg:py-16">
        <div className="lg:col-span-4">
          <Link to="/" className="inline-flex items-center gap-3">
            <img src={logo} alt="" className="h-11 w-11 rounded-full bg-white object-contain p-1" />
            <span className="text-xl font-extrabold tracking-wide text-white">YSSE</span>
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-brand-100/80">
            Youth Stage for Skills &amp; Empowerment — equipping young people with the skills,
            mentorship, and opportunities to lead tomorrow.
          </p>
          <div className="mt-6 flex gap-3">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-xs font-bold uppercase text-white transition hover:border-brand-400 hover:bg-brand-600"
              >
                {social.short}
              </a>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2">
          <h3 className={headingClass}>Quick Links</h3>
          <ul className="space-y-2.5">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className={linkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h3 className={headingClass}>Programs &amp; Courses</h3>
          <ul className="space-y-2.5">
            {programLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className={linkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h3 className={headingClass}>Get in Touch</h3>
          <ul className="space-y-2.5 text-sm text-brand-100/80">
            <li>Dhaka, Bangladesh</li>
            <li>hello@ysse.org <span className="text-brand-300/70">(placeholder)</span></li>
            <li>+880 000-000000 <span className="text-brand-300/70">(placeholder)</span></li>
            <li>Mon – Fri, 9:00 AM – 5:00 PM</li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col items-center justify-between gap-2 py-5 text-center text-xs text-brand-100/60 sm:flex-row sm:text-left">
          <p>© {year} YSSE — Stage of Innovation. All rights reserved.</p>
          <p>Built with React &amp; Tailwind CSS.</p>
        </Container>
      </div>
    </footer>
  );
}

export default Footer;
