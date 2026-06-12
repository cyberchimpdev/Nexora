import { motion } from "framer-motion";

function Select({ label, error, children, className = "", helper, ...props }) {
  return (
    <motion.label
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      className="block"
    >
      {label && (
        <span className="mb-2 block text-sm font-black text-[var(--text-primary)]">
          {label}
        </span>
      )}

      <motion.select
        whileFocus={{ scale: 1.01 }}
        aria-invalid={Boolean(error)}
        className={`
          h-12
          w-full
          appearance-none
          rounded-2xl
          border
          bg-[var(--panel)]
          px-4
          text-sm
          font-medium
          text-[var(--text-primary)]
          shadow-sm
          outline-none
          transition
          focus:ring-4
          ${
            error
              ? "border-rose-500 focus:border-rose-500 focus:ring-rose-500/10"
              : "border-[var(--border-soft)] focus:border-emerald-500 focus:ring-emerald-500/10"
          }
          ${className}
        `}
        {...props}
      >
        {children}
      </motion.select>

      {!error && helper && (
        <p className="mt-2 text-xs font-medium text-[var(--text-secondary)]">
          {helper}
        </p>
      )}

      {error && (
        <motion.p
          initial={{ opacity: 0, y: -2 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-2 text-xs font-bold text-rose-500"
        >
          {error}
        </motion.p>
      )}
    </motion.label>
  );
}

export default Select;
