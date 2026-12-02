import { Navigate, Outlet } from "react-router-dom";
import { useEffect, useState } from "react";
import { getCurrentUser, logout } from "../services/authService";

function ProtectedRoute({ adminOnly = false }) {
  const token = localStorage.getItem("token");
  const [role, setRole] = useState(localStorage.getItem("userRole"));
  const [loading, setLoading] = useState(Boolean(token && !role));

  useEffect(() => {
    if (!token || role) {
      setLoading(false);
      return;
    }

    let active = true;

    getCurrentUser()
      .then(account => {
        if (!active) return;

        const currentRole = account.roles?.includes("ADMIN")
          ? "ADMIN"
          : "USER";

        localStorage.setItem("userRole", currentRole);
        setRole(currentRole);
      })
      .catch(() => {
        logout();
        if (active) setRole(null);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [token, role]);

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (loading) {
    return <div className="loading-screen">Chargement...</div>;
  }

  if (!localStorage.getItem("token")) {
    return <Navigate to="/login" replace />;
  }

  if (adminOnly && role !== "ADMIN") {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}

export default ProtectedRoute;