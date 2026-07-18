import Resource from "../models/resourceModel.js";
import Event from "../models/eventModel.js";

const canManageEvent = (event, user) =>
  user.role === "admin" || event.organizer.toString() === user.id;

const loadOwnedEvent = async (eventId, user) => {
  const event = await Event.findById(eventId);
  if (!event) return { error: { status: 404, message: "Event not found" } };
  if (!canManageEvent(event, user)) {
    return { error: { status: 403, message: "Forbidden" } };
  }
  return { event };
};

// Create a resource line-item for an event (owning organizer or admin)
export const createResource = async (req, res) => {
  try {
    const { event: eventId, name, type, quantity, cost } = req.body;

    if (!eventId || !name) {
      return res.status(400).json({ message: "event and name are required" });
    }

    const { event, error } = await loadOwnedEvent(eventId, req.user);
    if (error) return res.status(error.status).json({ message: error.message });

    const resource = await Resource.create({
      event: event._id,
      name,
      type,
      quantity,
      cost,
    });

    res.status(201).json(resource);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// List resources for a given event (owning organizer or admin only)
export const getResourcesForEvent = async (req, res) => {
  try {
    const { event: eventId } = req.query;
    if (!eventId) {
      return res.status(400).json({ message: "event query param is required" });
    }

    const { error } = await loadOwnedEvent(eventId, req.user);
    if (error) return res.status(error.status).json({ message: error.message });

    const resources = await Resource.find({ event: eventId }).sort({ createdAt: -1 });
    res.status(200).json(resources);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

export const updateResource = async (req, res) => {
  try {
    const resource = await Resource.findById(req.params.id);
    if (!resource) {
      return res.status(404).json({ message: "Resource not found" });
    }

    const { error } = await loadOwnedEvent(resource.event, req.user);
    if (error) return res.status(error.status).json({ message: error.message });

    const allowedFields = ["name", "type", "quantity", "cost"];
    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        resource[field] = req.body[field];
      }
    });

    await resource.save();
    res.status(200).json(resource);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

export const deleteResource = async (req, res) => {
  try {
    const resource = await Resource.findById(req.params.id);
    if (!resource) {
      return res.status(404).json({ message: "Resource not found" });
    }

    const { error } = await loadOwnedEvent(resource.event, req.user);
    if (error) return res.status(error.status).json({ message: error.message });

    await resource.deleteOne();
    res.status(200).json({ message: "Resource deleted" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
