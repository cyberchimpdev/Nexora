import { motion } from "framer-motion";

const variants = {
  primary:
    "bg-[#07120D] text-[#A7F36F] shadow-sm hover:bg-black hover:text-[#D6FFB8]",
  secondary:
    "border border-slate-200 bg-white text-slate-950 shadow-sm hover:border-slate-300 hover:bg-slate-50",
  tertiary:
    "border border-slate-200 bg-slate-100 text-slate-700 shadow-sm hover:bg-slate-200",
  danger:
    "bg-rose-600 text-white shadow-sm hover:bg-rose-700",
  accent:
    "bg-[#A7F36F] text-black shadow-sm hover:bg-[#8EEA5A]",
  ghost:
    "bg-transparent text-slate-700 hover:bg-slate-100 hover:text-slate-900",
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
  const sizeClasses = {
    sm: "h-10 px-4 text-xs",
    md: "h-12 px-5 text-sm",
    lg: "h-14 px-6 text-base",
  };

  return (
    <motion.button
      whileHover={!disabled ? { y: -2 } : {}}
      whileTap={!disabled ? { scale: 0.97 } : {}}
      type={type}
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-2 rounded-2xl font-semibold transition duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300 focus-visible:ring-offset-2 focus-visible:ring-offset-white disabled:cursor-not-allowed disabled:opacity-60 ${sizeClasses[size]} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
}

export default Button;
