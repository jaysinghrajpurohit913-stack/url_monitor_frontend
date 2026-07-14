import { Navigate } from "react-router-dom";
import { useAuth } from "@/lib/auth-context";

export default function Index() {
  const { isAuthenticated, loading } = useAuth();
  if (loading) return null;
  return <Navigate to={isAuthenticated ? "/dashboard" : "/login"} replace />;
}
