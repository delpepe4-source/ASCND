
import React, { useState } from "react";

import "./ScheduleWorkoutPage.css";

const CATEGORY_GROUPS = [
  ["Shoulders", "Chest", "Arms", "Core"],
  ["Back", "Legs", "Cardio", "Full Body"],
];

export default function ScheduleWorkoutPage({ onBack }) {
  const [selectedCategory, setSelectedCategory] = useState("");

  const selectCategory = (category) => {
    setSelectedCategory(category);
  };

  return (
    <div className="schedule-workout-page">
      <button
        className="schedule-back-button"
        type="button"
        onClick={onBack}
        aria-label="Back to Workout Planner"
      >
        <span aria-hidden="true">←</span>
        <span>Workout Planner</span>
      </button>

      <header className="schedule-heading">
        <h1>Choose Your Focus</h1>
        <p>Select a training category</p>
      </header>

      <section
        className="schedule-category-layout"
        aria-label="Training categories"
      >
        {CATEGORY_GROUPS.map((group, groupIndex) => (
          <div
            className="schedule-category-column"
            key={groupIndex}
          >
            {group.map((category) => (
              <button
                className={`schedule-category-button ${
                  selectedCategory === category ? "selected" : ""
                }`}
                type="button"
                key={category}
                aria-pressed={selectedCategory === category}
                onClick={() => selectCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        ))}

        <div className="schedule-model-container">
          <img
            className="schedule-mannequin"
            src="https://raw.githubusercontent.com/delpepe4-source/ASCND/main/Visuals/Muscle%20category%20model.png"
            alt="Standing muscle anatomy model"
          />
        </div>
      </section>

      <button
        className={`schedule-custom-routine ${
          selectedCategory === "Create Your Own Routine"
            ? "selected"
            : ""
        }`}
        type="button"
        aria-pressed={
          selectedCategory === "Create Your Own Routine"
        }
        onClick={() => selectCategory("Create Your Own Routine")}
      >
        ＋ <span>Create Your Own Routine</span>
      </button>

      <p className="schedule-selection-status" aria-live="polite">
        {selectedCategory
          ? `${selectedCategory} selected`
          : "Select a category to begin"}
      </p>
    </div>
  );
}
