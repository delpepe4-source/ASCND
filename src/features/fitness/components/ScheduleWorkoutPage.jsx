import React, { useEffect, useMemo, useState } from "react";

import {
  getExerciseCatalog,
} from "../services/exerciseIllustrationService.js";

import "../data/categories.js";
import "./ScheduleWorkoutPage.css";

const CATEGORY_GROUPS = [
  ["Shoulders", "Chest", "Arms", "Core"],
  ["Back", "Legs", "Cardio", "Full Body"],
];

function toDateKey(date) {
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");
}

function matchesCategory(exercise, category) {
  if (category === "Create Your Own Routine") {
    return true;
  }

  const muscles = [
    ...(exercise.primaryMuscles || []),
    ...(exercise.secondaryMuscles || []),
  ].map((muscle) => String(muscle).toLowerCase());

  const assigned = window.ExerciseCategoryMap?.getCategory?.(
    exercise.id
  );

  switch (category) {
    case "Shoulders":
      return muscles.some((muscle) =>
        /shoulder|deltoid|trap/.test(muscle)
      );

    case "Chest":
      return muscles.some((muscle) =>
        /chest|pectoral/.test(muscle)
      );

    case "Arms":
      return muscles.some((muscle) =>
        /bicep|tricep|forearm/.test(muscle)
      );

    case "Core":
      return assigned === "core" ||
        muscles.some((muscle) =>
          /abdominal|abs|oblique|core/.test(muscle)
        );

    case "Back":
      return muscles.some((muscle) =>
        /back|lat|trapezius|rhomboid/.test(muscle)
      );

    case "Legs":
      return assigned === "lowerBody" ||
        muscles.some((muscle) =>
          /quad|hamstring|glute|calf|leg/.test(muscle)
        );

    case "Cardio":
      return assigned === "conditioning";

    case "Full Body":
      return assigned === "fullBody";

    default:
      return true;
  }
}

