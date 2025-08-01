import React, { useContext } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";

const NonAuthLayout = ({ children }) => {
  const { isAuthenticated } = useContext(AuthContext);
  const location = useLocation();
const from = location.state?.from?.pathname || "/";

  return !isAuthenticated ? (
    children
  ) : (
    <Navigate to={from} replace />
  );
};

export default NonAuthLayout;