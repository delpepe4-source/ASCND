
import React from "react";

const NAV_ITEMS = [
  {
    label: "Home",
    icon: (
      <>
        <path d="m3 10 9-7 9 7" />
        <path d="M5 9v11h14V9" />
        <path d="M9 20v-7h6v7" />
      </>
    ),
  },
  {
    label: "Fitness",
    icon: (
      <>
        <path d="M6 5v14" />
        <path d="M4 7v10" />
        <path d="M8 7v10" />
        <path d="M18 5v14" />
        <path d="M16 7v10" />
        <path d="M20 7v10" />
        <path d="M8 12h8" />
      </>
    ),
  },
  {
    label: "Nourish",
    icon: (
      <>
        <path d="M12 3c-4 5-7 8-7 12a7 7 0 0 0 14 0c0-4-3-7-7-12Z" />
        <path d="M9 15c.4 1.5 1.4 2.3 3 2.5" />
      </>
    ),
  },
  {
    label: "Fortune",
    icon: (
      <>
        <rect x="3" y="6" width="18" height="14" rx="2" />
        <path d="M3 10h18M7 15h4" />
      </>
    ),
  },
  {
    label: "Rhythm",
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
  },
];

export default function BottomNavigation({
  activePage,
  onNavigate,
}) {
  return (
    <nav className="bottom-nav" aria-label="Main navigation">
      {NAV_ITEMS.map((item) => {
        const isActive = activePage === item.label;
        const isAvailable = ["Home", "Fitness"].includes(item.label);

        return (
          <div
            className={`nav-item ${isActive ? "active" : ""}`}
            key={item.label}
            role={isAvailable ? "button" : undefined}
            tabIndex={isAvailable ? 0 : undefined}
            aria-current={isActive ? "page" : undefined}
            aria-disabled={!isAvailable}
            onClick={() => {
              if (isAvailable) {
                onNavigate(item.label);
              }
            }}
            onKeyDown={(event) => {
              if (
                isAvailable &&
                (event.key === "Enter" || event.key === " ")
              ) {
                event.preventDefault();
                onNavigate(item.label);
              }
            }}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              {item.icon}
            </svg>

            <span>{item.label}</span>
          </div>
        );
      })}
    </nav>
  );
}
