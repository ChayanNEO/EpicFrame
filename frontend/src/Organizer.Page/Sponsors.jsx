import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getMyEvents } from "../services.api/eventApi";
import { getSponsorsForEvent, updateSponsor } from "../services.api/sponsorApi";

const Sponsors = () => {
  const [myEvents, setMyEvents] = useState([]);
  const [selectedEventId, setSelectedEventId] = useState("");
  const [applications, setApplications] = useState([]);
  const [boothDrafts, setBoothDrafts] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    getMyEvents().then((res) => setMyEvents(res.data));
  }, []);

  const loadApplications = (eventId) => {
    if (!eventId) {
      setApplications([]);
      return;
    }
    getSponsorsForEvent(eventId).then((res) => setApplications(res.data));
  };

  useEffect(() => {
    loadApplications(selectedEventId);
  }, [selectedEventId]);

  const handleDecision = async (app, status) => {
    await updateSponsor(app._id, { status, boothNumber: boothDrafts[app._id] ?? app.boothNumber });
    loadApplications(selectedEventId);
  };

  const handleBoothChange = (app, value) => {
    setBoothDrafts({ ...boothDrafts, [app._id]: value });
  };

  const handleBoothSave = async (app) => {
    await updateSponsor(app._id, { boothNumber: boothDrafts[app._id] ?? app.boothNumber });
    loadApplications(selectedEventId);
  };

  const messageSponsor = (app) => {
    navigate(`/Inbox?with=${app.user._id}&name=${encodeURIComponent(app.user.name)}`);
  };

  return (
    <section>
      <h2>Sponsorship & Exhibitor Management</h2>

      <div className="event-form">
        <label>
          Select one of your events
          <select value={selectedEventId} onChange={(e) => setSelectedEventId(e.target.value)}>
            <option value="">-- choose an event --</option>
            {myEvents.map((ev) => (
              <option key={ev._id} value={ev._id}>{ev.title}</option>
            ))}
          </select>
        </label>
      </div>

      {selectedEventId && (
        <div className="event-table-card">
          <table className="event-table">
            <thead>
              <tr>
                <th>Company</th>
                <th>Contact</th>
                <th>Tier</th>
                <th>Status</th>
                <th>Booth</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {applications.length > 0 ? (
                applications.map((app) => (
                  <tr key={app._id}>
                    <td>{app.companyName}</td>
                    <td>{app.user?.name} ({app.user?.email})</td>
                    <td>{app.tier}</td>
                    <td>
                      <span className={`status-badge status-${app.status === "applied" ? "draft" : app.status === "approved" ? "published" : "cancelled"}`}>
                        {app.status}
                      </span>
                    </td>
                    <td>
                      <input
                        style={{ width: "80px" }}
                        value={boothDrafts[app._id] ?? app.boothNumber}
                        onChange={(e) => handleBoothChange(app, e.target.value)}
                        onBlur={() => handleBoothSave(app)}
                      />
                    </td>
                    <td className="row-actions">
                      {app.status !== "approved" && (
                        <button className="publish-btn" onClick={() => handleDecision(app, "approved")}>Approve</button>
                      )}
                      {app.status !== "declined" && (
                        <button className="delete-btn" onClick={() => handleDecision(app, "declined")}>Decline</button>
                      )}
                      <button onClick={() => messageSponsor(app)}>Message</button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" style={{ textAlign: "center" }}>No sponsor applications yet.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
};

export default Sponsors;
