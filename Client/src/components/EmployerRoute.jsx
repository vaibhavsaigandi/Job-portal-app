import React, { useContext } from "react";
import { Navigate, useLocation } from "react-router-dom";
import AuthContext from "../context/AuthContext";

const EmployerRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext);
  const location = useLocation(); // to get the current location

  if (loading) {
    return <div>Loading ...</div>;
  }

  if (user && user.role === "Employer") {
    return children; // render the children if authenticated and role is employer
  }

  if (user && user.role !== "Employer") {
    return <Navigate to="/dashboard" replace />; // redirect to dashboard if not employer
  }

  return <Navigate to="/login" state={{ from: location }} replace />; // redirect to login if not authenticated
};

export default EmployerRoute;
