import React from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

const AdminRoute = ({ children }) => {
  const { userData } = useSelector((state) => state.auth);

  // If not logged in or not admin → kick to home
  if (!userData || !userData.Is_Admin ) {
    return <Navigate to="/home" replace />;
  }

  return children;
};

export default AdminRoute;
