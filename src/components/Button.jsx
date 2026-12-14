import { Link } from "react-router-dom";

const base =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold " +
  "transition duration-200 ease-out hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] " +
  "focus-visible:outline-none focus-visible:ring-4 disabled:pointer-events-none disabled:opacity-60";

const variants = {
  primary:
    "bg-brand-600 text-white shadow-card hover:bg-brand-700 hover:shadow-card-hover focus-visible:ring-brand-500/30",
  outline:
    "border-2 border-brand-600 text-brand-700 hover:bg-brand-600 hover:text-white focus-visible:ring-brand-500/30",
  ghost: "text-brand-700 hover:bg-brand-50 focus-visible:ring-brand-500/30",
  light:
    "bg-white text-brand-700 shadow-card hover:bg-brand-50 hover:shadow-card-hover focus-visible:ring-white/40",
  "outline-light":
    "border-2 border-white/70 text-white hover:bg-white hover:text-brand-700 focus-visible:ring-white/40",
};

const sizes = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-sm sm:text-base",
  lg: "px-8 py-3.5 text-base",
};

// Reusable button: renders a router <Link>, an external <a>, or a <button>.
function Button({
  children,
  to,
  href,
  onClick,
  type = "button",
  variant = "primary",
  size = "md",
  className = "",
  ...rest
}) {
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} target="_blank" rel="noreferrer" {...rest}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={classes} onClick={onClick} {...rest}>
      {children}
    </button>
  );
}

export default Button;
