import React from "react";
import AscendWordmark from "../components/brand/AscendWordmark.jsx";

export default function App() {
  return (
    <div
      className="app"
      style={{
        display: "grid",
        placeItems: "center",
        width: "100%",
        height: "100%",
      }}
    >
      <main>
        <AscendWordmark />
      </main>
    </div>
  );
}
