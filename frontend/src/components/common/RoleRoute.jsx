import { Loader2 } from "lucide-react";
import { Navigate } from "react-router-dom";
import { motion } from "framer-motion";

import useAuth from "../../hooks/useAuth";
import logo from "../../assets/logo.png";

function RoleRoute({ allowedRole, children }) {
  const { user, booting } = useAuth();

  if (booting) {
    return (
      <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[var(--surface)] px-4">
        <div className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#A7F36F]/10 blur-[120px]" />

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="relative w-full max-w-sm rounded-[2rem] border border-[var(--border-soft)] bg-[var(--panel)]/90 p-8 text-center shadow-[var(--shadow-soft)] backdrop-blur-xl"
        >
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="mx-auto flex h-20 w-20 items-center justify-center rounded-[1.5rem] border border-[var(--border-soft)] bg-white"
          >
            <img src={logo} alt="Nexora" className="h-14 w-14 object-contain" />
          </motion.div>

          <h2 className="mt-6 font-display text-2xl font-black tracking-[-0.05em] text-[var(--text-primary)]">
            Checking access
          </h2>

          <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">
            Verifying your workspace role before opening Nexora.
          </p>

          <div className="mt-6 flex items-center justify-center gap-3">
            <Loader2 size={18} className="animate-spin text-[#A7F36F]" />
            <span className="text-sm font-semibold text-[var(--text-primary)]">
              Please wait...
            </span>
          </div>
        </motion.div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (user.role !== allowedRole) {
    const fallback =
      user.role === "investor"
        ? "/investor/dashboard"
        : "/entrepreneur/dashboard";

    return <Navigate to={fallback} replace />;
  }

  return children;
}

export default RoleRoute;
