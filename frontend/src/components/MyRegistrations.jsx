import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getMyRegistrations, updateRegistration } from "../services.api/registrationApi";
import { getAnnouncementsForEvent } from "../services.api/announcementApi";

const MyRegistrations = () => {
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [openAnnouncementsFor, setOpenAnnouncementsFor] = useState(null);
  const [announcements, setAnnouncements] = useState([]);
  const navigate = useNavigate();

  const load = () => {
    setLoading(true);
    setError("");
    getMyRegistrations()
      .then((res) => setRegistrations(res.data))
      .catch((err) => {
        console.error("Failed to load bookings:", err);
        setError(err.response?.data?.message || "Failed to load your bookings. Please try again.");
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const handleCancel = async (reg) => {
    if (!window.confirm(`Cancel your booking for "${reg.event?.title}"?`)) return;
    try {
      await updateRegistration(reg._id, { status: "cancelled" });
      load();
    } catch (err) {
      console.error("Failed to cancel booking:", err);
      setError(err.response?.data?.message || "Failed to cancel booking. Please try again.");
    }
  };

  const toggleAnnouncements = (reg) => {
    if (openAnnouncementsFor === reg._id) {
      setOpenAnnouncementsFor(null);
      return;
    }
    setOpenAnnouncementsFor(reg._id);
    getAnnouncementsForEvent(reg.event._id)
      .then((res) => setAnnouncements(res.data))
      .catch((err) => {
        console.error("Failed to load announcements:", err);
        setAnnouncements([]);
      });
  };

  const messageOrganizer = (reg) => {
    const organizer = reg.event?.organizer;
    if (!organizer) return;
    navigate(`/Inbox?with=${organizer._id}&name=${encodeURIComponent(organizer.name)}`);
  };

  return (
    <div style={{ maxWidth: "900px", margin: "40px auto", padding: "0 20px" }}>
      <h1>My Bookings</h1>

      {error && <p style={{ color: "#b91c1c" }}>{error}</p>}

      {loading ? (
        <p>Loading your bookings...</p>
      ) : error ? null : registrations.length === 0 ? (
        <p>You haven't booked any events yet.</p>
      ) : (
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th style={{ textAlign: "left", padding: "8px", borderBottom: "1px solid #ddd" }}>Event</th>
              <th style={{ textAlign: "left", padding: "8px", borderBottom: "1px solid #ddd" }}>Category</th>
              <th style={{ textAlign: "left", padding: "8px", borderBottom: "1px solid #ddd" }}>Date</th>
              <th style={{ textAlign: "left", padding: "8px", borderBottom: "1px solid #ddd" }}>Package</th>
              <th style={{ textAlign: "left", padding: "8px", borderBottom: "1px solid #ddd" }}>Guests</th>
              <th style={{ textAlign: "left", padding: "8px", borderBottom: "1px solid #ddd" }}>Status</th>
              <th style={{ textAlign: "left", padding: "8px", borderBottom: "1px solid #ddd" }}>Payment</th>
              <th style={{ textAlign: "left", padding: "8px", borderBottom: "1px solid #ddd" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {registrations.map((reg) => (
              <React.Fragment key={reg._id}>
                <tr>
                  <td style={{ padding: "8px", borderBottom: "1px solid #eee" }}>{reg.event?.title || "(deleted event)"}</td>
                  <td style={{ padding: "8px", borderBottom: "1px solid #eee" }}>{reg.event?.category}</td>
                  <td style={{ padding: "8px", borderBottom: "1px solid #eee" }}>
                    {reg.event?.startDate ? new Date(reg.event.startDate).toLocaleDateString() : "-"}
                  </td>
                  <td style={{ padding: "8px", borderBottom: "1px solid #eee" }}>{reg.ticketType}</td>
                  <td style={{ padding: "8px", borderBottom: "1px solid #eee" }}>{reg.guestsCount}</td>
                  <td style={{ padding: "8px", borderBottom: "1px solid #eee" }}>{reg.status}</td>
                  <td style={{ padding: "8px", borderBottom: "1px solid #eee" }}>{reg.paymentStatus}</td>
                  <td style={{ padding: "8px", borderBottom: "1px solid #eee" }}>
                    {reg.status !== "cancelled" && (
                      <button onClick={() => handleCancel(reg)}>Cancel</button>
                    )}{" "}
                    <button onClick={() => toggleAnnouncements(reg)}>
                      {openAnnouncementsFor === reg._id ? "Hide" : "View"} Announcements
                    </button>{" "}
                    <button onClick={() => messageOrganizer(reg)}>Message Organizer</button>
                  </td>
                </tr>
                {openAnnouncementsFor === reg._id && (
                  <tr>
                    <td colSpan="8" style={{ padding: "10px", background: "#f9f9f9" }}>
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
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default MyRegistrations;
