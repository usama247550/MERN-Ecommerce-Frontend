import React from "react";
import { useSelector } from "react-redux";
import Loader from "../component/Loader";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { Navigate, useLocation } from "react-router-dom";

const ProtectedRoute = ({ element, onlyAdmin = false }) => {
  const { isAuthenticated, loading, user } = useSelector((state) => state.user);
  const location = useLocation();
  if (loading) {
    return (
      <>
        <Navbar />
        <Loader variant="auth" />
        <Footer />
      </>
    );
  }
  if (!isAuthenticated) {
    const redirect = encodeURIComponent(
      `${location.pathname}${location.search}`,
    );
    return <Navigate to={`/login?redirect=${redirect}`} replace />;
  }
  if (onlyAdmin && user.role !== "admin") {
    return <Navigate to={"/"} />;
  }

  return element;
};

export default ProtectedRoute;
