import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Sponsor.css";
import { useAuth } from "../context/AuthContext";
import ApplyToSponsor from "./ApplyToSponsor";
import MySponsorships from "./MySponsorships";

const MENU_ITEMS = [
  { key: "MySponsorships", label: "My Sponsorships" },
  { key: "Apply", label: "Apply to Sponsor" },
];

function Sponsor() {
  const [activePage, setActivePage] = useState("MySponsorships");
  const [reloadKey, setReloadKey] = useState(0);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = () => {
    logout();
    navigate("/Login");
  };

  const renderContent = () => {
    switch (activePage) {
      case "MySponsorships":
        return <MySponsorships reloadKey={reloadKey} />;
      case "Apply":
        return (
          <ApplyToSponsor
            onApplied={() => {
              setReloadKey((k) => k + 1);
              setActivePage("MySponsorships");
            }}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="dashboard-container">
      <aside className="sidebar">
        <div className="logo">EpicFrame</div>
        <nav>
          <ul>
            {MENU_ITEMS.map((item) => (
              <li
                key={item.key}
                className={activePage === item.key ? "active" : ""}
                onClick={() => setActivePage(item.key)}
              >
                {item.label}
              </li>
            ))}
          </ul>
        </nav>
        <div className="sidebar-footer">
          <button className="signout" onClick={handleSignOut}>Sign Out</button>
        </div>
      </aside>
      <main className="main-content">
        <header className="dashboard-header">
          <h2 style={{ flex: 1 }}>Sponsor Dashboard</h2>
          <div className="user-info">{user?.name} (Sponsor)</div>
        </header>
        {renderContent()}
      </main>
    </div>
  );
}

export default Sponsor;
