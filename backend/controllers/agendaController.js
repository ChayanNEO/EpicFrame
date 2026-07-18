import AgendaItem from "../models/agendaItemModel.js";
import Event from "../models/eventModel.js";

const canManageEvent = (event, user) =>
  !!user && (user.role === "admin" || event.organizer.toString() === user.id);

const overlaps = (aStart, aEnd, bStart, bEnd) => aStart < bEnd && bStart < aEnd;

// Rejects if another agenda item in the same event shares a non-empty
// room and overlaps in time (excluding the item being updated, if any).
const findRoomConflict = async (eventId, room, startTime, endTime, excludeId) => {
  if (!room) return null;

  const candidates = await AgendaItem.find({
    event: eventId,
    room,
    ...(excludeId ? { _id: { $ne: excludeId } } : {}),
  });

  return (
    candidates.find((item) =>
      overlaps(new Date(startTime), new Date(endTime), item.startTime, item.endTime)
    ) || null
  );
};

// Create an agenda item (owning organizer or admin)
export const createAgendaItem = async (req, res) => {
  try {
    const { event: eventId, title, description, startTime, endTime, speaker, room } = req.body;

    if (!eventId || !title || !startTime || !endTime) {
      return res
        .status(400)
        .json({ message: "event, title, startTime and endTime are required" });
    }

    if (new Date(startTime) >= new Date(endTime)) {
      return res.status(400).json({ message: "startTime must be before endTime" });
    }

    const event = await Event.findById(eventId);
    if (!event) return res.status(404).json({ message: "Event not found" });
    if (!canManageEvent(event, req.user)) {
      return res.status(403).json({ message: "Forbidden" });
    }

    const conflict = await findRoomConflict(eventId, room, startTime, endTime);
    if (conflict) {
      return res.status(409).json({
        message: `Room "${room}" is already booked for "${conflict.title}" at an overlapping time.`,
      });
    }

    const agendaItem = await AgendaItem.create({
      event: eventId,
      title,
      description,
      startTime,
      endTime,
      speaker,
      room,
    });

    res.status(201).json(agendaItem);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// Public visitors see the agenda only for published events;
// the owning organizer or an admin sees it regardless of status.
export const getAgendaForEvent = async (req, res) => {
  try {
    const { event: eventId } = req.query;
    if (!eventId) {
      return res.status(400).json({ message: "event query param is required" });
    }

    const event = await Event.findById(eventId);
    if (!event) return res.status(404).json({ message: "Event not found" });

    const isManager = canManageEvent(event, req.user);
    if (!isManager && event.status !== "published") {
      return res.status(403).json({ message: "This event's agenda is not public" });
    }

    const items = await AgendaItem.find({ event: eventId }).sort({ startTime: 1 });
    res.status(200).json(items);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

export const updateAgendaItem = async (req, res) => {
  try {
    const agendaItem = await AgendaItem.findById(req.params.id);
    if (!agendaItem) {
      return res.status(404).json({ message: "Agenda item not found" });
    }

    const event = await Event.findById(agendaItem.event);
    if (!event || !canManageEvent(event, req.user)) {
      return res.status(403).json({ message: "Forbidden" });
    }

    const allowedFields = ["title", "description", "startTime", "endTime", "speaker", "room"];
    const next = { ...agendaItem.toObject() };
    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) next[field] = req.body[field];
    });

    if (new Date(next.startTime) >= new Date(next.endTime)) {
      return res.status(400).json({ message: "startTime must be before endTime" });
    }

    const conflict = await findRoomConflict(
      agendaItem.event,
      next.room,
      next.startTime,
      next.endTime,
      agendaItem._id
    );
    if (conflict) {
      return res.status(409).json({
        message: `Room "${next.room}" is already booked for "${conflict.title}" at an overlapping time.`,
      });
    }

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) agendaItem[field] = req.body[field];
    });

    await agendaItem.save();
    res.status(200).json(agendaItem);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

export const deleteAgendaItem = async (req, res) => {
  try {
    const agendaItem = await AgendaItem.findById(req.params.id);
    if (!agendaItem) {
      return res.status(404).json({ message: "Agenda item not found" });
    }

    const event = await Event.findById(agendaItem.event);
    if (!event || !canManageEvent(event, req.user)) {
      return res.status(403).json({ message: "Forbidden" });
    }

    await agendaItem.deleteOne();
    res.status(200).json({ message: "Agenda item deleted" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
