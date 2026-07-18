import React, { useState } from "react";
import { createEvent } from "../services.api/eventApi";

const CATEGORIES = ["Birthday", "Wedding", "Anniversary", "Camping", "Virtual", "Hybrid"];
const PACKAGES = ["silver", "gold", "diamond"];

const initialForm = {
  title: "",
  description: "",
  category: "Birthday",
  packageType: "silver",
  status: "draft",
  startDate: "",
  endDate: "",
  expectedGuests: "",
  budget: "",
};

const CreateEvent = ({ onCreated }) => {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      await createEvent({
        ...form,
        expectedGuests: form.expectedGuests ? Number(form.expectedGuests) : 0,
        budget: form.budget ? Number(form.budget) : 0,
      });
      setMessage("✅ Event created successfully!");
      setForm(initialForm);
      onCreated?.();
    } catch (error) {
      setMessage(error.response?.data?.message || "❌ Failed to create event.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section>
      <h2>Create Event</h2>
      <form className="event-form" onSubmit={handleSubmit}>
        <label>
          Title *
          <input name="title" value={form.title} onChange={handleChange} required />
        </label>

        <label>
          Description
          <textarea name="description" value={form.description} onChange={handleChange} rows={3} />
        </label>

        <div className="event-form-row">
          <label>
            Category *
            <select name="category" value={form.category} onChange={handleChange}>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </label>

          <label>
            Package
            <select name="packageType" value={form.packageType} onChange={handleChange}>
              {PACKAGES.map((p) => (
                <option key={p} value={p}>{p.charAt(0).toUpperCase() + p.slice(1)}</option>
              ))}
            </select>
          </label>

          <label>
            Status
            <select name="status" value={form.status} onChange={handleChange}>
              <option value="draft">Draft</option>
              <option value="published">Published</option>
            </select>
          </label>
        </div>

        <div className="event-form-row">
          <label>
            Start Date *
            <input type="datetime-local" name="startDate" value={form.startDate} onChange={handleChange} required />
          </label>

          <label>
            End Date
            <input type="datetime-local" name="endDate" value={form.endDate} onChange={handleChange} />
          </label>
        </div>

        <div className="event-form-row">
          <label>
            Expected Guests
            <input type="number" min="0" name="expectedGuests" value={form.expectedGuests} onChange={handleChange} />
          </label>

          <label>
            Budget (₹)
            <input type="number" min="0" name="budget" value={form.budget} onChange={handleChange} />
          </label>
        </div>

        <button type="submit" disabled={loading}>
          {loading ? "Creating..." : "Create Event"}
        </button>

        {message && <p className="form-message">{message}</p>}
      </form>
    </section>
  );
};

export default CreateEvent;
