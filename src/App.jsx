import React, { useState, useMemo } from "react";
import Sidebar from "./components/Sidebar";
import TopBar from "./components/TopBar";
import OverviewPage from "./components/OverviewPage";
import EndpointPage from "./components/EndpointPage";
import AuthPage from "./components/AuthPage";
import "./App.css";

export default function App() {
  const [activeId, setActiveId] = useState("overview");
  const [search, setSearch] = useState("");

  const navigate = (id) => {
    setActiveId(id);
    window.scrollTo(0, 0);
  };

  const renderContent = () => {
    if (activeId === "overview") return <OverviewPage onNavigate={navigate} />;
    if (activeId === "authentication") return <AuthPage />;
    return <EndpointPage endpointId={activeId} />;
  };

  return (
    <div className="app">
      <Sidebar activeId={activeId} onNavigate={navigate} search={search} setSearch={setSearch} />
      <div className="main">
        <TopBar activeId={activeId} />
        <div className="content">{renderContent()}</div>
      </div>
    </div>
  );
}
