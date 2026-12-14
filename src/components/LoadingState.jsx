// Shown while an API request is in progress: a spinner message plus skeleton cards
// shaped like the real NoticeCard / EventCard so the layout does not jump.
function NoticeSkeleton() {
  return (
    <div className="flex h-full flex-col rounded-2xl border border-line bg-white p-6 shadow-card">
      <div className="mb-5 flex items-center justify-between">
        <div className="h-6 w-28 rounded-full bg-brand-100" />
        <div className="h-4 w-20 rounded bg-line" />
      </div>
      <div className="mb-2 h-5 w-11/12 rounded bg-brand-100" />
      <div className="mb-5 h-5 w-2/3 rounded bg-brand-100" />
      <div className="mb-2 h-3.5 w-full rounded bg-line" />
      <div className="mb-2 h-3.5 w-full rounded bg-line" />
      <div className="mb-6 h-3.5 w-3/4 rounded bg-line" />
      <div className="mt-auto h-4 w-24 rounded bg-brand-100" />
    </div>
  );
}

function EventSkeleton() {
  return (
    <div className="flex h-full gap-5 rounded-2xl border border-line bg-white p-5 shadow-card sm:p-6">
      <div className="h-20 w-16 shrink-0 rounded-xl bg-brand-100" />
      <div className="flex-1">
        <div className="mb-3 h-6 w-24 rounded-full bg-brand-100" />
        <div className="mb-3 h-5 w-3/4 rounded bg-brand-100" />
        <div className="mb-2 h-3.5 w-full rounded bg-line" />
        <div className="mb-4 h-3.5 w-5/6 rounded bg-line" />
        <div className="h-3.5 w-1/2 rounded bg-line" />
      </div>
    </div>
  );
}

function LoadingState({
  label = "Loading...",
  variant = "notice",
  count = 3,
  gridClassName = "grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8",
}) {
  const Skeleton = variant === "event" ? EventSkeleton : NoticeSkeleton;

  return (
    <div role="status" aria-live="polite">
      <p className="mb-6 flex items-center justify-center gap-3 text-sm font-semibold text-brand-700">
        <span
          className="h-5 w-5 animate-spin rounded-full border-[3px] border-brand-200 border-t-brand-600"
          aria-hidden="true"
        />
        {label}
      </p>
      <div className={`animate-pulse ${gridClassName}`} aria-hidden="true">
        {Array.from({ length: count }, (_, i) => (
          <Skeleton key={i} />
        ))}
      </div>
    </div>
  );
}

export default LoadingState;
