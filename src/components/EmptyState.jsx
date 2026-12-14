// Friendly placeholder shown when a list has nothing to display.
function EmptyState({ icon = "🔍", title, message, action, headingLevel = "h3" }) {
  const Heading = headingLevel;
  return (
    <div className="mx-auto flex max-w-md flex-col items-center rounded-2xl border border-dashed border-brand-200 bg-brand-50/60 px-6 py-12 text-center">
      <div
        className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-white text-2xl shadow-card"
        aria-hidden="true"
      >
        {icon}
      </div>
      <Heading className="text-lg font-bold text-brand-900">{title}</Heading>
      {message && <p className="mt-2 text-sm leading-relaxed text-muted">{message}</p>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}

export default EmptyState;
