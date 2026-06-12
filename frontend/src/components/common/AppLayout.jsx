import { motion } from "framer-motion";
import Sidebar from "./Sidebar";

function AppLayout({ title, description, children }) {
  return (
    <div className="min-h-screen bg-[var(--surface)] text-[var(--text-primary)]">
      <Sidebar />

      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 border-b border-[var(--border-soft)] bg-[var(--panel)]/85 px-4 py-4 backdrop-blur-2xl sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="mx-auto max-w-7xl"
          >
            <p className="text-xs font-black uppercase tracking-[0.24em] text-[var(--text-secondary)]">
              Nexora Workspace
            </p>

            <h1 className="mt-1 font-display text-2xl font-black tracking-[-0.06em] text-[var(--text-primary)] sm:text-3xl">
              {title}
            </h1>

            {description && (
              <p className="mt-1 max-w-3xl text-sm leading-6 text-[var(--text-secondary)]">
                {description}
              </p>
            )}
          </motion.div>
        </header>

        <motion.main
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8"
        >
          {children}
        </motion.main>
      </div>
    </div>
  );
}

export default AppLayout;
