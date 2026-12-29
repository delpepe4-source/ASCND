

import React from "react";

const METRICS = [
  {
    label: "Weight",
    value: 75,
  },
  {
    label: "Reps",
    value: 60,
  },
  {
    label: "Volume",
    value: 82,
  },
];

export default function FitnessMetrics() {
  return (
    <section className="fitness-metrics-section">
      <div className="fitness-strength-progress">
        {METRICS.map((metric) => (
          <div className="fitness-strength-item" key={metric.label}>
            <div className="fitness-strength-label-row">
              <span className="fitness-strength-label">
                {metric.label}
              </span>

              <span className="fitness-strength-value">
                {metric.value}%
              </span>
            </div>

            <div
              className="fitness-strength-track"
              role="progressbar"
              aria-label={`${metric.label} progress`}
              aria-valuenow={metric.value}
              aria-valuemin="0"
              aria-valuemax="100"
            >
              <div
                className="fitness-strength-fill"
                style={{ width: `${metric.value}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
