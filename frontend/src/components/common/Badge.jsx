import { motion } from "framer-motion";

const variants = {
  success: "border-emerald-500/20 bg-emerald-500/10 text-emerald-500",
  warning: "border-amber-500/20 bg-amber-500/10 text-amber-500",
  danger: "border-rose-500/20 bg-rose-500/10 text-rose-500",
  info: "border-indigo-500/20 bg-indigo-500/10 text-indigo-500",
  neutral:
    "border-[var(--border-soft)] bg-[var(--panel-soft)] text-[var(--text-secondary)]",
};

function Badge({ children, variant = "neutral", className = "" }) {
  return (
    <motion.span
      whileHover={{ scale: 1.04 }}
      className={`inline-flex w-fit items-center rounded-full border px-3 py-1.5 text-[11px] font-black uppercase tracking-[0.14em] transition ${variants[variant]} ${className}`}
    >
      {children}
    </motion.span>
  );
}

export default Badge;
