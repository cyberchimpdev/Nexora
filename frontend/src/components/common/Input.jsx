import { motion } from "framer-motion";

function Input({ label, error, className = "", start, end, helper, ...props }) {
  return (
    <motion.label
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      className="block"
    >
      {label && (
        <span className="mb-2 block text-sm font-semibold text-slate-700">
          {label}
        </span>
      )}

      <div className={`relative flex items-center ${error ? "ring-1 ring-rose-50" : ""}`}>
        {start && <div className="mr-2">{start}</div>}

        <motion.input
          whileFocus={{ scale: 1.01 }}
          className={`input-base bg-white shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300 focus-visible:ring-offset-2 focus-visible:ring-offset-white ${
            error
              ? "border-rose-400 focus:border-rose-500 focus:ring-rose-500/10"
              : "focus:border-emerald-500 focus:ring-emerald-500/10"
          } ${className}`}
          aria-invalid={!!error}
          {...props}
        />

        {end && <div className="ml-2">{end}</div>}
      </div>

      {helper && !error && (
        <p className="mt-2 text-xs text-slate-500">{helper}</p>
      )}

      {error ? (
        <motion.p
          initial={{ opacity: 0, y: -2 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-2 text-xs font-semibold text-rose-600"
        >
          {error}
        </motion.p>
      ) : null}
    </motion.label>
  );
}

export default Input;
