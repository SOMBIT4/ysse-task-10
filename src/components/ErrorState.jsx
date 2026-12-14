import Button from "./Button";

// Shown when an API request fails. Keeps the page from going blank and lets the user retry.
function ErrorState({
  title = "Something went wrong",
  message = "We couldn't load this content. Please try again.",
  onRetry,
}) {
  return (
    <div
      role="alert"
      className="mx-auto flex max-w-md flex-col items-center rounded-2xl border border-rose-200 bg-rose-50 px-6 py-12 text-center"
    >
      <div
        className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-white text-2xl shadow-card"
        aria-hidden="true"
      >
        ⚠️
      </div>
      <h3 className="text-lg font-bold text-rose-900">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-rose-800/80">{message}</p>
      {onRetry && (
        <Button onClick={onRetry} size="sm" className="mt-6">
          <span aria-hidden="true">↻</span> Retry
        </Button>
      )}
    </div>
  );
}

export default ErrorState;
