import { useMemo } from "react";
import { useFetch } from "./useFetch";
import { getEvents } from "../services/api";
import { todayISO } from "../utils/formatDate";

// Fetches events from GET /events.
// Upcoming vs past is worked out from each event's date (not stored in the data),
// so an event automatically moves to "Past" once its date has gone by.
export function useEvents() {
  const { data, isLoading, error, retry } = useFetch(getEvents);

  const events = useMemo(() => {
    const today = todayISO();
    return data.map((event) => ({ ...event, isUpcoming: event.date >= today }));
  }, [data]);

  // Upcoming: soonest first. Past: most recent first.
  const upcomingEvents = useMemo(
    () => events.filter((e) => e.isUpcoming).sort((a, b) => a.date.localeCompare(b.date)),
    [events],
  );
  const pastEvents = useMemo(
    () => events.filter((e) => !e.isUpcoming).sort((a, b) => b.date.localeCompare(a.date)),
    [events],
  );

  return { events, upcomingEvents, pastEvents, isLoading, error, retry };
}
