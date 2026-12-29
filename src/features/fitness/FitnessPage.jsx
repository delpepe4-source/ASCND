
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
  <span className="fitness-workout-play">▶</span>
  <span>Start Workout</span>
</button>

      <ProgressOverview />

      <FitnessMetrics />

      <WeeklyActivity />

      <ActivityHistory />
    </div>
  );
}

