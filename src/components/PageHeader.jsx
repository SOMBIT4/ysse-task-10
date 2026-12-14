import { motion } from "framer-motion";
import Container from "./Container";

// Shared banner at the top of inner pages (About, Notices, Programs, Contact).
function PageHeader({ eyebrow, title, description, image, imageAlt, reverse = false }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-white via-brand-50 to-brand-100">
      <div
        className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-brand-300/30 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-32 -right-20 h-80 w-80 rounded-full bg-brand-500/15 blur-3xl"
        aria-hidden="true"
      />

      <Container className="relative grid items-center gap-10 py-14 sm:py-16 md:grid-cols-2 lg:gap-16 lg:py-20">
        <motion.div
          className={`text-center md:text-left ${reverse ? "md:order-2" : ""}`}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p className="mb-3 inline-flex rounded-full bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-brand-600 shadow-card">
            {eyebrow}
          </p>
          <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-brand-900 sm:text-4xl lg:text-5xl">
            {title}
          </h1>
          {description && (
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg md:mx-0">
              {description}
            </p>
          )}
        </motion.div>

        {image && (
          <motion.div
            className={`mx-auto w-full max-w-md md:max-w-none ${reverse ? "md:order-1" : ""}`}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="aspect-[16/10] overflow-hidden rounded-3xl border-4 border-white shadow-card-hover">
              <img src={image} alt={imageAlt || title} className="h-full w-full object-cover" />
            </div>
          </motion.div>
        )}
      </Container>
    </section>
  );
}

export default PageHeader;
