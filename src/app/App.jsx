import React, { useEffect, useState } from "react";

import AppLayout from "../layouts/AppLayout.jsx";
import HomePage from "../features/home/HomePage.jsx";
import FitnessPage from "../features/fitness/FitnessPage.jsx";
import WorkoutPlannerPage from "../features/fitness/components/WorkoutPlannerPage.jsx";
import ScheduleWorkoutPage from "../features/fitness/components/ScheduleWorkoutPage.jsx";
import ExerciseLibraryPage from "../features/fitness/components/ExerciseLibraryPage.jsx";

import {
  getWorkouts,
  createWorkout,
  updateWorkout,
} from "../features/fitness/services/workoutStorage.js";

export default function App() {
  const [activePage, setActivePage] = useState("Home");

  const [selectedWorkoutDate, setSelectedWorkoutDate] = useState(
    () => new Date()
  );

  const [workouts, setWorkouts] = useState(() => getWorkouts());

  useEffect(() => {
    setWorkouts(getWorkouts());
  }, []);

  const handleSaveWorkout = (workout) => {
    try {
      const updated = createWorkout(workout);
      setWorkouts(updated);
      setActivePage("WorkoutPlanner");
    } catch (error) {
      alert("Unable to save this workout. Please try again.");
    }
  };

  const handleUpdateWorkout = (workoutId, changes) => {
    try {
      const updated = updateWorkout(workoutId, changes);
      setWorkouts(updated);
    } catch (error) {
      alert("Unable to update this workout.");
    }
  };

  const renderPage = () => {
    switch (activePage) {
      case "Fitness":
        return (
          <FitnessPage
            onScheduleWorkout={() => setActivePage("WorkoutPlanner")}
            onOpenExerciseLibrary={() => setActivePage("ExerciseLibrary")}
          />
        );

      case "ExerciseLibrary":
        return (
          <ExerciseLibraryPage
            onBack={() => setActivePage("Fitness")}
          />
        );

      case "WorkoutPlanner":
        return (
          <WorkoutPlannerPage
            selectedDate={selectedWorkoutDate}
            onDateChange={setSelectedWorkoutDate}
            workouts={workouts}
            onUpdateWorkout={handleUpdateWorkout}
            onScheduleWorkout={() => setActivePage("ScheduleWorkout")}
          />
        );

      case "ScheduleWorkout":
        return (
          <ScheduleWorkoutPage
            selectedDate={selectedWorkoutDate}
            onBack={() => setActivePage("WorkoutPlanner")}
            onSaveWorkout={handleSaveWorkout}
          />
        );

      case "Home":
      default:
        return <HomePage />;
    }
  };

  const navigationPage = [
    "WorkoutPlanner",
    "ScheduleWorkout",
    "ExerciseLibrary",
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
