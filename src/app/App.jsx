
import React, { useState } from "react";

import AppLayout from "../layouts/AppLayout.jsx";
import HomePage from "../features/home/HomePage.jsx";
import FitnessPage from "../features/fitness/FitnessPage.jsx";

export default function App() {
  const [activePage, setActivePage] = useState("Home");

  const renderPage = () => {
    switch (activePage) {
      case "Fitness":
        return <FitnessPage />;

      case "Home":
      default:
        return <HomePage />;
    }
  };

  return (
    <AppLayout
      activePage={activePage}
      onNavigate={setActivePage}
    >
      {renderPage()}
    </AppLayout>
  );
}
