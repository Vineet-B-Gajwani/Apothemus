import React from "react";
import LiveStocks from "./LiveStocks";
import Dashboard from "./Dashboard";
import TopBar from "./TopBar";

const Home = () => {
  return (
    <>
      <TopBar />
      <Dashboard />
      <LiveStocks />
    </>
  );
};

export default Home;
