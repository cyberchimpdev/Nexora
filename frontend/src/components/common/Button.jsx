import { motion } from "framer-motion";

const variants = {
  primary:
    "border border-[#A7F36F]/40 bg-[#A7F36F] text-black shadow-sm hover:bg-white",
  secondary:
    "border border-[var(--border-soft)] bg-[var(--panel-soft)] text-[var(--text-primary)] shadow-sm hover:bg-[var(--panel)]",
  tertiary:
    "border border-[var(--border-soft)] bg-[var(--panel)] text-[var(--text-secondary)] shadow-sm hover:text-[var(--text-primary)]",
  danger:
    "border border-rose-500/25 bg-rose-500 text-white shadow-sm hover:bg-rose-600",
  accent:
    "border border-[#A7F36F]/40 bg-[#A7F36F] text-black shadow-sm hover:bg-white",
  ghost:
    "border border-transparent bg-transparent text-[var(--text-secondary)] hover:bg-[var(--panel-soft)] hover:text-[var(--text-primary)]",
};

const sizeClasses = {
  sm: "h-10 px-4 text-xs",
  md: "h-12 px-5 text-sm",
  lg: "h-14 px-6 text-base",
};

function Button({
  children,
  type = "button",
  variant = "primary",
  className = "",
  disabled = false,
  size = "md",
  ...props
}) {
  return (
    <motion.button
      whileHover={!disabled ? { y: -2 } : undefined}
      whileTap={!disabled ? { scale: 0.97 } : undefined}
      type={type}
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-2 rounded-2xl font-black transition duration-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-500/20 disabled:cursor-not-allowed disabled:opacity-60 ${sizeClasses[size]} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
}

export default Button;
