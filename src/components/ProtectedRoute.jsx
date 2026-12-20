
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({
  children,
  allowedRoles,
}) {
  const { isAuthenticated, currentUser } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return (
      <Navigate
        to="/login"
        state={{
          from: location,
          message: "Please log in to continue.",
        }}
        replace
      />
    );
  }

  // Check whether the logged-in user's role is allowed.
  if (
    allowedRoles &&
    !allowedRoles.includes(currentUser?.role)
  ) {
    return <Navigate to="/" replace />;
  }

  return children;
}
