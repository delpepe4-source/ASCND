
import React from "react";
import "./AscendWordmark.css";

export default function AscendWordmark({
  className = "",
}) {
  return (
    <div
      className={`ascend-wordmark ${className}`}
      aria-label="Ascend"
      role="img"
    >
      <span className="ascend-letter">ASC</span>

      <span className="ascend-e" aria-hidden="true">
        <span />
        <span />
        <span />
      </span>

      <span className="ascend-letter">ND</span>
    </div>
  );
}
