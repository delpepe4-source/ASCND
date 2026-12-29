import React from "react";
import AppHeader from "./AppHeader.jsx";
import BottomNavigation from "./BottomNavigation.jsx";
import "./AppLayout.css";

export default function AppLayout({ children }) {
  return (
    <div className="app-layout">
      <AppHeader />

      <main className="app-main">
        {children}
      </main>

      <BottomNavigation />
    </div>
  );
}
