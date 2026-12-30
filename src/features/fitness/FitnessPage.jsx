
import React from "react";

import ProgressOverview from "./components/ProgressOverview.jsx";
import FitnessMetrics from "./components/FitnessMetrics.jsx";
import WeeklyActivity from "./components/WeeklyActivity.jsx";
import ActivityHistory from "./components/ActivityHistory.jsx";

import "./FitnessPage.css";

export default function FitnessPage({
  onScheduleWorkout,
  onOpenExerciseLibrary,
}) {
  return (
    <div className="fitness-page">
      
<div className="fitness-workout-actions">
  <button
    className="fitness-workout-button"
    type="button"
  >
    <span className="fitness-workout-play">▶</span>
    <span>Start Workout</span>
  </button>

  <div className="fitness-secondary-actions">
    <button
      className="fitness-library-button"
      type="button"
      onClick={onOpenExerciseLibrary}
    >
      Exercises
    </button>

    <button
      className="fitness-calendar-button"
      type="button"
      aria-label="Open Workout Planner"
      onClick={onScheduleWorkout}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M16 3v4M8 3v4M3 10h18" />
      </svg>
    </button>
  </div>
</div>


      <ProgressOverview />

      <FitnessMetrics />

      <WeeklyActivity />

      <ActivityHistory />
    </div>
  );
}
