// Small disclaimer so sample API data is never mistaken for official YSSE information.
function SampleNote({ children, className = "mb-8" }) {
  return (
    <p
      className={`flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs leading-relaxed text-amber-900 sm:text-sm ${className}`}
    >
      <span aria-hidden="true">ℹ️</span>
      <span>
        <strong className="font-semibold">Sample content:</strong> {children}
      </span>
    </p>
  );
}

export default SampleNote;
