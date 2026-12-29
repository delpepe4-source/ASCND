
import React from "react";

import WelcomeSection from "./components/WelcomeSection.jsx";
import ClockCarousel from "./components/ClockCarousel.jsx";
import CalendarStrip from "./components/CalendarStrip.jsx";
import TaskProgress from "./components/TaskProgress.jsx";

import "./HomePage.css";

export default function HomePage() {
  return (
    <div className="home-page">
      <WelcomeSection />

      <ClockCarousel />

      <CalendarStrip />

      <TaskProgress />
    </div>
  );
}
