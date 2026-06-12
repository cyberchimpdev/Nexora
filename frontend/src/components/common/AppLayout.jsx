import { motion } from "framer-motion";
import Sidebar from "./Sidebar";

function AppLayout({ title, description, children }) {
  return (
    <div className="page-shell min-h-screen bg-slate-50 text-slate-950">
      <Sidebar />

      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 px-4 py-4 backdrop-blur-xl sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="mx-auto flex max-w-7xl flex-col gap-1"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
              Workspace
            </p>
            <h1 className="font-display text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
              {title}
            </h1>

            {description ? (
              <p className="max-w-3xl text-sm leading-6 text-slate-600">
                {description}
              </p>
            ) : null}
          </motion.div>
        </header>

        <motion.main
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8"
        >
          {children}
        </motion.main>
      </div>
    </div>
  );
}

export default AppLayout;
