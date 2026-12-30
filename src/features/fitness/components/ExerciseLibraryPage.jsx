
import React, { useEffect, useMemo, useRef, useState } from "react";

import "../data/categories.js";
import "../data/instructions.js";
import {
  getExerciseCatalog,
  loadExerciseImage,
  startBackgroundDownloads,
} from "../services/exerciseIllustrationService.js";

import "./ExerciseLibraryPage.css";

export default function ExerciseLibraryPage({ onBack }) {
  const [catalog, setCatalog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedExercise, setSelectedExercise] = useState(null);
  const [images, setImages] = useState({});
  const [activeFrame, setActiveFrame] = useState("");
  const [imageLoading, setImageLoading] = useState(false);
  const [downloadProgress, setDownloadProgress] = useState(null);

  const backgroundDownloadStarted = useRef(false);

  const categoryMap = window.ExerciseCategoryMap || {};
  const instructionsMap = window.ExerciseInstructions || {};

  // Load the exercise catalog
  useEffect(() => {
    let cancelled = false;

    async function loadCatalog() {
      try {
        setLoading(true);
        setError("");

        const data = await getExerciseCatalog();

        if (!cancelled) {
          setCatalog(data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            "Unable to load the exercise library. Check your internet connection and try again."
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

  // Existing ASCND categories
  const categories = useMemo(
    () => [
      { id: "all", label: "All Exercises" },
      { id: "fullBody", label: "Full Body" },
      { id: "upperBody", label: "Upper Body" },
      { id: "lowerBody", label: "Lower Body" },
      { id: "core", label: "Core" },
      { id: "flexibility", label: "Flexibility" },
      { id: "conditioning", label: "Conditioning" },
    ],
    []
  );

  const exercises = catalog?.exercises || [];

  // Search and category selection
  const filteredExercises = useMemo(() => {
    const query = search.trim().toLowerCase();

    return exercises.filter((exercise) => {
      const matchesSearch =
        !query ||
        exercise.name?.toLowerCase().includes(query) ||
        exercise.id?.toLowerCase().includes(query);

      const assignedCategory = categoryMap.getCategory?.(exercise.id);

      const matchesCategory =
        selectedCategory === "all" ||
        assignedCategory === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [exercises, search, selectedCategory, categoryMap]);

  // Load and cache the selected exercise illustrations
  useEffect(() => {
    if (!selectedExercise) return undefined;

    let cancelled = false;
    const objectUrls = [];

    async function loadFrames() {
      setImageLoading(true);
      setImages({});
      setActiveFrame("");

      const frameEntries = Object.entries(
        selectedExercise.images || {}
      );

      let firstLoadedFrame = "";

      for (const [frame, path] of frameEntries) {
        try {
          const url = await loadExerciseImage(path);
          objectUrls.push(url);

          if (!cancelled) {
            setImages((previous) => ({
              ...previous,
              [frame]: url,
            }));

            if (!firstLoadedFrame) {
              firstLoadedFrame = frame;
              setActiveFrame(frame);
            }
          }
        } catch (err) {
          console.error(
            `Failed to load ${frame} illustration:`,
            err
          );
        }
      }

      if (!cancelled && objectUrls.length === 0) {
        setError("Unable to load this exercise's illustrations.");
      }

      if (!cancelled) {
        setImageLoading(false);
      }
    }

    loadFrames();

    return () => {
      cancelled = true;
      objectUrls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [selectedExercise]);

  // Start background downloads once an exercise is opened
  useEffect(() => {
    if (
      !selectedExercise ||
      backgroundDownloadStarted.current
    ) {
      return;
    }

    backgroundDownloadStarted.current = true;

    startBackgroundDownloads((progress) => {
      setDownloadProgress(progress);
    }).catch((err) => {
      console.error("Background image download failed:", err);
      backgroundDownloadStarted.current = false;
    });
  }, [selectedExercise]);

  function openExercise(exercise) {
    setError("");
    setImages({});
    setActiveFrame("");
    setSelectedExercise(exercise);
  }

  function closeExercise() {
    setSelectedExercise(null);
    setImages({});
    setActiveFrame("");
    setError("");
  }

  // Instructions can contain either arrays or plain strings
  function renderInstructionContent(value) {
    if (Array.isArray(value)) {
      return (
        <ol>
          {value.map((step, index) => (
            <li key={index}>
              {String(step).replace(/^\d+\.\s*/, "")}
            </li>
          ))}
        </ol>
      );
    }

    if (typeof value === "string" && value.trim()) {
      return <p>{value}</p>;
    }

    return null;
  }

  if (loading) {
    return (
      <div className="exercise-library">
        <p>Loading exercise library...</p>
      </div>
    );
  }

  if (!catalog) {
    return (
      <div className="exercise-library">
        <button
          className="exercise-back"
          onClick={onBack}
          type="button"
        >
          ← Back to Fitness
        </button>

        <p>{error || "Exercise library unavailable."}</p>
      </div>
    );
  }

  const instructions =
    instructionsMap[selectedExercise?.id] || {};

  const activeImage = images[activeFrame];

  return (
    <div className="exercise-library">
      <div className="exercise-library-header">
        <button
          className="exercise-back"
          onClick={selectedExercise ? closeExercise : onBack}
          type="button"
        >
          ← {selectedExercise ? "All Exercises" : "Back to Fitness"}
        </button>

        <div>
          <h1>
            {selectedExercise
              ? selectedExercise.name
              : "Exercise Library"}
          </h1>

          <p>
            {selectedExercise
              ? "Exercise illustrations and instructions"
              : `${exercises.length} exercises available`}
          </p>
        </div>
      </div>

      {!selectedExercise ? (
        <>
          <input
            className="exercise-search"
            type="search"
            placeholder="Search exercises..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          <div className="exercise-category-list">
            {categories.map((category) => (
              <button
                key={category.id}
                type="button"
                className={
                  selectedCategory === category.id
                    ? "active"
                    : ""
                }
                onClick={() => setSelectedCategory(category.id)}
              >
                {category.label}
              </button>
            ))}
          </div>

          <div className="exercise-list">
            {filteredExercises.map((exercise) => (
              <button
                key={exercise.id}
                className="exercise-list-item"
                type="button"
                onClick={() => openExercise(exercise)}
              >
                <span>{exercise.name}</span>
                <span>›</span>
              </button>
            ))}

            {filteredExercises.length === 0 && (
              <p>No exercises found.</p>
            )}
          </div>
        </>
      ) : (
        <>
          <div className="exercise-image-viewer">
            {activeImage ? (
              <img
                src={activeImage}
                alt={`${selectedExercise.name} - ${activeFrame}`}
              />
            ) : (
              <p>
                {imageLoading
                  ? "Loading illustration..."
                  : "Illustration unavailable"}
              </p>
            )}
          </div>

          <div className="exercise-frame-controls">
            {Object.keys(selectedExercise.images || {}).map(
              (frame) => (
                <button
                  key={frame}
                  type="button"
                  className={
                    activeFrame === frame ? "active" : ""
                  }
                  onClick={() => setActiveFrame(frame)}
                  disabled={!images[frame]}
                >
                  {frame.charAt(0).toUpperCase() +
                    frame.slice(1)}
                </button>
              )
            )}
          </div>

          <div className="exercise-information">
            <p>
              <strong>Equipment:</strong>{" "}
              {selectedExercise.equipmentLabel ||
                selectedExercise.equipment?.join(", ") ||
                "Not specified"}
            </p>

            <p>
              <strong>Level:</strong>{" "}
              {selectedExercise.level || "Not specified"}
            </p>

            {selectedExercise.primaryMuscles?.length > 0 && (
              <p>
                <strong>Primary muscles:</strong>{" "}
                {selectedExercise.primaryMuscles.join(", ")}
              </p>
            )}

            {selectedExercise.secondaryMuscles?.length > 0 && (
              <p>
                <strong>Secondary muscles:</strong>{" "}
                {selectedExercise.secondaryMuscles.join(", ")}
              </p>
            )}

            {[
              "startingPosition",
              "execution",
              "breathing",
              "safetyTips",
            ].map((key) => {
              const content =
                renderInstructionContent(instructions[key]);

              if (!content) return null;

              const headings = {
                startingPosition: "Starting Position",
                execution: "Execution",
                breathing: "Breathing",
                safetyTips: "Safety Tips",
              };

              return (
                <section key={key}>
                  <h2>{headings[key]}</h2>
                  {content}
                </section>
              );
            })}
          </div>
        </>
      )}

      {downloadProgress && (
        <div className="exercise-download-status">
          <div className="exercise-download-heading">
            <strong>Illustration Downloads</strong>

            <span>
              {downloadProgress.completed} /{" "}
              {downloadProgress.total}
            </span>
          </div>

          <div className="exercise-download-track">
            <div
              className="exercise-download-fill"
              style={{
                width: `${
                  downloadProgress.total
                    ? (downloadProgress.completed /
                        downloadProgress.total) *
                      100
                    : 0
                }%`,
              }}
            />
          </div>

          <p>
            {downloadProgress.downloaded} downloaded ·{" "}
            {downloadProgress.failed} failed
          </p>
        </div>
      )}

      {error && <p>{error}</p>}
    </div>
  );
}
