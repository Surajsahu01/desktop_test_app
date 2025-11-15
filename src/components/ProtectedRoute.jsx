import { Navigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthProvider";

export default function ProtectedRoute({ children }) {
  const { user, loadingAuth } = useAuth();

  if (loadingAuth) return <div>Loading...</div>;
  if (!user) return <Navigate to="/login" />;

  return children;
}
