import { motion, AnimatePresence } from "framer-motion";
import CourseCard from "./CourseCard";

// Responsive, animated grid of CourseCards. Cards animate in with a short stagger and
// smoothly re-flow (layout animation) when filters add or remove courses.
function CourseGrid({ courses, compareIds, onToggleCompare, maxCompare = 3, className = "" }) {
  const compareFull = compareIds ? compareIds.length >= maxCompare : false;

  return (
    <motion.ul
      layout
      className={`grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7 ${className}`}
      aria-label="Courses"
    >
      <AnimatePresence mode="popLayout" initial={true}>
        {courses.map((course, index) => (
          <motion.li
            key={course.id}
            layout
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
              transition: { duration: 0.4, ease: "easeOut", delay: Math.min(index, 8) * 0.05 },
            }}
            exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.2 } }}
          >
            <CourseCard
              course={course}
              isCompared={compareIds?.includes(course.id) ?? false}
              onToggleCompare={onToggleCompare}
              compareDisabled={compareFull}
            />
          </motion.li>
        ))}
      </AnimatePresence>
    </motion.ul>
  );
}

export default CourseGrid;
