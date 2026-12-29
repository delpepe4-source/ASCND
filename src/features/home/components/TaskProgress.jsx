import React from "react";

const TASKS = [
  {
    id: "routine",
    name: "Daily Routine",
    progress: 75,
  },
  {
    id: "fitness",
    name: "Fitness",
    progress: 40,
  },
  {
    id: "growth",
    name: "Personal Growth",
    progress: 20,
  },
];

export default function TaskProgress() {
  return (
    <section className="tasks-section">
      <h2 className="tasks-heading luminous-white">
        Today's Task
      </h2>

      <div className="task-list">
        {TASKS.map((task) => (
          <div className="task-item" key={task.id}>
            <div className="task-info">
              <span className="task-name">
                {task.name}
              </span>

              <span className="task-percentage">
                {task.progress}%
              </span>
            </div>

            <div
              className="task-track"
              role="progressbar"
              aria-label={task.name}
              aria-valuenow={task.progress}
              aria-valuemin="0"
              aria-valuemax="100"
            >
              <div
                className="task-fill"
                style={{ width: `${task.progress}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
