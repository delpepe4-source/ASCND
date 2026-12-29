import React from "react";

export default function ClockDisplay({ now }) {
  const hours = now.getHours();
  const minutes = String(now.getMinutes()).padStart(2, "0");

  const period = hours >= 12 ? "PM" : "AM";
  const displayHours = hours % 12 || 12;

  return (
    <div className="clock-content">
      <span className="clock-time">
        {displayHours}:{minutes}
      </span>

      <span className="clock-period">
        {period}
      </span>
    </div>
  );
}
