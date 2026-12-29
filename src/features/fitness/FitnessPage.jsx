
import React from "react";

import ProgressOverview from "./components/ProgressOverview.jsx";
import FitnessMetrics from "./components/FitnessMetrics.jsx";
import WeeklyActivity from "./components/WeeklyActivity.jsx";
import ActivityHistory from "./components/ActivityHistory.jsx";

import "./FitnessPage.css";

export default function FitnessPage() {
  return (
    <div className="fitness-page">
      <h1 className="fitness-title luminous-white">Start Workout</h1>

      <ProgressOverview />

      <FitnessMetrics />

      <WeeklyActivity />

      <ActivityHistory />
    </div>
  );
}

