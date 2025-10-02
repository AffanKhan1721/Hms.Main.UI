import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

export default function ProtectedRoute({ allow, children }) {
  const user = useSelector((s) => s.auth.user);
  const role = user?.role;
  if (!role) return <Navigate to="/login" replace />;
  if (Array.isArray(allow)) {
    if (!allow.includes(role)) return <Navigate to="/unauthorized" replace />;
  } else if (allow && role !== allow) {
    return <Navigate to="/unauthorized" replace />;
  }
  return children;
}
