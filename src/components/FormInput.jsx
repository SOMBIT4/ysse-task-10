import { motion } from "framer-motion";
import Icon from "./Icon";
import FormError from "./FormError";

const base =
  "block w-full rounded-xl border bg-white text-sm text-ink shadow-sm transition placeholder:text-muted/60 focus:outline-none focus:ring-4 disabled:cursor-not-allowed disabled:bg-surface";
const ok = "border-line hover:border-brand-300 focus:border-brand-500 focus:ring-brand-500/15";
const bad = "border-red-400 bg-red-50/40 hover:border-red-500 focus:border-red-500 focus:ring-red-500/15";
const good = "border-brand-400 focus:border-brand-500 focus:ring-brand-500/15";

// Labelled, accessible form control used by the enrollment form.
// `as` = "input" | "select" | "textarea". Shows an icon, hint, character counter,
// a valid tick, and the field's validation error (FormError) underneath.
function FormInput({
  id,
  label,
  as = "input",
  icon,
  error,
  hint,
  required = false,
  optional = false,
  isValid = false,
  counter,
  className = "",
  children,
  ...controlProps
}) {
  const Control = as;
  const describedBy = (error ? `${id}-error` : hint ? `${id}-hint` : undefined) || undefined;
  const state = error ? bad : isValid ? good : ok;
  const padding = `${icon && as !== "textarea" ? "pl-11" : "pl-4"} pr-10 ${
    as === "textarea" ? "py-3 min-h-32 resize-y leading-relaxed" : "h-12"
  } ${as === "select" ? "appearance-none" : ""}`;

  const counterOver = counter && counter.current > counter.max;
  const counterUnder = counter && counter.min && counter.current > 0 && counter.current < counter.min;

  return (
    <div className={className}>
      <div className="mb-1.5 flex items-end justify-between gap-3">
        <label htmlFor={id} className="text-sm font-semibold text-brand-900">
          {label}
          {required && (
            <span className="ml-0.5 text-red-500" aria-hidden="true">
              *
            </span>
          )}
          {optional && <span className="ml-1.5 text-xs font-medium text-muted">(optional)</span>}
        </label>
        {counter && (
          <span
            className={`text-xs font-medium tabular-nums ${
              counterOver ? "text-red-600" : counterUnder ? "text-amber-600" : "text-muted"
            }`}
            aria-live="polite"
          >
            {counter.current}/{counter.max}
            {counter.min ? <span className="sr-only"> characters, minimum {counter.min}</span> : null}
          </span>
        )}
      </div>

      <div className="relative">
        {icon && as !== "textarea" && (
          <span
            className={`pointer-events-none absolute inset-y-0 left-4 flex items-center ${
              error ? "text-red-500" : "text-muted"
            }`}
          >
            <Icon name={icon} className="h-[18px] w-[18px]" />
          </span>
        )}
        <Control
          id={id}
          name={id}
          required={required}
          aria-required={required || undefined}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          className={`${base} ${state} ${padding}`}
          {...controlProps}
        >
          {children}
        </Control>
        {as === "select" && (
          <Icon
            name="chevronDown"
            className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
          />
        )}
        {as !== "select" && isValid && !error && (
          <motion.span
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className={`pointer-events-none absolute right-3.5 flex h-5 w-5 items-center justify-center rounded-full bg-brand-500 text-white ${
              as === "textarea" ? "top-3" : "top-1/2 -translate-y-1/2"
            }`}
            aria-hidden="true"
          >
            <Icon name="check" className="h-3 w-3" strokeWidth={3} />
          </motion.span>
        )}
      </div>

      {counter?.min ? (
        <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-line" aria-hidden="true">
          <motion.div
            className={`h-full rounded-full ${
              counterOver ? "bg-red-500" : counter.current >= counter.min ? "bg-brand-500" : "bg-amber-400"
            }`}
            animate={{ width: `${Math.min(100, (counter.current / counter.min) * 100)}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      ) : null}

      {hint && !error && (
        <p id={`${id}-hint`} className="pt-1.5 text-xs text-muted">
          {hint}
        </p>
      )}
      <FormError id={`${id}-error`} message={error} />
    </div>
  );
}

export default FormInput;
