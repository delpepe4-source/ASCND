
import React from "react";

export default function ProgressOverview() {
  const progress = 72;

  return (
    <section className="fitness-progress-section">
      <div className="fitness-section-heading">
        <h2>Progress Overview</h2>
      </div>

      <div className="fitness-gauge-wrap">
        <svg
          className="fitness-gauge"
          viewBox="0 0 140 80"
          role="img"
          aria-label={`Overall fitness progress ${progress}%`}
        >
          <path
            className="fitness-gauge-track"
            pathLength="100"
            d="M10 70 A60 60 0 0 1 130 70"
          />

          <path
            className="fitness-gauge-fill"
            pathLength="100"
            strokeDasharray={`${progress} 100`}
            d="M10 70 A60 60 0 0 1 130 70"
          />

          <text
            className="fitness-gauge-value"
            x="70"
            y="57"
            textAnchor="middle"
          >
            {progress}%
          </text>

          <text
            className="fitness-gauge-caption"
            x="70"
            y="68"
            textAnchor="middle"
          >
            OVERALL FITNESS
          </text>
        </svg>

        <p className="fitness-gauge-description">
          Your progress toward your fitness goals
        </p>
      </div>
    </section>
  );
}

