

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
  const backgroundDownloadStarted = useRef(false);

  const categoryMap = window.ExerciseCategoryMap || {};
  const instructionsMap = window.ExerciseInstructions || {};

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

  const categories = useMemo(() => {
    return [
      { id: "all", label: "All Exercises" },
      { id: "fullBody", label: "Full Body" },
      { id: "upperBody", label: "Upper Body" },
      { id: "lowerBody", label: "Lower Body" },
      { id: "core", label: "Core" },
      { id: "flexibility", label: "Flexibility" },
      { id: "conditioning", label: "Conditioning" },
    ];
  }, []);

  const exercises = catalog?.exercises || [];

  const filteredExercises = useMemo(() => {
    return exercises.filter((exercise) => {
      const matchesSearch =
        !search ||
        exercise.name?.toLowerCase().includes(search.toLowerCase()) ||
        exercise.id?.toLowerCase().includes(search.toLowerCase());

      const assignedCategory =
        categoryMap.getCategory?.(exercise.id);

      const matchesCategory =
        selectedCategory === "all" ||
        assignedCategory === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [exercises, search, selectedCategory, categoryMap]);

  useEffect(() => {
    if (!selectedExercise) return;

    let cancelled = false;
    const objectUrls = [];

    async function loadFrames() {
      setImageLoading(true);
      setImages({});

      const frameEntries = Object.entries(
        selectedExercise.images || {}
      );

      const loadedImages = {};

      for (const [frame, path] of frameEntries) {
        try {
          const url = await loadExerciseImage(path);
          objectUrls.push(url);
          loadedImages[frame] = url;

          if (!cancelled) {
            setImages((previous) => ({
              ...previous,
              [frame]: url,
            }));

            setActiveFrame((current) => current || frame);
          }
        } catch (err) {
          console.error(
            `Failed to load ${frame} illustration:`,
            err
          );
        }
      }

      if (!cancelled && Object.keys(loadedImages).length === 0) {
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
useEffect(() => {
  if (!selectedExercise || backgroundDownloadStarted.current) {
    return;
  }

  backgroundDownloadStarted.current = true;

  async function beginDownloads() {
    try {
      await startBackgroundDownloads((progress) => {
        setDownloadProgress(progress);
      });
    } catch (err) {
      console.error("Background image download failed:", err);
      backgroundDownloadStarted.current = false;
    }
  }

  beginDownloads();
}, [selectedExercise]);
    let cancelled = false;

    async function beginDownloads() {
      try {
        await startBackgroundDownloads((progress) => {
          if (!cancelled) {
            setDownloadProgress(progress);
          }
        });
      } catch (err) {
        console.error("Background image download failed:", err);
      }
    }

    beginDownloads();

    return () => {
      cancelled = true;
    };
  }, [selectedExercise, downloadProgress]);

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
        <button className="exercise-back" onClick={onBack}>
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
                  selectedCategory === category.id ? "active" : ""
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
            {Object.keys(selectedExercise.images || {}).map((frame) => (
              <button
                key={frame}
                type="button"
                className={activeFrame === frame ? "active" : ""}
                onClick={() => setActiveFrame(frame)}
                disabled={!images[frame]}
              >
                {frame.charAt(0).toUpperCase() + frame.slice(1)}
              </button>
            ))}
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

            {selectedExercise.primaryMuscles && (
              <p>
                <strong>Primary muscles:</strong>{" "}
                {selectedExercise.primaryMuscles.join(", ")}
              </p>
            )}

            {selectedExercise.secondaryMuscles && (
              <p>
                <strong>Secondary muscles:</strong>{" "}
                {selectedExercise.secondaryMuscles.join(", ")}
              </p>
            )}

            {instructions.startingPosition && (
              <section>
                <h2>Starting Position</h2>
                <p>{instructions.startingPosition}</p>
              </section>
            )}

            {instructions.execution && (
              <section>
                <h2>Execution</h2>
                <p>{instructions.execution}</p>
              </section>
            )}

            {instructions.breathing && (
              <section>
                <h2>Breathing</h2>
                <p>{instructions.breathing}</p>
              </section>
            )}

            {instructions.safetyTips && (
              <section>
                <h2>Safety Tips</h2>
                <p>{instructions.safetyTips}</p>
              </section>
            )}
          </div>
        </>
      )}

      {downloadProgress && (
        <div className="exercise-download-status">
          <div className="exercise-download-heading">
            <strong>Illustration Downloads</strong>
            <span>
              {downloadProgress.completed} / {downloadProgress.total}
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
