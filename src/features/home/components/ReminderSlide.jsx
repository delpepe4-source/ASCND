import React from "react";

export default function ReminderSlide({ reminder }) {
  const [hours, minutes] = reminder.time
    .split(":")
    .map(Number);

  const period = hours >= 12 ? "PM" : "AM";
  const displayHours = hours % 12 || 12;

  return (
    <div className="reminder-content">
      <span className="reminder-label">
        Important
      </span>

      <h2 className="reminder-title">
        {reminder.title}
      </h2>

      {reminder.description && (
        <p className="reminder-description">
          {reminder.description}
        </p>
      )}

      <span className="reminder-time">
        {displayHours}:{String(minutes).padStart(2, "0")} {period}
      </span>
    </div>
  );
}
