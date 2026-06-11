import { Navigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";

function RoleRoute({ allowedRole, children }) {
  const { user } = useAuth();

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
