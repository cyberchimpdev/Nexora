import { motion } from "framer-motion";

const variants = {
  success: "bg-emerald-50 text-emerald-800 border-emerald-200",
  warning: "bg-amber-50 text-amber-800 border-amber-200",
  danger: "bg-rose-50 text-rose-800 border-rose-200",
  info: "bg-indigo-50 text-indigo-800 border-indigo-200",
  neutral: "bg-slate-50 text-slate-700 border-slate-200",
};

function Badge({ children, variant = "neutral" }) {
  return (
    <motion.span
      whileHover={{ scale: 1.05 }}
      className={`inline-flex items-center rounded-full border px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] transition ${variants[variant]}`}
    >
      {children}
    </motion.span>
  );
}

export default Badge;
