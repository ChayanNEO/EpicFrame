import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Organizer.css";
import { useAuth } from "../context/AuthContext";
import CreateEvent from "./CreateEvent";
import MyEvents from "./MyEvents";
import VenueResources from "./VenueResources";
import ScheduleAgenda from "./ScheduleAgenda";
import Attendees from "./Attendees";
import Sponsors from "./Sponsors";
import Communication from "./Communication";

const MENU_ITEMS = [
  { key: "MyEvents", label: "My Events" },
  { key: "CreateEvent", label: "Create Event" },
  { key: "Venue", label: "Venue & Resources" },
  { key: "Schedule", label: "Schedule & Agenda" },
  { key: "Attendees", label: "Attendees" },
  { key: "Sponsors", label: "Sponsors & Exhibitors" },
  { key: "Communication", label: "Communication" },
  { key: "Analytics", label: "Analytics", disabled: true },
];

function Organizer() {
  const [activePage, setActivePage] = useState("MyEvents");
  const [reloadKey, setReloadKey] = useState(0);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = () => {
    logout();
    navigate("/Login");
  };

  const renderContent = () => {
    switch (activePage) {
      case "MyEvents":
        return <MyEvents reloadKey={reloadKey} />;
      case "CreateEvent":
        return (
          <CreateEvent
            onCreated={() => {
              setReloadKey((k) => k + 1);
              setActivePage("MyEvents");
            }}
          />
        );
      case "Venue":
        return <VenueResources />;
      case "Schedule":
        return <ScheduleAgenda />;
      case "Attendees":
        return <Attendees />;
      case "Sponsors":
        return <Sponsors />;
      case "Communication":
        return <Communication />;
      default:
        return (
          <div className="coming-soon">
            This module is coming in a later phase.
          </div>
        );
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
                className={`${activePage === item.key ? "active" : ""} ${item.disabled ? "disabled" : ""}`}
                onClick={() => !item.disabled && setActivePage(item.key)}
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
          <h2 style={{ flex: 1 }}>Organizer Dashboard</h2>
          <div className="user-info">{user?.name} (Organizer)</div>
        </header>
        {renderContent()}
      </main>
    </div>
  );
}

export default Organizer;
