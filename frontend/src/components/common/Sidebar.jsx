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
import logo from "../../assets/logo.png";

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

function BrandMark({ role }) {
  return (
    <div className="flex items-center gap-3">
      <motion.div
        whileHover={{ scale: 1.04, rotate: -2 }}
        whileTap={{ scale: 0.96 }}
        className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-[var(--border-soft)] bg-[var(--panel-soft)] p-1 shadow-sm"
      >
        <img src={logo} alt="Nexora" className="h-full w-full object-contain" />
      </motion.div>

      <div className="min-w-0">
        <p className="font-display text-2xl font-black tracking-[-0.06em] text-[var(--text-primary)]">
          Nexora
        </p>
        <p className="-mt-0.5 truncate text-[10px] font-black uppercase tracking-[0.22em] text-[var(--text-secondary)]">
          {role || "workspace"}
        </p>
      </div>
    </div>
  );
}

function SidebarContent({ onNavigate }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const links = user?.role === "investor" ? investorLinks : entrepreneurLinks;

  const handleLogout = () => {
    logout();
    navigate("/", { replace: true });
    onNavigate?.();
  };

  return (
    <div className="flex h-full flex-col bg-[var(--panel)] text-[var(--text-primary)]">
      <div className="border-b border-[var(--border-soft)] px-5 py-5">
        <BrandMark role={user?.role} />
      </div>

      <nav className="scrollbar-clean min-h-0 flex-1 overflow-y-auto px-3 py-4">
        <p className="px-3 pb-2 text-[10px] font-black uppercase tracking-[0.22em] text-[var(--text-secondary)]">
          Main
        </p>

        <div className="space-y-1.5">
          {links.map((link) => {
            const Icon = link.icon;

            return (
              <NavLink
                key={link.href}
                to={link.href}
                onClick={onNavigate}
                className={({ isActive }) =>
                  `group flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-black transition ${
                    isActive
                      ? "bg-[#A7F36F] text-black shadow-sm"
                      : "text-[var(--text-secondary)] hover:bg-[var(--panel-soft)] hover:text-[var(--text-primary)]"
                  }`
                }
              >
                <Icon size={18} />
                <span>{link.label}</span>
              </NavLink>
            );
          })}
        </div>
      </nav>

      <div className="border-t border-[var(--border-soft)] p-4">
        <div className="mb-3 rounded-[1.5rem] border border-[var(--border-soft)] bg-[var(--panel-soft)] p-4">
          <p className="truncate text-sm font-black text-[var(--text-primary)]">
            {user?.full_name || "Nexora User"}
          </p>
          <p className="mt-1 truncate text-xs font-semibold text-[var(--text-secondary)]">
            {user?.email || "workspace@nexora.app"}
          </p>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-sm font-black text-rose-500 transition hover:bg-rose-500/10"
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
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        type="button"
        onClick={() => setOpen(true)}
        className="fixed bottom-5 right-5 z-50 grid h-13 w-13 place-items-center rounded-3xl bg-[#A7F36F] text-black shadow-2xl shadow-slate-950/20 ring-1 ring-black/5 lg:hidden"
        aria-label="Open sidebar"
      >
        <Menu size={24} />
      </motion.button>

      <aside className="fixed left-0 top-0 z-40 hidden h-screen w-64 border-r border-[var(--border-soft)] bg-[var(--panel)] shadow-sm lg:block">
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
            <button
              type="button"
              aria-label="Close sidebar overlay"
              onClick={() => setOpen(false)}
              className="absolute inset-0 bg-slate-950/45 backdrop-blur-sm"
            />

            <motion.aside
              initial={{ x: -320 }}
              animate={{ x: 0 }}
              exit={{ x: -320 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="absolute left-0 top-0 h-full w-[84vw] max-w-80 border-r border-[var(--border-soft)] bg-[var(--panel)] shadow-2xl"
            >
              <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                type="button"
                onClick={() => setOpen(false)}
                className="absolute right-4 top-4 z-10 rounded-2xl border border-[var(--border-soft)] bg-[var(--panel-soft)] p-2 text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]"
                aria-label="Close sidebar"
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
