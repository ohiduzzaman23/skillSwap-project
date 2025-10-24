import React from "react";
import { Navigate, useLocation } from "react-router-dom";

const isLoggedIn = true;

const PrivateRoute = ({ children }) => {
  const location = useLocation();

  if (!isLoggedIn) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
};

export default PrivateRoute;
