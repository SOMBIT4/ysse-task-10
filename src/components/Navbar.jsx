import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import logo from "../assets/images/ysse-logo.png";
import Container from "./Container";
import Button from "./Button";
import { navLinks } from "../data/navigation";

const desktopLinkClass = ({ isActive }) =>
  `rounded-full px-3.5 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-500/20 ${
    isActive
      ? "bg-brand-600 text-white shadow-card"
      : "text-ink hover:bg-brand-50 hover:text-brand-700"
  }`;

const mobileLinkClass = ({ isActive }) =>
  `flex items-center justify-between rounded-xl px-4 py-3 text-base font-semibold transition-colors ${
    isActive ? "bg-brand-600 text-white" : "text-ink hover:bg-brand-50 hover:text-brand-700"
  }`;

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  // The menu remembers which page it was opened on, so it closes automatically
  // as soon as the route changes.
  const [openOnPath, setOpenOnPath] = useState(null);
  const menuOpen = openOnPath === pathname;
  const setMenuOpen = (open) => setOpenOnPath(open ? pathname : null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close the mobile menu with the Escape key.
  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (e) => e.key === "Escape" && setOpenOnPath(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <header
      className={`sticky top-0 z-50 border-b bg-white/85 backdrop-blur-md transition-shadow duration-300 ${
        scrolled || menuOpen ? "border-line shadow-card" : "border-transparent"
      }`}
    >
      <Container className="flex h-16 items-center justify-between gap-4 lg:h-[72px]">
        <NavLink to="/" className="flex shrink-0 items-center gap-2.5" aria-label="YSSE home">
          <img src={logo} alt="" className="h-9 w-9 object-contain lg:h-10 lg:w-10" />
          <span className="flex flex-col leading-tight">
            <span className="text-lg font-extrabold tracking-wide text-brand-900">YSSE</span>
            <span className="hidden text-[10px] font-semibold uppercase tracking-[0.12em] text-muted sm:block">
              Stage of Innovation
            </span>
          </span>
        </NavLink>

        <nav aria-label="Main navigation" className="hidden items-center gap-0.5 lg:flex xl:gap-1">
          {navLinks.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.to === "/"} className={desktopLinkClass}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden xl:block">
          <Button to="/contact" size="sm">
            Get Involved
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          className="relative flex h-10 w-10 items-center justify-center rounded-full text-brand-900 transition hover:bg-brand-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-500/20 lg:hidden"
        >
          <span className="sr-only">Menu</span>
          <span
            className={`absolute h-0.5 w-5 rounded bg-current transition duration-300 ${
              menuOpen ? "rotate-45" : "-translate-y-1.5"
            }`}
          />
          <span
            className={`absolute h-0.5 w-5 rounded bg-current transition duration-300 ${
              menuOpen ? "opacity-0" : "opacity-100"
            }`}
          />
          <span
            className={`absolute h-0.5 w-5 rounded bg-current transition duration-300 ${
              menuOpen ? "-rotate-45" : "translate-y-1.5"
            }`}
          />
        </button>
      </Container>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile navigation"
            className="overflow-hidden border-t border-line bg-white lg:hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
          >
            <Container className="flex flex-col gap-1 py-4">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === "/"}
                  onClick={() => setMenuOpen(false)}
                  className={mobileLinkClass}
                >
                  {link.label}
                  <span aria-hidden="true">&rarr;</span>
                </NavLink>
              ))}
              <Button to="/contact" className="mt-3 w-full">
                Get Involved
              </Button>
            </Container>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Navbar;
