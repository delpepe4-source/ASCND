import React, { useEffect, useRef, useState } from "react";

/* CALENDAR EVENTS */

const CALENDAR_EVENTS = {
  "2027-01-01": "New Year's Day",
};

function getDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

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

  const [activeEventDate, setActiveEventDate] = useState(null);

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

  const activeEventTitle = activeEventDate
    ? CALENDAR_EVENTS[activeEventDate]
    : "";

  return (
    <section className="calendar-section">
      <div
        className="calendar-strip"
        ref={stripRef}
        aria-label="Calendar dates"
      >
        {dates.map((date, index) => {
          const isToday = index === 7;
          const dateKey = getDateKey(date);
          const eventTitle = CALENDAR_EVENTS[dateKey];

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
            <div
              key={dateKey}
              ref={isToday ? todayRef : null}
              className="calendar-day"
              role="group"
              aria-label={accessibleDate}
            >
              <div
                className={`day-circle ${isToday ? "today" : ""}`}
                aria-current={isToday ? "date" : undefined}
              >
                <span className="weekday">
                  {weekday}
                </span>

                <span className="calendar-date">
                  {date.getDate()}
                </span>
              </div>

              {eventTitle ? (
                <button
                  type="button"
                  className="calendar-event-trigger"
                  aria-label={`Show event: ${eventTitle}`}
                  aria-expanded={activeEventDate === dateKey}
                  onClick={() =>
                    setActiveEventDate(
                      activeEventDate === dateKey ? null : dateKey
                    )
                  }
                >
                  <span className="calendar-event-dot" />
                </button>
              ) : (
                <span className="calendar-event-spacer" />
              )}
            </div>
          );
        })}
      </div>

      <p className="calendar-event-title" aria-live="polite">
        {activeEventTitle}
      </p>
    </section>
  );
}
