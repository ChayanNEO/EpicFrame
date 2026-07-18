import Registration from "../models/registrationModel.js";
import Event from "../models/eventModel.js";

const canManageEvent = (event, user) =>
  user.role === "admin" || event.organizer.toString() === user.id;

// Register the logged-in user for a published event.
// ticketType is snapshotted from the event's own package, not chosen by the attendee.
export const createRegistration = async (req, res) => {
  try {
    const { event: eventId, guestsCount } = req.body;

    if (!eventId) {
      return res.status(400).json({ message: "event is required" });
    }

    const event = await Event.findById(eventId);
    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    if (event.status !== "published") {
      return res
        .status(400)
        .json({ message: "You can only register for published events" });
    }

    const registration = await Registration.create({
      event: eventId,
      attendee: req.user.id,
      ticketType: event.packageType,
      guestsCount: guestsCount || 1,
    });

    res.status(201).json(registration);
  } catch (error) {
    if (error.code === 11000) {
      return res
        .status(409)
        .json({ message: "You have already registered for this event." });
    }
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// ?mine=true -> the caller's own registrations across all events
// ?event=<id> -> the full roster for that event (owning organizer or admin only)
export const getRegistrations = async (req, res) => {
  try {
    const { event: eventId, mine } = req.query;

    if (mine === "true") {
      const registrations = await Registration.find({ attendee: req.user.id })
        .populate({
          path: "event",
          select: "title category startDate status organizer",
          populate: { path: "organizer", select: "name email" },
        })
        .sort({ createdAt: -1 });
      return res.status(200).json(registrations);
    }

    if (!eventId) {
      return res
        .status(400)
        .json({ message: "event or mine=true query param is required" });
    }

    const event = await Event.findById(eventId);
    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    if (!canManageEvent(event, req.user)) {
      return res.status(403).json({ message: "Forbidden" });
    }

    const registrations = await Registration.find({ event: eventId })
      .populate("attendee", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json(registrations);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// The registrant may only cancel their own registration.
// The event's organizer or an admin may update status and paymentStatus freely.
export const updateRegistration = async (req, res) => {
  try {
    const registration = await Registration.findById(req.params.id);
    if (!registration) {
      return res.status(404).json({ message: "Registration not found" });
    }

    const event = await Event.findById(registration.event);
    const isManager = !!event && canManageEvent(event, req.user);
    const isSelf = registration.attendee.toString() === req.user.id;

    if (!isManager && !isSelf) {
      return res.status(403).json({ message: "Forbidden" });
    }

    if (isManager) {
      const { status, paymentStatus } = req.body;
      if (status !== undefined) registration.status = status;
      if (paymentStatus !== undefined) registration.paymentStatus = paymentStatus;
    } else {
      if (req.body.status !== "cancelled") {
        return res
          .status(403)
          .json({ message: "You can only cancel your own registration" });
      }
      registration.status = "cancelled";
    }

    await registration.save();
    res.status(200).json(registration);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

export const deleteRegistration = async (req, res) => {
  try {
    const registration = await Registration.findById(req.params.id);
    if (!registration) {
      return res.status(404).json({ message: "Registration not found" });
    }

    const event = await Event.findById(registration.event);
    if (!event || !canManageEvent(event, req.user)) {
      return res.status(403).json({ message: "Forbidden" });
    }

    await registration.deleteOne();
    res.status(200).json({ message: "Registration deleted" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
