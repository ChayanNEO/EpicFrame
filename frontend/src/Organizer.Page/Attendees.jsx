import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getMyEvents } from "../services.api/eventApi";
import {
  getRegistrationsForEvent,
  updateRegistration,
  deleteRegistration,
} from "../services.api/registrationApi";

const STATUSES = ["pending", "confirmed", "checked-in", "cancelled"];
const PAYMENT_STATUSES = ["unpaid", "paid", "refunded"];

const Attendees = () => {
  const [myEvents, setMyEvents] = useState([]);
  const [selectedEventId, setSelectedEventId] = useState("");
  const [registrations, setRegistrations] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    getMyEvents().then((res) => setMyEvents(res.data));
  }, []);

  const loadRoster = (eventId) => {
    if (!eventId) {
      setRegistrations([]);
      return;
    }
    getRegistrationsForEvent(eventId).then((res) => setRegistrations(res.data));
  };

  useEffect(() => {
    loadRoster(selectedEventId);
  }, [selectedEventId]);

  const handleStatusChange = async (reg, status) => {
    await updateRegistration(reg._id, { status });
    loadRoster(selectedEventId);
  };

  const handlePaymentChange = async (reg, paymentStatus) => {
    await updateRegistration(reg._id, { paymentStatus });
    loadRoster(selectedEventId);
  };

  const handleDelete = async (reg) => {
    if (!window.confirm(`Remove ${reg.attendee?.name}'s registration?`)) return;
    await deleteRegistration(reg._id);
    loadRoster(selectedEventId);
  };

  const messageAttendee = (reg) => {
    navigate(`/Inbox?with=${reg.attendee._id}&name=${encodeURIComponent(reg.attendee.name)}`);
  };

  const totalGuests = registrations
    .filter((r) => r.status !== "cancelled")
    .reduce((sum, r) => sum + r.guestsCount, 0);

  const selectedEvent = myEvents.find((ev) => ev._id === selectedEventId);

  return (
    <section>
      <h2>Attendee Management</h2>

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
          <p style={{ margin: "12px 0" }}>
            Total registered guests: <strong>{totalGuests}</strong>
            {selectedEvent?.expectedGuests ? ` / ${selectedEvent.expectedGuests} expected` : ""}
          </p>

          <div className="event-table-card">
            <table className="event-table">
              <thead>
                <tr>
                  <th>Attendee</th>
                  <th>Email</th>
                  <th>Package</th>
                  <th>Guests</th>
                  <th>Status</th>
                  <th>Payment</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {registrations.length > 0 ? (
                  registrations.map((reg) => (
                    <tr key={reg._id}>
                      <td>{reg.attendee?.name}</td>
                      <td>{reg.attendee?.email}</td>
                      <td>{reg.ticketType}</td>
                      <td>{reg.guestsCount}</td>
                      <td>
                        <select value={reg.status} onChange={(e) => handleStatusChange(reg, e.target.value)}>
                          {STATUSES.map((s) => (
                            <option key={s} value={s}>{s}</option>
                          ))}
                        </select>
                      </td>
                      <td>
                        <select value={reg.paymentStatus} onChange={(e) => handlePaymentChange(reg, e.target.value)}>
                          {PAYMENT_STATUSES.map((p) => (
                            <option key={p} value={p}>{p}</option>
                          ))}
                        </select>
                      </td>
                      <td className="row-actions">
                        <button className="delete-btn" onClick={() => handleDelete(reg)}>Remove</button>
                        <button onClick={() => messageAttendee(reg)}>Message</button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7" style={{ textAlign: "center" }}>No registrations yet.</td>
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

export default Attendees;
