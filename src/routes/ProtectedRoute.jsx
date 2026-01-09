import { Navigate } from "react-router-dom";

/* ================= HELPERS ================= */
const getAuthData = () => {
  const token = localStorage.getItem("authToken");
  const user = JSON.parse(localStorage.getItem("userDetails") || "null");
  return { token, user };
};

/* ================= ROLE REDIRECT ================= */
const getDashboardByRole = (role) => {
  switch (role) {
    case "admin":
      return "/employee/dashboard";
    default:
      return "/login";
  }
};

/* ================= REQUIRE AUTH + ROLE ================= */
export const RequireAuth = ({ children, allowedRoles = [] }) => {
  const { token, user } = getAuthData();

  if (!token) return <Navigate to="/login" replace />;

  if (
    allowedRoles.length > 0 &&
    !allowedRoles.includes(user?.role)
  ) {
    return <Navigate to={getDashboardByRole(user?.role)} replace />;
  }

  return children;
};

/* ================= REQUIRE AUTH ONLY ================= */
export const RequireAuthentication = ({ children }) => {
  const { token } = getAuthData();
  return token ? children : <Navigate to="/login" replace />;
};

/* ================= GUEST ONLY ================= */
export const GuestOnly = ({ children }) => {
  const { token, user } = getAuthData();

  if (token && user?.role) {
    return <Navigate to={getDashboardByRole(user.role)} replace />;
  }

  return children;
};
