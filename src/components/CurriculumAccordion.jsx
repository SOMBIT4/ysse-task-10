import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Icon from "./Icon";

// Expandable list of curriculum modules. The first module starts open.
function CurriculumAccordion({ modules }) {
  const [openSet, setOpenSet] = useState(() => new Set([0]));
  const allOpen = openSet.size === modules.length;

  const toggle = (index) =>
    setOpenSet((prev) => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });

  const toggleAll = () => setOpenSet(allOpen ? new Set() : new Set(modules.map((_, i) => i)));

  return (
    <div>
      <div className="mb-4 flex items-center justify-between gap-4">
        <p className="text-sm text-muted">
          <span className="font-semibold text-ink">{modules.length} modules</span> · structured, step-by-step learning
        </p>
        <button
          type="button"
          onClick={toggleAll}
          className="rounded-full px-3 py-1.5 text-sm font-semibold text-brand-700 transition hover:bg-brand-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-500/20"
        >
          {allOpen ? "Collapse all" : "Expand all"}
        </button>
      </div>

      <ol className="space-y-3">
        {modules.map((module, index) => {
          const open = openSet.has(index);
          const panelId = `module-panel-${index}`;
          const buttonId = `module-button-${index}`;
          // Supports both plain strings and { title, summary } objects.
          const title = typeof module === "string" ? module : module.title;
          const summary = typeof module === "string" ? null : module.summary;

          return (
            <li
              key={title}
              className={`overflow-hidden rounded-2xl border bg-white transition-colors ${
                open ? "border-brand-200 shadow-card" : "border-line"
              }`}
            >
              <h3>
                <button
                  id={buttonId}
                  type="button"
                  onClick={() => toggle(index)}
                  aria-expanded={open}
                  aria-controls={panelId}
                  className="flex w-full items-center gap-4 px-4 py-4 text-left transition hover:bg-brand-50/60 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-brand-500/20 sm:px-5"
                >
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-sm font-bold transition-colors ${
                      open ? "bg-brand-600 text-white" : "bg-brand-50 text-brand-700"
                    }`}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="flex-1">
                    <span className="block text-[11px] font-bold uppercase tracking-[0.1em] text-muted">
                      Module {index + 1}
                    </span>
                    <span className="block font-bold text-brand-900">{title}</span>
                  </span>
                  <motion.span
                    animate={{ rotate: open ? 180 : 0 }}
                    transition={{ duration: 0.25 }}
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-surface text-muted"
                  >
                    <Icon name="chevronDown" className="h-4 w-4" />
                  </motion.span>
                </button>
              </h3>
              <AnimatePresence initial={false}>
                {open && (
                  <motion.div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.28, ease: "easeInOut" }}
                  >
                    <p className="border-t border-line px-4 py-4 pl-[4.25rem] text-sm leading-relaxed text-muted sm:px-5 sm:pl-[4.5rem]">
                      {summary ?? "Detailed lessons for this module will be shared with enrolled learners."}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export default CurriculumAccordion;
