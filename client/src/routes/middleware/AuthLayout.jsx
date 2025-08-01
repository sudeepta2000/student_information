import React, { useContext, useEffect, useState } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import DashboardLayout from "../../layouts/DashboardLayout";

// This component handles protected routes with better loading state
const AuthLayout = ({ children }) => {
  const { isAuthenticated, loading, checkAuth } = useContext(AuthContext);
  const [isChecking, setIsChecking] = useState(true);
  const location = useLocation();

  useEffect(() => {
    // Verify authentication on route change or initial load
    const verifyAuth = async () => {
      setIsChecking(true);
      await checkAuth(false);
      setIsChecking(false);
    };

    verifyAuth();
  }, [checkAuth]);

  // Show loading indicator while checking auth
  if (loading || isChecking) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-gray-50">
        <div className="flex flex-col items-center">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-orange-500 border-t-transparent"></div>
          <p className="mt-4 text-gray-600">Verifying authentication...</p>
        </div>
      </div>
    );
  }

  return isAuthenticated ? (
    <DashboardLayout>{children}</DashboardLayout>
  ) : (
    <Navigate to="/auth" replace state={{ from: location }} />
  );
};

export default AuthLayout;