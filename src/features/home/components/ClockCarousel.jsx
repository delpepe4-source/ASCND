import React, { useEffect, useRef, useState } from "react";

import ClockDisplay from "./ClockDisplay.jsx";
import ClockProgress from "./ClockProgress.jsx";
import ReminderSlide from "./ReminderSlide.jsx";

function getDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

/* IMPORTANT REMINDERS */

const IMPORTANT_REMINDERS = [
  {
    id: "reminder-1",
    date: "2026-12-30",
    time: "08:00",
    title: "Review your priorities",
    description: "Keep your attention on what matters today.",
  },
  {
    id: "reminder-2",
    date: "2026-12-30",
    time: "14:00",
    title: "Stay consistent",
    description: "Small actions build long-term progress.",
  },
];

function getActiveReminders(now) {
  const today = getDateKey(now);

  return IMPORTANT_REMINDERS.filter(
    (reminder) => reminder.date === today
  );
}

export default function ClockCarousel() {
  const [now, setNow] = useState(() => new Date());
  const [activeIndex, setActiveIndex] = useState(0);

  const carouselRef = useRef(null);
  const scrollTimer = useRef(null);

  const activeReminders = getActiveReminders(now);

  const slides = [
    { id: "clock", type: "clock" },
    ...activeReminders.map((reminder) => ({
      id: reminder.id,
      type: "reminder",
      reminder,
    })),
  ];

  /* LIVE CLOCK */

  useEffect(() => {
    const interval = setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  /* KEEP SLIDE INDEX VALID */

  useEffect(() => {
    setActiveIndex((current) =>
      Math.min(current, slides.length - 1)
    );
  }, [slides.length]);

  /* INITIAL POSITION */

  useEffect(() => {
    const carousel = carouselRef.current;

    if (!carousel) return;

    carousel.scrollLeft = 0;
  }, []);

  /* NAVIGATE BETWEEN SLIDES */

  function goToSlide(index) {
    const carousel = carouselRef.current;

    if (!carousel || index < 0 || index >= slides.length) {
      return;
    }

    setActiveIndex(index);

    carousel.scrollTo({
      left: index * carousel.clientWidth,
      behavior: "smooth",
    });
  }

  /* SWIPE TRACKING */

  function handleScroll() {
    clearTimeout(scrollTimer.current);

    scrollTimer.current = setTimeout(() => {
      const carousel = carouselRef.current;

      if (!carousel || !carousel.clientWidth) return;

      const index = Math.round(
        carousel.scrollLeft / carousel.clientWidth
      );

      setActiveIndex(
        Math.max(0, Math.min(index, slides.length - 1))
      );
    }, 100);
  }

  useEffect(() => {
    return () => clearTimeout(scrollTimer.current);
  }, []);

  return (
    <section className="clock-section">
      <div className="clock-shell">
        <ClockProgress now={now} />

        <div
          className="clock-carousel"
          ref={carouselRef}
          onScroll={handleScroll}
        >
          <div className="carousel-track">
            {slides.map((slide) => (
              <div
                className="carousel-slide"
                key={slide.id}
              >
                {slide.type === "clock" ? (
                  <ClockDisplay now={now} />
                ) : (
                  <ReminderSlide reminder={slide.reminder} />
                )}
              </div>
            ))}
          </div>
        </div>

        <div
          className="carousel-indicators"
          aria-label="Clock and reminder slides"
        >
          {slides.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              className={`carousel-indicator ${
                index === activeIndex ? "active" : ""
              }`}
              aria-label={
                index === 0
                  ? "Show clock"
                  : `Show reminder ${index}`
              }
              aria-current={
                index === activeIndex ? "true" : undefined
              }
              onClick={() => goToSlide(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
