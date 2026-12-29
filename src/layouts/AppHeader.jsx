import React from "react";
import AscendWordmark from "../components/brand/AscendWordmark.jsx";

export default function AppHeader() {
  return (
    <header className="app-header">
      <AscendWordmark />

      <div className="header-actions">
        <span aria-label="Search">
          <svg viewBox="0 0 24 24">
            <circle cx="10.8" cy="10.8" r="6.8" />
            <path d="m16 16 4.5 4.5" />
          </svg>
        </span>

        <span aria-label="Menu">
          <svg viewBox="0 0 24 24">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </span>
      </div>
    </header>
  );
}
