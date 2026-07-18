import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getMySponsorships, deleteSponsor } from "../services.api/sponsorApi";
import { getAnnouncementsForEvent } from "../services.api/announcementApi";

const MySponsorships = ({ reloadKey }) => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openAnnouncementsFor, setOpenAnnouncementsFor] = useState(null);
  const [announcements, setAnnouncements] = useState([]);
  const navigate = useNavigate();

  const load = () => {
    setLoading(true);
    getMySponsorships()
      .then((res) => setApplications(res.data))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reloadKey]);

  const handleWithdraw = async (app) => {
    if (!window.confirm(`Withdraw your application for "${app.event?.title}"?`)) return;
    await deleteSponsor(app._id);
    load();
  };

  const toggleAnnouncements = (app) => {
    if (openAnnouncementsFor === app._id) {
      setOpenAnnouncementsFor(null);
      return;
    }
    setOpenAnnouncementsFor(app._id);
    getAnnouncementsForEvent(app.event._id).then((res) => setAnnouncements(res.data));
  };

  const messageOrganizer = (app) => {
    const organizer = app.event?.organizer;
    if (!organizer) return;
    navigate(`/Inbox?with=${organizer._id}&name=${encodeURIComponent(organizer.name)}`);
  };

  return (
    <section>
      <h2>My Sponsorships</h2>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="event-table-card">
          <table className="event-table">
            <thead>
              <tr>
                <th>Event</th>
                <th>Tier</th>
                <th>Status</th>
                <th>Booth</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {applications.length > 0 ? (
                applications.map((app) => (
                  <React.Fragment key={app._id}>
                    <tr>
                      <td>{app.event?.title || "(deleted event)"}</td>
                      <td>{app.tier}</td>
                      <td>
                        <span className={`status-badge status-${app.status === "applied" ? "draft" : app.status === "approved" ? "published" : "cancelled"}`}>
                          {app.status}
                        </span>
                      </td>
                      <td>{app.boothNumber || "-"}</td>
                      <td className="row-actions">
                        {app.status === "applied" && (
                          <button className="delete-btn" onClick={() => handleWithdraw(app)}>Withdraw</button>
                        )}
                        <button onClick={() => toggleAnnouncements(app)}>
                          {openAnnouncementsFor === app._id ? "Hide" : "View"} Announcements
                        </button>
                        <button onClick={() => messageOrganizer(app)}>Message Organizer</button>
                      </td>
                    </tr>
                    {openAnnouncementsFor === app._id && (
                      <tr>
                        <td colSpan="5" style={{ padding: "10px", background: "#f9f9f9" }}>
                          {announcements.length > 0 ? (
                            <ul style={{ margin: 0, paddingLeft: "18px" }}>
                              {announcements.map((a) => (
                                <li key={a._id}>
                                  <strong>{a.title}</strong>: {a.body}
                                </li>
                              ))}
                            </ul>
                          ) : (
                            <span>No announcements for this event yet.</span>
                          )}
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                ))
              ) : (
                <tr>
                  <td colSpan="5" style={{ textAlign: "center" }}>
                    You haven't applied to sponsor any events yet.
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

export default MySponsorships;
