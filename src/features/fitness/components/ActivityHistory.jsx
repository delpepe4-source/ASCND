
import React from "react";

const HISTORY = [
  { week: "W1", progress: 38 },
  { week: "W2", progress: 56 },
  { week: "W3", progress: 48 },
  { week: "W4", progress: 76 },
  { week: "W5", progress: 62 },
  { week: "W6", progress: 88 },
  { week: "W7", progress: 69 },
  { week: "W8", progress: 100 },
];

export default function ActivityHistory() {
  return (
    <section className="fitness-history-section">
      <div className="fitness-section-heading">
        <h2>Activity History</h2>
      </div>

      <div className="fitness-history-chart">
        {HISTORY.map((item) => (
          <div className="fitness-history-column" key={item.week}>
            <div
              className="fitness-activity-bar-track"
              role="img"
              aria-label={`${item.week}: ${item.progress}% activity`}
            >
              <div
                className="fitness-activity-bar-fill"
                style={{ height: `${item.progress}%` }}
              />
            </div>

            <span className="fitness-history-label">
              {item.week}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
