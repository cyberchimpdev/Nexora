import { Loader2, ShieldCheck } from "lucide-react";
import { Navigate } from "react-router-dom";

import useAuth from "../../hooks/useAuth";

function RoleRoute({ allowedRole, children }) {
  const { user, booting } = useAuth();

  if (booting) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[var(--surface)] px-4">
        <div className="rounded-[2rem] border border-[var(--border-soft)] bg-[var(--panel)] p-6 text-center shadow-sm">
          <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-[#A7F36F] text-black">
            <ShieldCheck size={22} />
          </div>

          <div className="mt-5 flex items-center justify-center gap-2">
            <Loader2 size={17} className="animate-spin text-emerald-500" />
            <p className="text-sm font-black text-[var(--text-primary)]">
              Checking workspace access...
            </p>
          </div>
        </div>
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
