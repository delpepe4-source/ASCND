
import React, { useState } from "react";

import "./WorkoutPlannerPage.css";

function dateOnly(date) {
  return new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate()
  );
}

function dateKey(date) {
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");
}

export default function WorkoutPlannerPage({
  selectedDate,
  onDateChange,
  onScheduleWorkout,
}) {
  const today = dateOnly(new Date());

  const [displayedMonth, setDisplayedMonth] = useState(
    () => new Date(today.getFullYear(), today.getMonth(), 1)
  );

  const [showSchedules, setShowSchedules] = useState(false);

  const selectedIsPast =
    dateOnly(selectedDate).getTime() < today.getTime();

  const isToday = (date) =>
    dateKey(date) === dateKey(today);

  const isSelected = (date) =>
    dateKey(date) === dateKey(selectedDate);

  const changeMonth = (amount) => {
    setDisplayedMonth(
      (current) =>
        new Date(
          current.getFullYear(),
          current.getMonth() + amount,
          1
        )
    );
  };

  const monthLabel = displayedMonth.toLocaleDateString(
    undefined,
    {
      month: "long",
      year: "numeric",
    }
  );

  const selectedDateLabel = selectedDate.toLocaleDateString(
    undefined,
    {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    }
  );

  const daysInMonth = new Date(
    displayedMonth.getFullYear(),
    displayedMonth.getMonth() + 1,
    0
  ).getDate();

  const mondayOffset =
    (new Date(
      displayedMonth.getFullYear(),
      displayedMonth.getMonth(),
      1
    ).getDay() + 6) % 7;

  const calendarDays = [
    ...Array.from(
      { length: mondayOffset },
      (_, index) => ({
        key: `blank-${index}`,
        empty: true,
      })
    ),

    ...Array.from(
      { length: daysInMonth },
      (_, index) => ({
        key: `${displayedMonth.getFullYear()}-${displayedMonth.getMonth()}-${index + 1}`,
        date: new Date(
          displayedMonth.getFullYear(),
          displayedMonth.getMonth(),
          index + 1
        ),
        empty: false,
      })
    ),
  ];

  const openSchedule = () => {
    if (!selectedIsPast) {
      onScheduleWorkout();
    }
  };

  if (showSchedules) {
    return (
      <div className="workout-planner-page">
        <button
          className="wp-back-button"
          type="button"
          onClick={() => setShowSchedules(false)}
        >
          <span aria-hidden="true">‹</span>
          Back
        </button>

        <h1 className="wp-schedule-title">Schedules</h1>

        <section className="wp-schedule-group">
          <h2>Current</h2>
          <p>No current workouts.</p>
        </section>

        <section className="wp-schedule-group">
          <h2>Upcoming</h2>
          <p>No upcoming workouts.</p>
        </section>

        <section className="wp-schedule-group">
          <h2>Recent</h2>
          <p>No recent workouts.</p>
        </section>
      </div>
    );
  }

  return (
    <div className="workout-planner-page">
      <h1 className="wp-page-title">Plan your Workout</h1>

      <section className="wp-today-section">
        <div className="wp-section-heading">
          <h2>TODAY'S SCHEDULE</h2>

          <button
            className="wp-view-schedules"
            type="button"
            onClick={() => setShowSchedules(true)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M2.5 12s3.4-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.4 6.5-9.5 6.5S2.5 12 2.5 12Z" />
              <circle cx="12" cy="12" r="2.8" />
            </svg>
            Schedules
          </button>
        </div>

        <div className="wp-today-empty">
          No workout scheduled for today.
        </div>
      </section>

      <section className="wp-calendar-section">
        <h2 className="wp-calendar-heading">
          Training Calendar
        </h2>

        <div className="wp-calendar-top">
          <div className="wp-month-label">
            {monthLabel}
          </div>

          <div className="wp-month-controls">
            <button
              type="button"
              aria-label="Previous month"
              onClick={() => changeMonth(-1)}
            >
              ‹
            </button>

            <button
              type="button"
              aria-label="Next month"
              onClick={() => changeMonth(1)}
            >
              ›
            </button>
          </div>
        </div>

        <div className="wp-weekdays">
          {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(
            (day) => (
              <span key={day}>{day}</span>
            )
          )}
        </div>

        <div className="wp-calendar-grid">
          {calendarDays.map((item) => {
            if (item.empty) {
              return (
                <div
                  className="wp-calendar-empty"
                  key={item.key}
                />
              );
            }

            const past =
              dateOnly(item.date).getTime() <
              today.getTime();

            const todayCell = isToday(item.date);
            const selected = isSelected(item.date);

            return (
              <div
                className="wp-calendar-cell"
                key={item.key}
              >
                <button
                  type="button"
                  className={[
                    "wp-calendar-day",
                    past ? "past" : "",
                    todayCell ? "today" : "",
                    selected ? "selected" : "",
                  ].filter(Boolean).join(" ")}
                  aria-label={item.date.toDateString()}
                  aria-pressed={selected}
                  onClick={() => onDateChange(item.date)}
                >
                  {item.date.getDate()}
                </button>

                {selected && !past && (
                  <button
                    type="button"
                    className="wp-calendar-plus"
                    aria-label={`Schedule workout for ${item.date.toDateString()}`}
                    onClick={openSchedule}
                  >
                    +
                  </button>
                )}
              </div>
            );
          })}
        </div>

        <div className="wp-selected-date">
          <div>
            <div className="wp-selected-date-label">
              Selected date
            </div>

            <div className="wp-selected-date-value">
              {selectedDateLabel}
            </div>
          </div>

          <div className="wp-date-status">
            {selectedIsPast
              ? "Review only"
              : isToday(selectedDate)
                ? "Today"
                : "Available"}
          </div>
        </div>

        {!selectedIsPast ? (
          <button
            className="wp-schedule-button"
            type="button"
            onClick={openSchedule}
          >
            + Schedule Workout
          </button>
        ) : (
          <div className="wp-past-message">
            Past dates are available for review only.
          </div>
        )}
      </section>
    </div>
  );
}

