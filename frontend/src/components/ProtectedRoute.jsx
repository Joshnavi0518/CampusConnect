import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, allowedRole }) {
  const savedUser = JSON.parse(localStorage.getItem("campusUser"));

  if (!savedUser) {
    return <Navigate to="/" replace />;
  }

  if (savedUser.role !== allowedRole) {
    return <Navigate to={savedUser.role === "admin" ? "/admin" : "/clubs"} replace />;
  }

  return children;
}

export default ProtectedRoute;
