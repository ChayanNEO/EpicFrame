import React, { useEffect, useState } from "react";
import "./BookingForm.css";
import { getEvents } from "../services.api/eventApi";
import { createRegistration } from "../services.api/registrationApi";

export default function BookingPage() {
  const [events, setEvents] = useState([]);
  const [loadingEvents, setLoadingEvents] = useState(true);
  const [eventId, setEventId] = useState("");
  const [guestsCount, setGuestsCount] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    getEvents()
      .then((res) => {
        setEvents(res.data);
        if (res.data.length > 0) setEventId(res.data[0]._id);
      })
      .finally(() => setLoadingEvents(false));
  }, []);

  const selectedEvent = events.find((ev) => ev._id === eventId);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setSubmitting(true);

    try {
      await createRegistration({ event: eventId, guestsCount: Number(guestsCount) || 1 });
      setMessage("✅ Booking confirmed! You can review it under My Bookings.");
    } catch (error) {
      setMessage(error.response?.data?.message || "❌ Failed to submit booking.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="booking-page">
      <h1 className="booking-title"> Book Here </h1>

      {loadingEvents ? (
        <p>Loading available events...</p>
      ) : events.length === 0 ? (
        <p>There are no published events open for booking right now.</p>
      ) : (
        <form className="booking-form" onSubmit={handleSubmit}>
          <div className="form-section">
            <label>Select Event *</label>
            <select value={eventId} onChange={(e) => setEventId(e.target.value)} required>
              {events.map((ev) => (
                <option key={ev._id} value={ev._id}>
                  {ev.title} — {ev.category} ({new Date(ev.startDate).toLocaleDateString()})
                </option>
              ))}
            </select>
          </div>

          {selectedEvent && (
            <div className="package-summary">
              <p><strong>Category:</strong> {selectedEvent.category}</p>
              <p><strong>Package:</strong> {selectedEvent.packageType}</p>
              <p><strong>Date:</strong> {new Date(selectedEvent.startDate).toLocaleString()}</p>
              {selectedEvent.venue && (
                <p><strong>Venue:</strong> {selectedEvent.venue.name}</p>
              )}
            </div>
          )}

          <div className="form-section">
            <label>Number of Guests *</label>
            <input
              type="number"
              min="1"
              value={guestsCount}
              onChange={(e) => setGuestsCount(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="submit-btn" disabled={submitting}>
            {submitting ? "Submitting..." : "Confirm Booking"}
          </button>

          {message && <p style={{ marginTop: "14px" }}>{message}</p>}
        </form>
      )}
    </div>
  );
}
