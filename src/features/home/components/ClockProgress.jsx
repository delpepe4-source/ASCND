import React from "react";

const RADIUS = 52;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export default function ClockProgress({ now }) {
  const secondsToday =
    now.getHours() * 3600 +
    now.getMinutes() * 60 +
    now.getSeconds() +
    now.getMilliseconds() / 1000;

  const progress = secondsToday / 86400;

  const offset = CIRCUMFERENCE * (1 - progress);

  return (
    <svg
      className="clock-ring"
      viewBox="0 0 120 120"
      aria-hidden="true"
    >
      <circle
        className="clock-track"
        cx="60"
        cy="60"
        r={RADIUS}
      />

      <circle
        className="clock-progress"
        cx="60"
        cy="60"
        r={RADIUS}
        strokeDasharray={CIRCUMFERENCE}
        strokeDashoffset={offset}
      />
    </svg>
  );
}
