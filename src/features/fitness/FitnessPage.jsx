
import React from "react";

import ProgressOverview from "./components/ProgressOverview.jsx";
import FitnessMetrics from "./components/FitnessMetrics.jsx";
import WeeklyActivity from "./components/WeeklyActivity.jsx";
import ActivityHistory from "./components/ActivityHistory.jsx";

import "./FitnessPage.css";

export default function FitnessPage() {
  return (
    <div className="fitness-page">
      <button className="fitness-workout-button" type="button">
  <span className="fitness-workout-play">
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M8 5.5L19 12L8 18.5V5.5Z" />
    </svg>
  </span>

  <span>Start Workout</span>
</button>

      <ProgressOverview />

      <FitnessMetrics />

      <WeeklyActivity />

      <ActivityHistory />
    </div>
  );
}

