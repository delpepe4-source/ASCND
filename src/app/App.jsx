
import React, { useState } from "react";

import AppLayout from "../layouts/AppLayout.jsx";
import HomePage from "../features/home/HomePage.jsx";
import FitnessPage from "../features/fitness/FitnessPage.jsx";
import ScheduleWorkoutPage from "../features/fitness/components/ScheduleWorkoutPage.jsx";

export default function App() {
  const [activePage, setActivePage] = useState("Home");

  const renderPage = () => {
    switch (activePage) {
      case "Fitness":
        return (
          <FitnessPage
            onScheduleWorkout={() => setActivePage("ScheduleWorkout")}
          />
        );

      case "ScheduleWorkout":
        return (
          <ScheduleWorkoutPage
            onBack={() => setActivePage("Fitness")}
          />
        );

      case "Home":
      default:
        return <HomePage />;
    }
  };

  // Keep Fitness highlighted while Schedule Workout is open.
  const navigationPage =
    activePage === "ScheduleWorkout" ? "Fitness" : activePage;

  return (
    <AppLayout
      activePage={navigationPage}
      onNavigate={setActivePage}
    >
      {renderPage()}
    </AppLayout>
  );
}
