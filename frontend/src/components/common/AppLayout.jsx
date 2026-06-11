import { motion } from "framer-motion";
import Sidebar from "./Sidebar";

function AppLayout({ title, description, children }) {
  return (
    <div className="page-shell lg:pl-64">
      <Sidebar />

      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/85 px-4 py-4 backdrop-blur-xl sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h1 className="font-display text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
            {title}
          </h1>

          {description ? (
            <p className="mt-1 max-w-3xl text-sm leading-6 text-slate-500">
              {description}
            </p>
          ) : null}
        </div>
      </header>

      <motion.main
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8"
      >
        {children}
      </motion.main>
    </div>
  );
}

export default AppLayout;
