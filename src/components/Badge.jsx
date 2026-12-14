const variants = {
  brand: "bg-brand-100 text-brand-700 ring-brand-200",
  neutral: "bg-white text-muted ring-line",
  amber: "bg-amber-50 text-amber-800 ring-amber-200",
  sky: "bg-sky-50 text-sky-800 ring-sky-200",
  violet: "bg-violet-50 text-violet-800 ring-violet-200",
  rose: "bg-rose-50 text-rose-800 ring-rose-200",
};

// Small pill used for categories and tags.
function Badge({ children, variant = "brand", className = "" }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
}

export default Badge;
