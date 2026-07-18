import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import {
  createVenue,
  getVenues,
  updateVenue,
  deleteVenue,
} from "../services.api/venueApi";
import { getMyEvents, assignVenue } from "../services.api/eventApi";
import {
  createResource,
  getResourcesForEvent,
  deleteResource,
} from "../services.api/resourceApi";

const initialVenueForm = { name: "", address: "", capacity: "", pricePerDay: "", amenities: "" };
const initialResourceForm = { name: "", type: "equipment", quantity: 1, cost: "" };
const RESOURCE_TYPES = ["equipment", "staff", "catering", "decor", "transport", "other"];

const VenueResources = () => {
  const { user } = useAuth();

  const [venues, setVenues] = useState([]);
  const [venueForm, setVenueForm] = useState(initialVenueForm);
  const [editingVenueId, setEditingVenueId] = useState(null);
  const [venueMessage, setVenueMessage] = useState("");

  const [myEvents, setMyEvents] = useState([]);
  const [selectedEventId, setSelectedEventId] = useState("");
  const [selectedVenueId, setSelectedVenueId] = useState("");
  const [assignMessage, setAssignMessage] = useState("");

  const [resources, setResources] = useState([]);
  const [resourceForm, setResourceForm] = useState(initialResourceForm);

  const loadVenues = () => {
    getVenues().then((res) => setVenues(res.data));
  };

  const loadMyEvents = () => {
    getMyEvents().then((res) => setMyEvents(res.data));
  };

  useEffect(() => {
    loadVenues();
    loadMyEvents();
  }, []);

  const selectedEvent = myEvents.find((ev) => ev._id === selectedEventId);

  useEffect(() => {
    if (selectedEvent) {
      setSelectedVenueId(selectedEvent.venue?._id || "");
      getResourcesForEvent(selectedEventId).then((res) => setResources(res.data));
    } else {
      setResources([]);
      setSelectedVenueId("");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedEventId]);

  // --- Venue catalog ---
  const handleVenueChange = (e) => {
    setVenueForm({ ...venueForm, [e.target.name]: e.target.value });
  };

  const handleVenueSubmit = async (e) => {
    e.preventDefault();
    setVenueMessage("");
    const payload = {
      name: venueForm.name,
      address: venueForm.address,
      capacity: Number(venueForm.capacity),
      pricePerDay: venueForm.pricePerDay ? Number(venueForm.pricePerDay) : 0,
      amenities: venueForm.amenities
        ? venueForm.amenities.split(",").map((a) => a.trim()).filter(Boolean)
        : [],
    };

    try {
      if (editingVenueId) {
        await updateVenue(editingVenueId, payload);
        setVenueMessage("✅ Venue updated.");
      } else {
        await createVenue(payload);
        setVenueMessage("✅ Venue added to catalog.");
      }
      setVenueForm(initialVenueForm);
      setEditingVenueId(null);
      loadVenues();
    } catch (error) {
      setVenueMessage(error.response?.data?.message || "❌ Failed to save venue.");
    }
  };

  const startEditVenue = (venue) => {
    setEditingVenueId(venue._id);
    setVenueForm({
      name: venue.name,
      address: venue.address,
      capacity: venue.capacity,
      pricePerDay: venue.pricePerDay,
      amenities: (venue.amenities || []).join(", "),
    });
  };

  const cancelEditVenue = () => {
    setEditingVenueId(null);
    setVenueForm(initialVenueForm);
  };

  const handleDeleteVenue = async (venue) => {
    if (!window.confirm(`Delete venue "${venue.name}"?`)) return;
    await deleteVenue(venue._id);
    loadVenues();
  };

  // --- Venue assignment ---
  const handleAssignVenue = async () => {
    setAssignMessage("");
    try {
      await assignVenue(selectedEventId, selectedVenueId || null);
      setAssignMessage(selectedVenueId ? "✅ Venue assigned." : "✅ Venue cleared.");
      loadMyEvents();
    } catch (error) {
      setAssignMessage(error.response?.data?.message || "❌ Failed to assign venue.");
    }
  };

  // --- Resources ---
  const handleResourceChange = (e) => {
    setResourceForm({ ...resourceForm, [e.target.name]: e.target.value });
  };

  const handleAddResource = async (e) => {
    e.preventDefault();
    await createResource({
      event: selectedEventId,
      name: resourceForm.name,
      type: resourceForm.type,
      quantity: Number(resourceForm.quantity) || 1,
      cost: Number(resourceForm.cost) || 0,
    });
    setResourceForm(initialResourceForm);
    getResourcesForEvent(selectedEventId).then((res) => setResources(res.data));
  };

  const handleDeleteResource = async (resource) => {
    await deleteResource(resource._id);
    getResourcesForEvent(selectedEventId).then((res) => setResources(res.data));
  };

  return (
    <section>
      <h2>Venue & Resource Management</h2>

      {/* Venue catalog */}
      <h3>Venue Catalog</h3>
      <form className="event-form" onSubmit={handleVenueSubmit}>
        <label>
          Name *
          <input name="name" value={venueForm.name} onChange={handleVenueChange} required />
        </label>
        <label>
          Address *
          <input name="address" value={venueForm.address} onChange={handleVenueChange} required />
        </label>
        <div className="event-form-row">
          <label>
            Capacity *
            <input type="number" min="1" name="capacity" value={venueForm.capacity} onChange={handleVenueChange} required />
          </label>
          <label>
            Price / day (₹)
            <input type="number" min="0" name="pricePerDay" value={venueForm.pricePerDay} onChange={handleVenueChange} />
          </label>
        </div>
        <label>
          Amenities (comma separated)
          <input name="amenities" value={venueForm.amenities} onChange={handleVenueChange} placeholder="parking, stage, AC" />
        </label>
        <div style={{ display: "flex", gap: "10px" }}>
          <button type="submit">{editingVenueId ? "Update Venue" : "Add Venue"}</button>
          {editingVenueId && (
            <button type="button" onClick={cancelEditVenue} style={{ background: "#999" }}>
              Cancel
            </button>
          )}
        </div>
        {venueMessage && <p className="form-message">{venueMessage}</p>}
      </form>

      <div className="event-table-card" style={{ marginTop: "16px" }}>
        <table className="event-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Address</th>
              <th>Capacity</th>
              <th>Price/day</th>
              <th>Managed By</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {venues.length > 0 ? (
              venues.map((v) => (
                <tr key={v._id}>
                  <td>{v.name}</td>
                  <td>{v.address}</td>
                  <td>{v.capacity}</td>
                  <td>₹{v.pricePerDay}</td>
                  <td>{v.managedBy?.name || "-"}</td>
                  <td className="row-actions">
                    {(user?.role === "admin" || v.managedBy?._id === user?.id) && (
                      <>
                        <button onClick={() => startEditVenue(v)}>Edit</button>
                        <button className="delete-btn" onClick={() => handleDeleteVenue(v)}>Delete</button>
                      </>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" style={{ textAlign: "center" }}>No venues yet.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Assign venue + manage resources */}
      <h3 style={{ marginTop: "32px" }}>Assign Venue & Manage Resources</h3>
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

        {selectedEventId && (
          <>
            <div className="event-form-row">
              <label>
                Venue
                <select value={selectedVenueId} onChange={(e) => setSelectedVenueId(e.target.value)}>
                  <option value="">-- no venue --</option>
                  {venues.map((v) => (
                    <option key={v._id} value={v._id}>{v.name} (cap. {v.capacity})</option>
                  ))}
                </select>
              </label>
              <button type="button" onClick={handleAssignVenue} style={{ alignSelf: "flex-end" }}>
                Save Venue
              </button>
            </div>
            {assignMessage && <p className="form-message">{assignMessage}</p>}
          </>
        )}
      </div>

      {selectedEventId && (
        <>
          <div className="event-table-card" style={{ marginTop: "16px" }}>
            <table className="event-table">
              <thead>
                <tr>
                  <th>Resource</th>
                  <th>Type</th>
                  <th>Qty</th>
                  <th>Cost (₹)</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {resources.length > 0 ? (
                  resources.map((r) => (
                    <tr key={r._id}>
                      <td>{r.name}</td>
                      <td>{r.type}</td>
                      <td>{r.quantity}</td>
                      <td>{r.cost}</td>
                      <td className="row-actions">
                        <button className="delete-btn" onClick={() => handleDeleteResource(r)}>Delete</button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" style={{ textAlign: "center" }}>No resources added yet.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <form className="event-form" onSubmit={handleAddResource} style={{ marginTop: "16px" }}>
            <div className="event-form-row">
              <label>
                Resource name *
                <input name="name" value={resourceForm.name} onChange={handleResourceChange} required />
              </label>
              <label>
                Type
                <select name="type" value={resourceForm.type} onChange={handleResourceChange}>
                  {RESOURCE_TYPES.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </label>
              <label>
                Quantity
                <input type="number" min="1" name="quantity" value={resourceForm.quantity} onChange={handleResourceChange} />
              </label>
              <label>
                Cost (₹)
                <input type="number" min="0" name="cost" value={resourceForm.cost} onChange={handleResourceChange} />
              </label>
            </div>
            <button type="submit">Add Resource</button>
          </form>
        </>
      )}
    </section>
  );
};

export default VenueResources;
