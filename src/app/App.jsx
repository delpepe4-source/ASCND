
import React, { useState } from "react";

import AppLayout from "../layouts/AppLayout.jsx";
import HomePage from "../features/home/HomePage.jsx";
import FitnessPage from "../features/fitness/FitnessPage.jsx";
import WorkoutPlannerPage from "../features/fitness/components/WorkoutPlannerPage.jsx";
import ScheduleWorkoutPage from "../features/fitness/components/ScheduleWorkoutPage.jsx";

export default function App() {
  const [activePage, setActivePage] = useState("Home");
  const [selectedWorkoutDate, setSelectedWorkoutDate] = useState(
    () => new Date()
  );

  const renderPage = () => {
    switch (activePage) {
      case "Fitness":
        return (
          <FitnessPage
            onScheduleWorkout={() => setActivePage("WorkoutPlanner")}
          />
        );

      case "WorkoutPlanner":
        return (
          <WorkoutPlannerPage
            selectedDate={selectedWorkoutDate}
            onDateChange={setSelectedWorkoutDate}
            onScheduleWorkout={() => setActivePage("ScheduleWorkout")}
          />
        );

      case "ScheduleWorkout":
        return (
          <ScheduleWorkoutPage
            onBack={() => setActivePage("WorkoutPlanner")}
          />
        );

      case "Home":
      default:
        return <HomePage />;
    }
  };

  // Keep Fitness highlighted throughout the workout planning flow.
  const navigationPage = [
    "WorkoutPlanner",
    "ScheduleWorkout",
  ].includes(activePage)
    ? "Fitness"
    : activePage;

  return (
    <AppLayout
      activePage={navigationPage}
      onNavigate={setActivePage}
    >
      {renderPage()}
    </AppLayout>
  );
}


  return (
    <AppLayout
      activePage={navigationPage}
      onNavigate={setActivePage}
    >
      {renderPage()}
    </AppLayout>
  );
}
