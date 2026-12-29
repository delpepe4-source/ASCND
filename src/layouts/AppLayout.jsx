
import React from "react";

import AppHeader from "./AppHeader.jsx";
import BottomNavigation from "./BottomNavigation.jsx";

import "./AppLayout.css";

export default function AppLayout({
  children,
  activePage,
  onNavigate,
}) {
  return (
    <div className="app-layout">
      <AppHeader />

      <main className="app-main">
        {children}
      </main>

      <BottomNavigation
        activePage={activePage}
        onNavigate={onNavigate}
      />
    </div>
  );
}
