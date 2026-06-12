import { Loader2, Sparkles } from "lucide-react";
import { Navigate, useLocation } from "react-router-dom";

import useAuth from "../../hooks/useAuth";

function ProtectedRoute({ children }) {
  const { isAuthenticated, booting } = useAuth();
  const location = useLocation();

  if (booting) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[var(--surface)] px-4 text-[var(--text-primary)]">
        <div className="rounded-[2rem] border border-[var(--border-soft)] bg-[var(--panel)] p-6 text-center shadow-sm">
          <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-[#A7F36F] text-black">
            <Sparkles size={22} />
          </div>

          <div className="mt-5 flex items-center justify-center gap-2">
            <Loader2 size={17} className="animate-spin text-emerald-500" />
            <p className="text-sm font-black text-[var(--text-primary)]">
              Loading Nexora workspace...
            </p>
          </div>

          <p className="mt-2 text-xs font-medium text-[var(--text-secondary)]">
            Preparing your secure session.
          </p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return children;
}

export default ProtectedRoute;
