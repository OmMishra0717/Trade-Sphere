import React, { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import Dashboard from "./Dashboard";
import TopBar from "./TopBar";

const Home = () => {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const username = params.get("username");
    if (username) {
      localStorage.setItem("username", username);
      // Clean up the URL by removing the query string
      navigate(location.pathname, { replace: true });
    }
  }, [location, navigate]);

  return (
    <>
      <TopBar />
      <Dashboard />
    </>
  );
};

export default Home;
