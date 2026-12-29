import React from "react";

export default function ReminderSlide({ reminder }) {
  if (!reminder) return null;

  return (
    <div className="reminder-content">
      <span className="reminder-label">
        Important Reminder
      </span>

      <h2 className="reminder-title">
        {reminder.title}
      </h2>

      {reminder.description && (
        <p className="reminder-description">
          {reminder.description}
        </p>
      )}

      {reminder.time && (
        <span className="reminder-time">
          {reminder.time}
        </span>
      )}
    </div>
  );
}
