// Loading placeholders shaped like the real course card / details page, so layout does not jump.
export function CourseCardSkeleton() {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-card">
      <div className="aspect-[16/10] bg-brand-100" />
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-4 flex justify-between">
          <div className="h-4 w-24 rounded bg-brand-100" />
          <div className="h-4 w-20 rounded bg-line" />
        </div>
        <div className="mb-2 h-5 w-11/12 rounded bg-brand-100" />
        <div className="mb-4 h-5 w-2/3 rounded bg-brand-100" />
        <div className="mb-2 h-3.5 w-full rounded bg-line" />
        <div className="mb-5 h-3.5 w-4/5 rounded bg-line" />
        <div className="mb-5 flex gap-2">
          <div className="h-7 w-20 rounded-lg bg-line" />
          <div className="h-7 w-16 rounded-lg bg-line" />
        </div>
        <div className="mt-auto h-9 w-32 rounded-full bg-brand-100" />
      </div>
    </div>
  );
}

export function CourseGridSkeleton({ count = 6, label = "Loading courses..." }) {
  return (
    <div role="status" aria-live="polite">
      <p className="mb-6 flex items-center justify-center gap-3 text-sm font-semibold text-brand-700">
        <span
          className="h-5 w-5 animate-spin rounded-full border-[3px] border-brand-200 border-t-brand-600"
          aria-hidden="true"
        />
        {label}
      </p>
      <div className="grid animate-pulse gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7" aria-hidden="true">
        {Array.from({ length: count }, (_, i) => (
          <CourseCardSkeleton key={i} />
        ))}
      </div>
    </div>
  );
}

export function CourseDetailsSkeleton() {
  return (
    <div role="status" aria-live="polite" className="animate-pulse">
      <span className="sr-only">Loading course details...</span>
      <div className="bg-gradient-to-br from-white via-brand-50 to-brand-100">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-16">
          <div>
            <div className="mb-8 h-4 w-56 rounded bg-brand-100" />
            <div className="mb-4 flex gap-2">
              <div className="h-7 w-24 rounded-full bg-brand-100" />
              <div className="h-7 w-20 rounded-full bg-brand-100" />
            </div>
            <div className="mb-3 h-10 w-11/12 rounded bg-brand-200" />
            <div className="mb-6 h-10 w-2/3 rounded bg-brand-200" />
            <div className="mb-2 h-4 w-full rounded bg-brand-100" />
            <div className="mb-8 h-4 w-4/5 rounded bg-brand-100" />
            <div className="flex gap-3">
              <div className="h-12 w-40 rounded-full bg-brand-200" />
              <div className="h-12 w-40 rounded-full bg-brand-100" />
            </div>
          </div>
          <div className="aspect-[4/3] rounded-3xl bg-brand-100" />
        </div>
      </div>
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-3 lg:px-8">
        <div className="space-y-4 lg:col-span-2">
          <div className="h-7 w-48 rounded bg-brand-100" />
          <div className="h-4 w-full rounded bg-line" />
          <div className="h-4 w-full rounded bg-line" />
          <div className="h-4 w-3/4 rounded bg-line" />
        </div>
        <div className="h-80 rounded-2xl bg-white shadow-card" />
      </div>
    </div>
  );
}
