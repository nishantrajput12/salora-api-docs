import React, { useMemo } from "react";
import { NAV_SECTIONS, ENDPOINTS } from "../data/endpoints";
import "./Sidebar.css";

const METHOD_CLASS = { GET: "get", POST: "post", PUT: "put", DELETE: "del" };

function SearchIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
      <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
    </svg>
  );
}

export default function Sidebar({ activeId, onNavigate, search, setSearch }) {
  const filtered = useMemo(() => {
    if (!search.trim()) return null;
    const q = search.toLowerCase();
    return Object.values(ENDPOINTS).filter(
      (ep) =>
        ep.name.toLowerCase().includes(q) ||
        ep.path.toLowerCase().includes(q) ||
        ep.method.toLowerCase().includes(q)
    );
  }, [search]);

  return (
    <aside className="sidebar">
      {/* Logo */}
      <div className="sidebar-header">
        <button className="logo" onClick={() => onNavigate("overview")}>
          <div className="logo-mark">S</div>
          <div className="logo-text-wrap">
            <span className="logo-name">Salora API</span>
            <span className="logo-version">Dev Reference</span>
          </div>
        </button>
      </div>

      {/* Search */}
      <div className="sidebar-search">
        <SearchIcon />
        <input
          type="text"
          placeholder="Search endpoints…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        {search && (
          <button className="search-clear" onClick={() => setSearch("")}>✕</button>
        )}
      </div>

      {/* Nav */}
      <nav className="sidebar-nav">
        {filtered ? (
          <>
            <div className="nav-label">Results ({filtered.length})</div>
            {filtered.length === 0 && (
              <p className="no-results">No endpoints found</p>
            )}
            {filtered.map((ep) => (
              <NavItem key={ep.id} id={ep.id} name={ep.name} method={ep.method} active={activeId === ep.id} onNavigate={onNavigate} />
            ))}
          </>
        ) : (
          <>
            <NavItem id="overview" name="Overview" icon="🏠" active={activeId === "overview"} onNavigate={onNavigate} />
            <NavItem id="authentication" name="Authentication" method="POST" active={activeId === "authentication"} onNavigate={onNavigate} />
            {NAV_SECTIONS.map((section) => (
              <React.Fragment key={section.label}>
                <div className="nav-label">{section.label}</div>
                {section.items.map((id) => {
                  const ep = ENDPOINTS[id];
                  if (!ep) return null;
                  return (
                    <NavItem
                      key={id}
                      id={id}
                      name={ep.name}
                      method={ep.method}
                      active={activeId === id}
                      onNavigate={onNavigate}
                    />
                  );
                })}
              </React.Fragment>
            ))}
          </>
        )}
      </nav>
    </aside>
  );
}

function NavItem({ id, name, method, icon, active, onNavigate }) {
  return (
    <button
      className={`nav-item${active ? " active" : ""}`}
      onClick={() => onNavigate(id)}
    >
      {method ? (
        <span className={`method-badge ${METHOD_CLASS[method] || "post"}`}>
          {method === "DELETE" ? "DEL" : method}
        </span>
      ) : icon ? (
        <span className="nav-icon">{icon}</span>
      ) : null}
      <span className="nav-label-text">{name}</span>
    </button>
  );
}
