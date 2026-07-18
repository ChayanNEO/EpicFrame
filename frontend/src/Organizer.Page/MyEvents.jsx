import React, { useEffect, useState } from "react";
import { getMyEvents, updateEvent, deleteEvent } from "../services.api/eventApi";

const STATUSES = ["draft", "published", "ongoing", "completed", "cancelled"];

const MyEvents = ({ reloadKey }) => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchEvents = async () => {
    setLoading(true);
    try {
      const res = await getMyEvents();
      setEvents(res.data);
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load events.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reloadKey]);

  const handleStatusChange = async (event, status) => {
    await updateEvent(event._id, { status });
    fetchEvents();
  };

  const handleDelete = async (event) => {
    if (!window.confirm(`Delete "${event.title}"?`)) return;
    await deleteEvent(event._id);
    fetchEvents();
  };

  return (
    <section>
      <h2>My Events</h2>

      {loading && <p>Loading events...</p>}
      {error && <p className="form-message">{error}</p>}

      {!loading && !error && (
        <div className="event-table-card">
          <table className="event-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Category</th>
                <th>Package</th>
                <th>Start Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {events.length > 0 ? (
                events.map((ev) => (
                  <tr key={ev._id}>
                    <td>{ev.title}</td>
                    <td>{ev.category}</td>
                    <td>{ev.packageType}</td>
                    <td>{new Date(ev.startDate).toLocaleString()}</td>
                    <td>
                      <span className={`status-badge status-${ev.status}`}>{ev.status}</span>
                    </td>
                    <td className="row-actions">
                      <select
                        value={ev.status}
                        onChange={(e) => handleStatusChange(ev, e.target.value)}
                      >
                        {STATUSES.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                      <button className="delete-btn" onClick={() => handleDelete(ev)}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" style={{ textAlign: "center" }}>
                    No events yet — create your first one.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
};

export default MyEvents;
