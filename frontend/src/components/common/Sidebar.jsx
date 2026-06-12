import {
  BarChart3,
  Compass,
  LayoutDashboard,
  Lightbulb,
  LogOut,
  Menu,
  MessageCircle,
  Settings,
  User,
  WalletCards,
  X,
} from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import useAuth from "../../hooks/useAuth";

const entrepreneurLinks = [
  {
    label: "Dashboard",
    href: "/entrepreneur/dashboard",
    icon: LayoutDashboard,
  },
  { label: "Messages", href: "/messages", icon: MessageCircle },
  { label: "Analyzer", href: "/entrepreneur/analyzer", icon: Lightbulb },
  { label: "My Concepts", href: "/entrepreneur/concepts", icon: BarChart3 },
  { label: "Profile", href: "/profile", icon: User },
  { label: "Settings", href: "/settings", icon: Settings },
];

const investorLinks = [
  { label: "Dashboard", href: "/investor/dashboard", icon: LayoutDashboard },
  { label: "Messages", href: "/messages", icon: MessageCircle },
  { label: "Preferences", href: "/investor/preferences", icon: WalletCards },
  { label: "Marketplace", href: "/investor/marketplace", icon: Compass },
  { label: "Watchlist", href: "/investor/watchlist", icon: BarChart3 },
  { label: "Profile", href: "/profile", icon: User },
  { label: "Settings", href: "/settings", icon: Settings },
];

function SidebarContent({ onNavigate }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const links = user?.role === "investor" ? investorLinks : entrepreneurLinks;

  const handleLogout = () => {
    logout();
    navigate("/", { replace: true });
  };

  return (
    <div className="flex h-full flex-col bg-white">
      <div className="border-b border-slate-200 px-6 py-6">
        <div className="font-display text-2xl font-bold tracking-tight text-slate-900">
          Nexora
        </div>
        <p className="mt-2 text-xs font-semibold uppercase tracking-[0.22em] text-emerald-600">
          {user?.role || "workspace"}
        </p>
      </div>

      <nav className="scrollbar-clean flex-1 overflow-y-auto px-3 py-4">
        <p className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">
          Main
        </p>

        <div className="space-y-1">
          {links.map((link) => {
            const Icon = link.icon;

            return (
              <NavLink
                key={link.href}
                to={link.href}
                onClick={onNavigate}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                    isActive
                      ? "bg-[#07120D] text-white shadow-sm"
                      : "text-slate-700 hover:bg-slate-100 hover:text-slate-950"
                  }`
                }
              >
                <Icon size={18} />
                {link.label}
              </NavLink>
            );
          })}
        </div>
      </nav>

      <div className="border-t border-slate-200 p-4">
        <div className="mb-3 rounded-2xl bg-slate-50 p-4">
          <p className="truncate text-sm font-bold text-slate-900">
            {user?.full_name || "Nexora User"}
          </p>
          <p className="truncate text-xs text-slate-600">{user?.email}</p>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold text-rose-600 transition hover:bg-rose-50"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </div>
  );
}

function Sidebar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.96 }}
        type="button"
        onClick={() => setOpen(true)}
        className="fixed bottom-5 right-5 z-50 flex h-13 w-13 items-center justify-center rounded-3xl bg-slate-950 text-white shadow-2xl shadow-slate-950/25 ring-1 ring-white/10 lg:hidden"
      >
        <Menu size={24} />
      </motion.button>

      <aside className="fixed left-0 top-0 z-40 hidden h-screen w-64 border-r border-slate-200 bg-white shadow-sm lg:block">
        <SidebarContent />
      </aside>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 lg:hidden"
          >
            <motion.button
              type="button"
              aria-label="Close sidebar"
              onClick={() => setOpen(false)}
              className="absolute inset-0 bg-slate-950/40 backdrop-blur-sm"
            />

            <motion.aside
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="absolute left-0 top-0 h-full w-[82vw] max-w-80 border-r border-slate-200 bg-white shadow-2xl"
            >
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                type="button"
                onClick={() => setOpen(false)}
                className="absolute right-4 top-4 z-10 rounded-xl border-2 border-slate-200 bg-white p-2 text-slate-600 transition hover:bg-slate-100"
              >
                <X size={20} />
              </motion.button>

              <SidebarContent onNavigate={() => setOpen(false)} />
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default Sidebar;
