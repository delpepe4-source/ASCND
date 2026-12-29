
import React from "react";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function WeeklyActivity() {
  return (
    <section className="fitness-week-section">
      <div className="fitness-section-heading">
        <h2>This Week</h2>
      </div>

      <div className="fitness-graph-wrap">
        <svg
          className="fitness-graph"
          viewBox="0 0 320 105"
          preserveAspectRatio="none"
          role="img"
          aria-label="Weekly fitness activity trend"
        >
          <defs>
            <linearGradient
              id="fitnessGraphFill"
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop
                offset="0%"
                stopColor="#FAF9F6"
                stopOpacity=".10"
              />

              <stop
                offset="100%"
                stopColor="#FAF9F6"
                stopOpacity="0"
              />
            </linearGradient>
          </defs>

          <line className="fitness-graph-grid" x1="0" y1="15" x2="320" y2="15" />
          <line className="fitness-graph-grid" x1="0" y1="48" x2="320" y2="48" />
          <line className="fitness-graph-grid" x1="0" y1="82" x2="320" y2="82" />

          <path
            className="fitness-graph-area"
            fill="url(#fitnessGraphFill)"
            d="
              M10 83
              C27 78, 43 72, 60 68
              S94 55, 110 51
              S144 58, 160 65
              S194 51, 210 46
              S244 34, 260 29
              S294 18, 310 14
              L310 92 L10 92 Z
            "
          />

          <path
            className="fitness-graph-line"
            d="
              M10 83
              C27 78, 43 72, 60 68
              S94 55, 110 51
              S144 58, 160 65
              S194 51, 210 46
              S244 34, 260 29
              S294 18, 310 14
            "
          />

          {[
            [10, 83],
            [60, 68],
            [110, 51],
            [160, 65],
            [210, 46],
            [260, 29],
            [310, 14],
          ].map(([x, y], index) => (
            <circle
              className="fitness-graph-point"
              key={index}
              cx={x}
              cy={y}
              r="2"
            />
          ))}
        </svg>

        <div className="fitness-graph-labels">
          {DAYS.map((day) => (
            <span key={day}>{day}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

