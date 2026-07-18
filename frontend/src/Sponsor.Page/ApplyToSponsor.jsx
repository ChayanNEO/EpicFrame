import React, { useEffect, useState } from "react";
import { getEvents } from "../services.api/eventApi";
import { createSponsor } from "../services.api/sponsorApi";

const TIERS = ["platinum", "gold", "silver"];

const ApplyToSponsor = ({ onApplied }) => {
  const [events, setEvents] = useState([]);
  const [eventId, setEventId] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [tier, setTier] = useState("gold");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    getEvents().then((res) => {
      setEvents(res.data);
      if (res.data.length > 0) setEventId(res.data[0]._id);
    });
  }, []);

  const selectedEvent = events.find((ev) => ev._id === eventId);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setSubmitting(true);

    try {
      await createSponsor({ event: eventId, companyName, tier });
      setMessage("✅ Application submitted! Track it under My Sponsorships.");
      setCompanyName("");
      onApplied?.();
    } catch (error) {
      setMessage(error.response?.data?.message || "❌ Failed to submit application.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section>
      <h2>Apply to Sponsor an Event</h2>

      {events.length === 0 ? (
        <p>There are no published events open for sponsorship right now.</p>
      ) : (
        <form className="event-form" onSubmit={handleSubmit}>
          <label>
            Select Event *
            <select value={eventId} onChange={(e) => setEventId(e.target.value)} required>
              {events.map((ev) => (
                <option key={ev._id} value={ev._id}>
                  {ev.title} — {ev.category} ({new Date(ev.startDate).toLocaleDateString()})
                </option>
              ))}
            </select>
          </label>

          {selectedEvent && (
            <div className="form-message">
              Package: {selectedEvent.packageType} · Expected guests: {selectedEvent.expectedGuests || "-"}
            </div>
          )}

          <label>
            Company Name *
            <input value={companyName} onChange={(e) => setCompanyName(e.target.value)} required />
          </label>

          <label>
            Sponsorship Tier *
            <select value={tier} onChange={(e) => setTier(e.target.value)}>
              {TIERS.map((t) => (
                <option key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1)}</option>
              ))}
            </select>
          </label>

          <button type="submit" disabled={submitting}>
            {submitting ? "Submitting..." : "Submit Application"}
          </button>

          {message && <p className="form-message">{message}</p>}
        </form>
      )}
    </section>
  );
};

export default ApplyToSponsor;
