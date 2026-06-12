import React from "react";
import { ENDPOINTS } from "../data/endpoints";
import "./TopBar.css";

export default function TopBar({ activeId }) {
  const ep = ENDPOINTS[activeId];
  const label =
    activeId === "overview"
      ? "Overview"
      : activeId === "authentication"
      ? "Authentication"
      : ep
      ? ep.name
      : activeId;

  return (
    <div className="topbar">
      <div className="breadcrumb">
        <span className="bc-root">Salora API</span>
        <span className="bc-sep">›</span>
        <span className="bc-current">{label}</span>
      </div>
      <div className="topbar-right">
        <span className="version-pill">v1.0 · Dev</span>
      </div>
    </div>
  );
}
