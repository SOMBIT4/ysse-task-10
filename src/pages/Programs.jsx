import { motion, AnimatePresence } from "framer-motion";
import PageHeader from "../components/PageHeader";
import Section from "../components/Section";
import ProgramCard from "../components/ProgramCard";
import FilterBar from "../components/FilterBar";
import EmptyState from "../components/EmptyState";
import Button from "../components/Button";
import { programs } from "../data/programs";
import { useSearchFilter } from "../hooks/useSearchFilter";
import headerImg from "../assets/images/header-programs.jpg";

function Programs() {
  const {
    categories,
    activeCategory,
    setActiveCategory,
    search,
    setSearch,
    filteredItems: filteredPrograms,
    resetFilters,
  } = useSearchFilter(programs);

  return (
    <>
      <PageHeader
        eyebrow="Programs"
        title="Programs & Activities"
        description="Discover the training, mentorship, and community programs YSSE offers to help youth thrive."
        image={headerImg}
        imageAlt="Group of energetic young students outdoors"
      />

      <Section tone="surface">
        <FilterBar
          categories={categories}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          search={search}
          onSearchChange={setSearch}
          searchLabel="Search programs"
          searchPlaceholder="Search programs..."
          resultCount={filteredPrograms.length}
        />

        {filteredPrograms.length > 0 ? (
          <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            <AnimatePresence mode="popLayout">
              {filteredPrograms.map((program) => (
                <motion.div
                  key={program.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3 }}
                >
                  <ProgramCard program={program} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <EmptyState
            title="No programs found"
            message="No programs match your search or selected category. Try another keyword or view all programs."
            action={
              <Button onClick={resetFilters} variant="outline" size="sm">
                Show all programs
              </Button>
            }
          />
        )}
      </Section>
    </>
  );
}

export default Programs;
