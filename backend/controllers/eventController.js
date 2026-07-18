import Event from "../models/eventModel.js";
import Venue from "../models/venueModel.js";

// Create event (organizer/admin)
export const createEvent = async (req, res) => {
  try {
    const {
      title,
      description,
      category,
      packageType,
      status,
      startDate,
      endDate,
      expectedGuests,
      budget,
    } = req.body;

    if (!title || !category || !startDate) {
      return res
        .status(400)
        .json({ message: "title, category and startDate are required" });
    }

    const event = await Event.create({
      title,
      description,
      category,
      packageType,
      status,
      startDate,
      endDate,
      expectedGuests,
      budget,
      organizer: req.user.id,
    });

    res.status(201).json(event);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// List events:
// - unauthenticated / no ?mine -> published events only
// - ?mine=true (organizer) -> caller's own events, any status
// - admin -> all events
export const getEvents = async (req, res) => {
  try {
    const { mine, category } = req.query;
    const filter = {};

    if (category) filter.category = category;

    if (mine === "true" && req.user) {
      filter.organizer = req.user.id;
    } else if (!req.user || req.user.role !== "admin") {
      filter.status = "published";
    }

    const events = await Event.find(filter)
      .populate("organizer", "name email")
      .populate("venue", "name address capacity pricePerDay")
      .sort({ createdAt: -1 });

    res.status(200).json(events);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

export const getEventById = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id)
      .populate("organizer", "name email")
      .populate("venue", "name address capacity pricePerDay");

    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    res.status(200).json(event);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

const isOwnerOrAdmin = (event, user) =>
  user.role === "admin" || event.organizer.toString() === user.id;

export const updateEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    if (!isOwnerOrAdmin(event, req.user)) {
      return res.status(403).json({ message: "Forbidden" });
    }

    const allowedFields = [
      "title",
      "description",
      "category",
      "packageType",
      "status",
      "startDate",
      "endDate",
      "expectedGuests",
      "budget",
    ];
    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        event[field] = req.body[field];
      }
    });

    await event.save();
    res.status(200).json(event);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

export const deleteEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    if (!isOwnerOrAdmin(event, req.user)) {
      return res.status(403).json({ message: "Forbidden" });
    }

    await event.deleteOne();
    res.status(200).json({ message: "Event deleted" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// Assign (or clear, with venueId: null) a venue on an event.
// Rejects the assignment if it would double-book the venue against
// another non-cancelled event with an overlapping date range.
export const assignVenue = async (req, res) => {
  try {
    const { venueId } = req.body;

    const event = await Event.findById(req.params.id);
    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    if (!isOwnerOrAdmin(event, req.user)) {
      return res.status(403).json({ message: "Forbidden" });
    }

    if (!venueId) {
      event.venue = null;
      await event.save();
      return res.status(200).json(event);
    }

    const venue = await Venue.findById(venueId);
    if (!venue) {
      return res.status(404).json({ message: "Venue not found" });
    }

    // An event with no explicit endDate is treated as occupying the
    // rest of its start day, not a zero-duration instant — otherwise
    // two same-day events at different times would never "conflict".
    const endOfDay = (date) => {
      const d = new Date(date);
      d.setHours(23, 59, 59, 999);
      return d;
    };

    const newStart = new Date(event.startDate);
    const newEnd = event.endDate ? new Date(event.endDate) : endOfDay(event.startDate);

    const candidates = await Event.find({
      _id: { $ne: event._id },
      venue: venueId,
      status: { $ne: "cancelled" },
    });

    const hasConflict = candidates.some((other) => {
      const otherStart = new Date(other.startDate);
      const otherEnd = other.endDate ? new Date(other.endDate) : endOfDay(other.startDate);
      return newStart <= otherEnd && otherStart <= newEnd;
    });

    if (hasConflict) {
      return res.status(409).json({
        message: `"${venue.name}" is already booked for an overlapping date range.`,
      });
    }

    event.venue = venueId;
    await event.save();

    const populated = await Event.findById(event._id).populate(
      "venue",
      "name address capacity pricePerDay"
    );
    res.status(200).json(populated);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