export default function ScheduleWorkoutPage({
  selectedDate,
  onBack,
  onSaveWorkout,
}) {
  const [selectedCategory, setSelectedCategory] = useState("");
  const [catalog, setCatalog] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState("");
  const [search, setSearch] = useState("");
  const [selectedExercises, setSelectedExercises] = useState([]);
  const [startTime, setStartTime] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function loadCatalog() {
      try {
        setLoading(true);
        setLoadError("");

        const data = await getExerciseCatalog();

        if (!cancelled) {
          setCatalog(data.exercises || []);
        }
      } catch (error) {
        if (!cancelled) {
          setLoadError(
            "Unable to load exercises. Check your connection and try again."
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadCatalog();

    return () => {
      cancelled = true;
    };
  }, []);

  const filteredExercises = useMemo(() => {
    const query = search.trim().toLowerCase();

    return catalog.filter((exercise) => {
      const matchesSearch =
        !query ||
        exercise.name?.toLowerCase().includes(query) ||
        exercise.id?.toLowerCase().includes(query);

      return (
        matchesSearch &&
        matchesCategory(exercise, selectedCategory)
      );
    });
  }, [catalog, search, selectedCategory]);

  const selectCategory = (category) => {
    setSelectedCategory(category);
    setSearch("");
    setSelectedExercises([]);
  };

  const toggleExercise = (exercise) => {
    setSelectedExercises((previous) => {
      const alreadySelected = previous.some(
        (item) => item.id === exercise.id
      );

      if (alreadySelected) {
        return previous.filter(
          (item) => item.id !== exercise.id
        );
      }

      return [
        ...previous,
        {
          id: exercise.id,
          name: exercise.name,
          sets: 3,
          reps: 10,
          restSeconds: 60,
        },
      ];
    });
  };

  const updateExercise = (exerciseId, field, value) => {
    setSelectedExercises((previous) =>
      previous.map((exercise) =>
        exercise.id === exerciseId
          ? {
              ...exercise,
              [field]: Math.max(0, Number(value) || 0),
            }
          : exercise
      )
    );
  };

  const removeExercise = (exerciseId) => {
    setSelectedExercises((previous) =>
      previous.filter((exercise) => exercise.id !== exerciseId)
    );
  };

  const saveWorkout = () => {
    if (!selectedCategory || selectedExercises.length === 0) {
      return;
    }

    const category =
      selectedCategory === "Create Your Own Routine"
        ? "Custom"
        : selectedCategory;

    const workout = {
      date: toDateKey(selectedDate),
      startTime: startTime || "",
      category,
      title: `${category} Workout`,
      exercises: selectedExercises.map((exercise) => ({
        id: exercise.id,
        name: exercise.name,
        sets: exercise.sets,
        reps: exercise.reps,
        restSeconds: exercise.restSeconds,
      })),
    };

    try {
      setSaving(true);
      onSaveWorkout(workout);
    } finally {
      setSaving(false);
    }
  };

  const formattedDate = selectedDate.toLocaleDateString(
    undefined,
    {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    }
  );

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

      {!selectedCategory ? (
        <>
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
                    className="schedule-category-button"
                    type="button"
                    key={category}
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
            className="schedule-custom-routine"
            type="button"
            onClick={() =>
              selectCategory("Create Your Own Routine")
            }
          >
            ＋ <span>Create Your Own Routine</span>
          </button>

          <p className="schedule-selection-status">
            Select a category to begin
          </p>
        </>
      ) : (
        <section className="schedule-builder">
          <button
            className="schedule-change-category"
            type="button"
            onClick={() => selectCategory("")}
          >
            ← Change category
          </button>

          <h2>{selectedCategory}</h2>

          <div className="schedule-date-summary">
            <span>Workout date</span>
            <strong>{formattedDate}</strong>
          </div>

          <label className="schedule-field-label" htmlFor="workout-start-time">
            Start time <span>(optional)</span>
          </label>

          <input
            id="workout-start-time"
            className="schedule-time-input"
            type="time"
            value={startTime}
            onChange={(event) => setStartTime(event.target.value)}
          />

          <div className="schedule-exercise-heading">
            <div>
              <h3>Add exercises</h3>
              <p>
                {selectedExercises.length} selected
              </p>
            </div>
          </div>

          <input
            className="schedule-exercise-search"
            type="search"
            placeholder="Search exercises..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          {loading && (
            <p className="schedule-loading">
              Loading exercise library...
            </p>
          )}

          {loadError && (
            <p className="schedule-error">
              {loadError}
            </p>
          )}

          {!loading && !loadError && (
            <div className="schedule-exercise-list">
              {filteredExercises.map((exercise) => {
                const selected = selectedExercises.some(
                  (item) => item.id === exercise.id
                );

                return (
                  <button
                    className={`schedule-exercise-option ${
                      selected ? "selected" : ""
                    }`}
                    type="button"
                    key={exercise.id}
                    aria-pressed={selected}
                    onClick={() => toggleExercise(exercise)}
                  >
                    <span>{exercise.name}</span>
                    <span>{selected ? "✓" : "+"}</span>
                  </button>
                );
              })}

              {filteredExercises.length === 0 && (
                <p className="schedule-empty-exercises">
                  No exercises found in this category.
                </p>
              )}
            </div>
          )}

          {selectedExercises.length > 0 && (
            <div className="schedule-selected-exercises">
              <h3>Your workout</h3>

              {selectedExercises.map((exercise, index) => (
                <article
                  className="schedule-selected-exercise"
                  key={exercise.id}
                >
                  <div className="schedule-selected-exercise-title">
                    <strong>
                      {index + 1}. {exercise.name}
                    </strong>

                    <button
                      type="button"
                      onClick={() => removeExercise(exercise.id)}
                      aria-label={`Remove ${exercise.name}`}
                    >
                      Remove
                    </button>
                  </div>

                  <div className="schedule-exercise-settings">
                    <label>
                      Sets
                      <input
                        type="number"
                        min="1"
                        max="20"
                        value={exercise.sets}
                        onChange={(event) =>
                          updateExercise(
                            exercise.id,
                            "sets",
                            event.target.value
                          )
                        }
                      />
                    </label>

                    <label>
                      Reps
                      <input
                        type="number"
                        min="1"
                        max="100"
                        value={exercise.reps}
                        onChange={(event) =>
                          updateExercise(
                            exercise.id,
                            "reps",
                            event.target.value
                          )
                        }
                      />
                    </label>

                    <label>
                      Rest (sec)
                      <input
                        type="number"
                        min="0"
                        max="600"
                        step="5"
                        value={exercise.restSeconds}
                        onChange={(event) =>
                          updateExercise(
                            exercise.id,
                            "restSeconds",
                            event.target.value
                          )
                        }
                      />
                    </label>
                  </div>
                </article>
              ))}
            </div>
          )}

          <button
            className="schedule-save-button"
            type="button"
            disabled={
              selectedExercises.length === 0 ||
              loading ||
              saving
            }
            onClick={saveWorkout}
          >
            {saving ? "Saving..." : "Save Workout"}
          </button>

          <p className="schedule-save-note">
            Your workout will be saved on this device.
          </p>
        </section>
      )}
    </div>
  );
}
