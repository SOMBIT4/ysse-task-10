import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import PageHeader from "../components/PageHeader";
import Section from "../components/Section";
import NoticeCard from "../components/NoticeCard";
import FilterBar from "../components/FilterBar";
import LoadingState from "../components/LoadingState";
import ErrorState from "../components/ErrorState";
import EmptyState from "../components/EmptyState";
import SampleNote from "../components/SampleNote";
import Badge from "../components/Badge";
import Button from "../components/Button";
import { noticeCategoryVariant, noticeStatusVariant } from "../data/navigation";
import { formatDate } from "../utils/formatDate";
import { useNotices } from "../hooks/useNotices";
import { useSearchFilter } from "../hooks/useSearchFilter";
import headerImg from "../assets/images/header-notices.jpg";

const selectClass =
  "rounded-full border border-line bg-white py-2 pl-4 pr-9 text-sm font-medium text-ink shadow-card transition hover:border-brand-300 focus:border-brand-500 focus:outline-none focus:ring-4 focus:ring-brand-500/15";

function Notices() {
  // Notices come from GET /notices (JSON Server) via the useNotices hook.
  const { notices, isLoading, error, retry } = useNotices();
  const [sortOrder, setSortOrder] = useState("newest");
  const {
    categories,
    activeCategory,
    setActiveCategory,
    search,
    setSearch,
    filteredItems,
    resetFilters,
  } = useSearchFilter(notices);
  // `notices` is already newest first, so "oldest" is simply the reverse (derived, not stored).
  const visibleNotices = sortOrder === "newest" ? filteredItems : [...filteredItems].reverse();

  const [searchParams, setSearchParams] = useSearchParams();

  // The open notice lives in the URL (?notice=3) so the Home page can link straight to it.
  const selectedId = searchParams.get("notice");
  const selectedNotice = notices.find((n) => String(n.id) === selectedId) ?? null;

  const openNotice = (notice) => setSearchParams({ notice: String(notice.id) });
  const closeNotice = () => setSearchParams({}, { replace: true });

  // Close the modal with Escape and stop the page scrolling behind it.
  useEffect(() => {
    if (!selectedNotice) return undefined;
    const onKey = (e) => e.key === "Escape" && setSearchParams({}, { replace: true });
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [selectedNotice, setSearchParams]);

  // Conditional rendering: loading → error → empty API result → filtered list / no matches.
  let content;
  if (isLoading) {
    content = <LoadingState label="Loading notices..." count={6} />;
  } else if (error) {
    content = (
      <ErrorState title="We couldn't load the notices" message={error.message} onRetry={retry} />
    );
  } else if (notices.length === 0) {
    content = (
      <EmptyState
        icon="📭"
        title="No notices available"
        message="There are no notices published at the moment. Please check back later."
        action={
          <Button onClick={retry} variant="outline" size="sm">
            Check again
          </Button>
        }
      />
    );
  } else {
    content = (
      <>
        <FilterBar
          categories={categories}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          search={search}
          onSearchChange={setSearch}
          searchLabel="Search notices"
          searchPlaceholder="Search notices by title or description..."
          categoryLabel="Filter notices by category"
          resultCount={visibleNotices.length}
        >
          <label className="flex items-center gap-2 text-sm text-muted">
            Sort
            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              className={selectClass}
            >
              <option value="newest">Newest first</option>
              <option value="oldest">Oldest first</option>
            </select>
          </label>
        </FilterBar>

        {visibleNotices.length > 0 ? (
          <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            <AnimatePresence mode="popLayout">
              {visibleNotices.map((notice) => (
                <motion.div
                  key={notice.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3 }}
                >
                  <NoticeCard notice={notice} onReadMore={openNotice} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <EmptyState
            icon="🔍"
            title="No matching notices"
            message="No notices match your search or selected category. Try a different keyword or category."
            action={
              <Button onClick={resetFilters} variant="outline" size="sm">
                Clear filters
              </Button>
            }
          />
        )}
      </>
    );
  }

  return (
    <>
      <PageHeader
        eyebrow="Notices"
        title="Announcements & Updates"
        description="Stay informed about YSSE's latest internships, events, workshops, and recruitment opportunities."
        image={headerImg}
        imageAlt="Students walking together on campus"
        reverse
      />

      <Section>
        <SampleNote>
          these notices are demonstration data served by a mock API. They are not official YSSE
          announcements.
        </SampleNote>
        {content}
      </Section>

      <AnimatePresence>
        {selectedNotice && (
          <motion.div
            className="fixed inset-0 z-[60] flex items-end justify-center bg-brand-950/50 p-0 backdrop-blur-sm sm:items-center sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeNotice}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="notice-dialog-title"
              className="relative max-h-[90vh] w-full overflow-y-auto rounded-t-3xl bg-white p-6 shadow-2xl sm:max-w-lg sm:rounded-3xl sm:p-8"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 40 }}
              transition={{ type: "spring", stiffness: 320, damping: 30 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={closeNotice}
                aria-label="Close notice"
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-brand-50 text-xl leading-none text-brand-800 transition hover:bg-brand-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-500/25"
              >
                ×
              </button>
              <div className="flex flex-wrap gap-2 pr-10">
                <Badge variant={noticeCategoryVariant[selectedNotice.category] ?? "brand"}>
                  {selectedNotice.category}
                </Badge>
                <Badge variant={noticeStatusVariant[selectedNotice.status] ?? "neutral"}>
                  {selectedNotice.status}
                </Badge>
              </div>
              <h3 id="notice-dialog-title" className="mt-4 pr-8 text-xl font-extrabold leading-snug text-brand-900 sm:text-2xl">
                {selectedNotice.title}
              </h3>
              <time dateTime={selectedNotice.date} className="mt-2 block text-sm font-medium text-muted">
                Published {formatDate(selectedNotice.date, "long")}
              </time>
              <p className="mt-5 leading-relaxed text-ink/80">{selectedNotice.details ?? selectedNotice.description}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button to="/contact" size="sm">
                  Ask a question
                </Button>
                <Button onClick={closeNotice} variant="ghost" size="sm">
                  Close
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default Notices;
