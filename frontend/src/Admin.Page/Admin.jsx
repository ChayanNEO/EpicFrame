import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Admin.css";
import { getEvents } from "../services.api/eventApi";
import { useAuth } from "../context/AuthContext";

function AdminEvents() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getEvents()
      .then((res) => setEvents(res.data))
      .catch((err) => setError(err.response?.data?.message || "Failed to load events."))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading events...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="table-card" style={{ background: "#fff", borderRadius: 14, padding: 18 }}>
      <h4>All Events</h4>
      <table>
        <thead>
          <tr>
            <th>Title</th>
            <th>Category</th>
            <th>Organizer</th>
            <th>Status</th>
            <th>Start Date</th>
          </tr>
        </thead>
        <tbody>
          {events.length > 0 ? (
            events.map((ev) => (
              <tr key={ev._id}>
                <td>{ev.title}</td>
                <td>{ev.category}</td>
                <td>{ev.organizer?.name || "-"}</td>
                <td>{ev.status}</td>
                <td>{new Date(ev.startDate).toLocaleDateString()}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" style={{ textAlign: "center" }}>No events found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

function Admin() {
  const [activePage, setActivePage] = useState("Dashboard");
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = () => {
    logout();
    navigate("/Login");
  };

  const menuItems = [
    "Dashboard", "Bookings", "Invoices", "Inbox",
    "Calendar", "Events", "Financials", "Gallery", "Feedback"
  ];

  const pageContent = {
    Dashboard: (
      <section>
        {/* Place your full dashboard JSX here ✅ */}
        <header className="dashboard-header">
          <h2>Dashboard</h2>
          <input type="text" placeholder="Search anything" className="search-bar" />
          <div className="user-info">
            <span className="role">Admin</span>
          </div>
        </header>
      </section>
    ),
    Bookings: <div>Bookings content here</div>,
    Invoices: <div>Invoices content here</div>,
    Inbox: <div>Inbox content here</div>,
    Calendar: <div>Calendar content here</div>,
    Events: <AdminEvents />,
    Financials: <div>Financials content here</div>,
    Gallery: <div>Gallery content here</div>,
    Feedback: <div>Feedback content here</div>,
  };

  return (
    <div className="dashboard-container">
      <aside className="sidebar">
        <div className="logo">EpicFrame</div>
        <nav>
          <ul>
            {menuItems.map(item => (
              <li
                key={item}
                className={activePage === item ? "active" : ""}
                onClick={() => setActivePage(item)}
              >
                {item}
              </li>
            ))}
          </ul>
        </nav>
        <div className="sidebar-footer">
          <button className="signout" onClick={handleSignOut}>Sign Out</button>
        </div>
      </aside>
      <main className="main-content">
        {pageContent[activePage]}
      </main>
    </div>
  );
}

export default Admin;
