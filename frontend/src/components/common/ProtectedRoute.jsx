import { Loader2 } from "lucide-react";
import { Navigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";

import useAuth from "../../hooks/useAuth";
import logo from "../../assets/logo.png";

function ProtectedRoute({ children }) {
  const { isAuthenticated, booting } = useAuth();
  const location = useLocation();

  if (booting) {
    return (
      <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[var(--surface)] px-4">
        {/* Background Glow */}
        <div className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#A7F36F]/10 blur-[120px]" />

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="relative w-full max-w-sm rounded-[2rem] border border-[var(--border-soft)] bg-[var(--panel)]/90 p-8 text-center shadow-[var(--shadow-soft)] backdrop-blur-xl"
        >
          {/* Logo */}
          <motion.div
            animate={{
              y: [0, -6, 0],
            }}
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
            Nexora
          </h2>

          <p className="mt-1 text-xs font-bold uppercase tracking-[0.18em] text-[var(--text-secondary)]">
            Startup Intelligence Platform
          </p>

          <div className="mt-6 flex items-center justify-center gap-3">
            <Loader2 size={18} className="animate-spin text-[#A7F36F]" />

            <span className="text-sm font-semibold text-[var(--text-primary)]">
              Loading workspace...
            </span>
          </div>

          <p className="mt-3 text-xs leading-6 text-[var(--text-secondary)]">
            Preparing your dashboard, conversations, startup concepts, and
            investor data.
          </p>

          {/* Progress Bar */}
          <div className="mt-6 h-2 overflow-hidden rounded-full bg-[var(--panel-soft)]">
            <motion.div
              className="h-full rounded-full bg-[#A7F36F]"
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
            />
          </div>
        </motion.div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return children;
}

export default ProtectedRoute;
