import React, { useEffect, useState } from "react";
import { getMyEvents } from "../services.api/eventApi";
import { createAnnouncement, getAnnouncementsForEvent } from "../services.api/announcementApi";

const AUDIENCES = ["all", "attendees", "sponsors"];

const Communication = () => {
  const [myEvents, setMyEvents] = useState([]);
  const [selectedEventId, setSelectedEventId] = useState("");
  const [announcements, setAnnouncements] = useState([]);

  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [audience, setAudience] = useState("all");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    getMyEvents().then((res) => setMyEvents(res.data));
  }, []);

  const loadAnnouncements = (eventId) => {
    if (!eventId) {
      setAnnouncements([]);
      return;
    }
    getAnnouncementsForEvent(eventId).then((res) => setAnnouncements(res.data));
  };

  useEffect(() => {
    loadAnnouncements(selectedEventId);
    setMessage("");
  }, [selectedEventId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setSubmitting(true);

    try {
      await createAnnouncement({ event: selectedEventId, title, body, audience });
      setMessage("✅ Announcement posted.");
      setTitle("");
      setBody("");
      loadAnnouncements(selectedEventId);
    } catch (error) {
      setMessage(error.response?.data?.message || "❌ Failed to post announcement.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section>
      <h2>Communication & Collaboration</h2>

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
        <>
          <form className="event-form" onSubmit={handleSubmit} style={{ marginTop: "16px" }}>
            <label>
              Title *
              <input value={title} onChange={(e) => setTitle(e.target.value)} required />
            </label>
            <label>
              Message *
              <textarea value={body} onChange={(e) => setBody(e.target.value)} rows={3} required />
            </label>
            <label>
              Audience
              <select value={audience} onChange={(e) => setAudience(e.target.value)}>
                {AUDIENCES.map((a) => (
                  <option key={a} value={a}>{a}</option>
                ))}
              </select>
            </label>
            <button type="submit" disabled={submitting}>
              {submitting ? "Posting..." : "Post Announcement"}
            </button>
            {message && <p className="form-message">{message}</p>}
          </form>

          <div className="event-table-card" style={{ marginTop: "16px" }}>
            <table className="event-table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Message</th>
                  <th>Audience</th>
                  <th>Posted</th>
                </tr>
              </thead>
              <tbody>
                {announcements.length > 0 ? (
                  announcements.map((a) => (
                    <tr key={a._id}>
                      <td>{a.title}</td>
                      <td>{a.body}</td>
                      <td>{a.audience}</td>
                      <td>{new Date(a.createdAt).toLocaleString()}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" style={{ textAlign: "center" }}>No announcements posted yet.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </>
      )}
    </section>
  );
};

export default Communication;
