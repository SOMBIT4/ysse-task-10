import { AnimatePresence, motion } from "framer-motion";
import Icon from "./Icon";

// Inline validation message shown directly under a form field.
function FormError({ id, message }) {
  return (
    <AnimatePresence initial={false}>
      {message && (
        <motion.p
          id={id}
          key="error"
          initial={{ opacity: 0, height: 0, y: -4 }}
          animate={{ opacity: 1, height: "auto", y: 0 }}
          exit={{ opacity: 0, height: 0, y: -4 }}
          transition={{ duration: 0.2 }}
          className="flex items-start gap-1.5 overflow-hidden pt-1.5 text-xs font-medium text-red-600"
        >
          <Icon name="alert" className="mt-px h-3.5 w-3.5" />
          <span>{message}</span>
        </motion.p>
      )}
    </AnimatePresence>
  );
}

export default FormError;
