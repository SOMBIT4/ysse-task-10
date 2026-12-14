import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PageHeader from "../components/PageHeader";
import Section from "../components/Section";
import EventCard from "../components/EventCard";
import FilterBar from "../components/FilterBar";
import LoadingState from "../components/LoadingState";
import ErrorState from "../components/ErrorState";
import EmptyState from "../components/EmptyState";
import SampleNote from "../components/SampleNote";
import Button from "../components/Button";
import { useEvents } from "../hooks/useEvents";
import headerImg from "../assets/images/hero-2.jpg";

const timeframes = [
  { value: "all", label: "All" },
  { value: "upcoming", label: "Upcoming" },
  { value: "past", label: "Past" },
];

// One titled group of events ("Upcoming events" / "Past events") with its own empty message.
function EventGroup({ title, events, emptyTitle, emptyMessage }) {
  return (
    <div>
      <h2 className="mb-5 flex items-center gap-3 text-xl font-extrabold text-brand-900 sm:text-2xl">
        {title}
        <span className="rounded-full bg-brand-100 px-2.5 py-0.5 text-sm font-bold text-brand-700">
          {events.length}
        </span>
      </h2>
      {events.length > 0 ? (
        <motion.div layout className="grid gap-5 lg:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {events.map((event) => (
              <motion.div
                key={event.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
              >
                <EventCard event={event} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <EmptyState icon="📅" title={emptyTitle} message={emptyMessage} headingLevel="h3" />
      )}
    </div>
  );
}

function Events() {
  // Events come from GET /events (JSON Server) via the useEvents hook.
  const { events, upcomingEvents, pastEvents, isLoading, error, retry } = useEvents();
  const [activeCategory, setActiveCategory] = useState("All");
  const [timeframe, setTimeframe] = useState("all");

  const categories = useMemo(() => ["All", ...new Set(events.map((e) => e.category))], [events]);

  // Filtered lists are derived from the fetched data on every render — no extra state needed.
  const matchesCategory = (event) => activeCategory === "All" || event.category === activeCategory;
  const showUpcoming = timeframe !== "past";
  const showPast = timeframe !== "upcoming";
  const filteredUpcoming = showUpcoming ? upcomingEvents.filter(matchesCategory) : [];
  const filteredPast = showPast ? pastEvents.filter(matchesCategory) : [];
  const resultCount = filteredUpcoming.length + filteredPast.length;
  const isFiltered = activeCategory !== "All" || timeframe !== "all";

  const resetFilters = () => {
    setActiveCategory("All");
    setTimeframe("all");
  };

  let content;
  if (isLoading) {
    content = (
      <LoadingState
        label="Loading events..."
        variant="event"
        count={4}
        gridClassName="grid gap-5 lg:grid-cols-2"
      />
    );
  } else if (error) {
    content = (
      <ErrorState title="We couldn't load the events" message={error.message} onRetry={retry} />
    );
  } else if (events.length === 0) {
    content = (
      <EmptyState
        icon="🗓️"
        title="No events available"
        message="There are no events scheduled or recorded at the moment. Please check back later."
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
          categoryLabel="Filter events by category"
          resultCount={resultCount}
        >
          <div
            role="group"
            aria-label="Filter events by date"
            className="inline-flex rounded-full border border-line bg-white p-1 shadow-card"
          >
            {timeframes.map((option) => {
              const isActive = timeframe === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setTimeframe(option.value)}
                  aria-pressed={isActive}
                  className={`rounded-full px-4 py-1.5 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-500/20 ${
                    isActive ? "bg-brand-600 text-white" : "text-muted hover:text-brand-700"
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
          <Button onClick={resetFilters} variant="ghost" size="sm" disabled={!isFiltered}>
            Reset filters
          </Button>
        </FilterBar>

        {resultCount === 0 && isFiltered ? (
          <EmptyState
            icon="🔍"
            title="No events match your filters"
            message="Try a different category or date filter, or reset the filters to see every event."
            action={
              <Button onClick={resetFilters} variant="outline" size="sm">
                Reset filters
              </Button>
            }
          />
        ) : (
          <div className="space-y-14">
            {showUpcoming && (
              <EventGroup
                title="Upcoming events"
                events={filteredUpcoming}
                emptyTitle="No upcoming events"
                emptyMessage={
                  activeCategory === "All"
                    ? "There are no upcoming events right now. New events will appear here once they are announced."
                    : `There are no upcoming ${activeCategory} events right now.`
                }
              />
            )}
            {showPast && (
              <EventGroup
                title="Past events"
                events={filteredPast}
                emptyTitle="No past events"
                emptyMessage="Past events will be listed here after they take place."
              />
            )}
          </div>
        )}
      </>
    );
  }

  return (
    <>
      <PageHeader
        eyebrow="Events"
        title="Events & Activities"
        description="Browse upcoming YSSE summits, workshops, and learning sessions — and look back at past events."
        image={headerImg}
        imageAlt="Students engaged in a YSSE learning session"
      />

      <Section>
        <SampleNote>
          these events are fictional demonstration data served by a mock API. Dates, times, and
          venues are placeholders, not confirmed YSSE events.
        </SampleNote>
        {content}
      </Section>
    </>
  );
}

export default Events;
