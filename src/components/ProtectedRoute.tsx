import { useAuth } from "@clerk/react";
import { Navigate, Outlet } from "react-router-dom";


const ProtectedRoute = () => {
  const { isLoaded, isSignedIn } = useAuth();

  if (!isLoaded) {
    return <div className="p-10 text-center text-gray-500">Loading...</div>;
  }

  if (!isSignedIn) return <Navigate to="/" replace />;

  return <Outlet />
};

export default ProtectedRoute;