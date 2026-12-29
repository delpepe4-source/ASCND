import React, { useEffect, useRef, useState } from "react";

function createCalendarDates() {
  const today = new Date();

  today.setHours(0, 0, 0, 0);

  const dates = [];

  for (let offset = -7; offset < 23; offset++) {
    const date = new Date(today);

    date.setDate(today.getDate() + offset);

    dates.push(date);
  }

  return dates;
}

export default function CalendarStrip() {
  const dates = createCalendarDates();

  const today = dates[7];

  const [selectedDate, setSelectedDate] = useState(today);

  const stripRef = useRef(null);
  const todayRef = useRef(null);

  /* CENTER TODAY ON INITIAL LOAD */

  useEffect(() => {
    const centerToday = () => {
      const strip = stripRef.current;
      const todayElement = todayRef.current;

      if (!strip || !todayElement) return;

      strip.scrollLeft =
        todayElement.offsetLeft -
        (strip.clientWidth - todayElement.clientWidth) / 2;
    };

    const frame = requestAnimationFrame(centerToday);

    window.addEventListener("resize", centerToday);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", centerToday);
    };
  }, []);

  return (
    <section className="calendar-section">
      <div
        className="calendar-strip"
        ref={stripRef}
        aria-label="Calendar dates"
      >
        {dates.map((date, index) => {
          const isToday = index === 7;

          const isSelected =
            date.toDateString() === selectedDate.toDateString();

          const weekday = new Intl.DateTimeFormat("en-US", {
            weekday: "short",
          }).format(date);

          const accessibleDate = new Intl.DateTimeFormat("en-US", {
            weekday: "long",
            month: "long",
            day: "numeric",
            year: "numeric",
          }).format(date);

          return (
            <button
              key={date.toISOString()}
              ref={isToday ? todayRef : null}
              type="button"
              className={`calendar-day ${
                isSelected ? "selected" : ""
              }`}
              aria-label={accessibleDate}
              aria-pressed={isSelected}
              onClick={() => setSelectedDate(date)}
            >
              <span className="day-circle">
                <span className="weekday">
                  {weekday}
                </span>

                <span className="calendar-date">
                  {date.getDate()}
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
