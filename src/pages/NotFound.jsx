import { motion } from "framer-motion";
import Button from "../components/Button";
import Container from "../components/Container";

function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center bg-gradient-to-br from-white via-brand-50 to-brand-100">
      <Container className="py-16 text-center">
        <motion.p
          className="bg-gradient-to-br from-brand-500 to-brand-800 bg-clip-text text-8xl font-black leading-none tracking-tighter text-transparent sm:text-9xl"
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          404
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <h1 className="mt-6 text-2xl font-extrabold text-brand-900 sm:text-3xl">Page Not Found</h1>
          <p className="mx-auto mt-3 max-w-md text-muted">
            The page you&apos;re looking for doesn&apos;t exist or may have been moved.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button to="/">Back to Home</Button>
            <Button to="/programs" variant="outline">
              Explore Programs
            </Button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

export default NotFound;
