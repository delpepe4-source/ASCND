const STORAGE_KEY = "ascnd-workouts-v1";

export function getWorkouts() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) return [];

    const workouts = JSON.parse(saved);

    return Array.isArray(workouts) ? workouts : [];
  } catch (error) {
    console.error("Unable to read saved workouts:", error);
    return [];
  }
}

export function saveWorkouts(workouts) {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(workouts)
    );

    return true;
  } catch (error) {
    console.error("Unable to save workouts:", error);
    return false;
  }
}

export function createWorkout(workout) {
  const workouts = getWorkouts();

  const newWorkout = {
    ...workout,
    id:
      globalThis.crypto?.randomUUID?.() ||
      `workout-${Date.now()}-${Math.random()
        .toString(36)
        .slice(2, 9)}`,
    createdAt: new Date().toISOString(),
    status: "scheduled",
  };

  const updated = [...workouts, newWorkout];

  if (!saveWorkouts(updated)) {
    throw new Error("Workout could not be saved.");
  }

  return updated;
}

export function updateWorkout(workoutId, changes) {
  const workouts = getWorkouts();

  const updated = workouts.map((workout) =>
    workout.id === workoutId
      ? { ...workout, ...changes }
      : workout
  );

  if (!saveWorkouts(updated)) {
    throw new Error("Workout could not be updated.");
  }

  return updated;
}
