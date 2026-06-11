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
import useAuth from "../../hooks/useAuth";

const entrepreneurLinks = [
  {
    label: "Dashboard",
    href: "/entrepreneur/dashboard",
    icon: LayoutDashboard,
  },
  { label: "Analyzer", href: "/entrepreneur/analyzer", icon: Lightbulb },
  { label: "My Concepts", href: "/entrepreneur/concepts", icon: BarChart3 },
  { label: "Messages", href: "/messages", icon: MessageCircle },
  { label: "Profile", href: "/profile", icon: User },
  { label: "Settings", href: "/settings", icon: Settings },
];

const investorLinks = [
  { label: "Dashboard", href: "/investor/dashboard", icon: LayoutDashboard },
  { label: "Preferences", href: "/investor/preferences", icon: WalletCards },
  { label: "Marketplace", href: "/investor/marketplace", icon: Compass },
  { label: "Watchlist", href: "/investor/watchlist", icon: BarChart3 },
  { label: "Messages", href: "/messages", icon: MessageCircle },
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
    <div className="flex h-full flex-col">
      <div className="border-b border-slate-200 px-6 py-5">
        <div className="font-display text-2xl font-semibold tracking-tight">
          Nexora
        </div>
        <p className="mt-1 text-xs font-medium uppercase tracking-[0.22em] text-slate-500">
          {user?.role || "workspace"}
        </p>
      </div>

      <nav className="scrollbar-clean flex-1 space-y-1 overflow-y-auto px-3 py-5">
        {links.map((link) => {
          const Icon = link.icon;

          return (
            <NavLink
              key={link.href}
              to={link.href}
              onClick={onNavigate}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
                  isActive
                    ? "bg-emerald-50 text-emerald-700 shadow-sm"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-950"
                }`
              }
            >
              <Icon size={18} />
              {link.label}
            </NavLink>
          );
        })}
      </nav>

      <div className="border-t border-slate-200 p-4">
        <div className="mb-4 rounded-2xl bg-slate-100 p-3">
          <p className="truncate text-sm font-medium text-slate-950">
            {user?.full_name || "Nexora User"}
          </p>
          <p className="truncate text-xs text-slate-500">{user?.email}</p>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-rose-600 transition hover:bg-rose-50"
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
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed bottom-5 right-5 z-50 flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-950 text-white shadow-xl lg:hidden"
      >
        <Menu size={22} />
      </button>

      <aside className="fixed left-0 top-0 z-40 hidden h-screen w-64 border-r border-slate-200 bg-white lg:block">
        <SidebarContent />
      </aside>

      {open ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Close sidebar"
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-slate-950/40 backdrop-blur-sm"
          />

          <aside className="absolute left-0 top-0 h-full w-[82vw] max-w-80 border-r border-slate-200 bg-white shadow-2xl">
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="absolute right-4 top-4 z-10 rounded-xl border border-slate-200 bg-white p-2 text-slate-600"
            >
              <X size={18} />
            </button>

            <SidebarContent onNavigate={() => setOpen(false)} />
          </aside>
        </div>
      ) : null}
    </>
  );
}

export default Sidebar;
