import React, { useEffect, useState } from "react";
import { getMyEvents } from "../services.api/eventApi";
import {
  createAgendaItem,
  getAgendaForEvent,
  updateAgendaItem,
  deleteAgendaItem,
} from "../services.api/agendaApi";

const initialForm = {
  title: "",
  description: "",
  startTime: "",
  endTime: "",
  speaker: "",
  room: "",
};

const ScheduleAgenda = () => {
  const [myEvents, setMyEvents] = useState([]);
  const [selectedEventId, setSelectedEventId] = useState("");
  const [items, setItems] = useState([]);

  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    getMyEvents().then((res) => setMyEvents(res.data));
  }, []);

  const loadAgenda = (eventId) => {
    if (!eventId) {
      setItems([]);
      return;
    }
    getAgendaForEvent(eventId).then((res) => setItems(res.data));
  };

  useEffect(() => {
    loadAgenda(selectedEventId);
    setForm(initialForm);
    setEditingId(null);
    setMessage("");
  }, [selectedEventId]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    const payload = { ...form, event: selectedEventId };

    try {
      if (editingId) {
        await updateAgendaItem(editingId, payload);
        setMessage("✅ Agenda item updated.");
      } else {
        await createAgendaItem(payload);
        setMessage("✅ Agenda item added.");
      }
      setForm(initialForm);
      setEditingId(null);
      loadAgenda(selectedEventId);
    } catch (error) {
      setMessage(error.response?.data?.message || "❌ Failed to save agenda item.");
    }
  };

  const startEdit = (item) => {
    setEditingId(item._id);
    setForm({
      title: item.title,
      description: item.description || "",
      startTime: item.startTime.slice(0, 16),
      endTime: item.endTime.slice(0, 16),
      speaker: item.speaker || "",
      room: item.room || "",
    });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setForm(initialForm);
    setMessage("");
  };

  const handleDelete = async (item) => {
    if (!window.confirm(`Delete "${item.title}"?`)) return;
    await deleteAgendaItem(item._id);
    loadAgenda(selectedEventId);
  };

  return (
    <section>
      <h2>Schedule & Agenda Management</h2>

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
          <div className="event-table-card" style={{ marginTop: "16px" }}>
            <table className="event-table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Start</th>
                  <th>End</th>
                  <th>Speaker</th>
                  <th>Room</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {items.length > 0 ? (
                  items.map((item) => (
                    <tr key={item._id}>
                      <td>{item.title}</td>
                      <td>{new Date(item.startTime).toLocaleString()}</td>
                      <td>{new Date(item.endTime).toLocaleString()}</td>
                      <td>{item.speaker || "-"}</td>
                      <td>{item.room || "-"}</td>
                      <td className="row-actions">
                        <button onClick={() => startEdit(item)}>Edit</button>
                        <button className="delete-btn" onClick={() => handleDelete(item)}>Delete</button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" style={{ textAlign: "center" }}>No agenda items yet.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <form className="event-form" onSubmit={handleSubmit} style={{ marginTop: "16px" }}>
            <label>
              Title *
              <input name="title" value={form.title} onChange={handleChange} required />
            </label>

            <label>
              Description
              <textarea name="description" value={form.description} onChange={handleChange} rows={2} />
            </label>

            <div className="event-form-row">
              <label>
                Start Time *
                <input type="datetime-local" name="startTime" value={form.startTime} onChange={handleChange} required />
              </label>
              <label>
                End Time *
                <input type="datetime-local" name="endTime" value={form.endTime} onChange={handleChange} required />
              </label>
            </div>

            <div className="event-form-row">
              <label>
                Speaker
                <input name="speaker" value={form.speaker} onChange={handleChange} />
              </label>
              <label>
                Room
                <input name="room" value={form.room} onChange={handleChange} placeholder="e.g. Main Hall" />
              </label>
            </div>

            <div style={{ display: "flex", gap: "10px" }}>
              <button type="submit">{editingId ? "Update Item" : "Add Item"}</button>
              {editingId && (
                <button type="button" onClick={cancelEdit} style={{ background: "#999" }}>
                  Cancel
                </button>
              )}
            </div>

            {message && <p className="form-message">{message}</p>}
          </form>
        </>
      )}
    </section>
  );
};

export default ScheduleAgenda;
