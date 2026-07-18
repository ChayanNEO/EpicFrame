import Announcement from "../models/announcementModel.js";
import Event from "../models/eventModel.js";
import Registration from "../models/registrationModel.js";
import Sponsor from "../models/sponsorModel.js";

const canManageEvent = (event, user) =>
  !!user && (user.role === "admin" || event.organizer.toString() === user.id);

// Determines what audiences the requesting user is allowed to see for this event:
// the owner/admin sees everything; an active attendee sees "all"/"attendees";
// an approved sponsor sees "all"/"sponsors". Anyone else sees nothing (private, not public).
const resolveVisibleAudiences = async (event, user) => {
  if (canManageEvent(event, user)) return ["all", "attendees", "sponsors"];
  if (!user) return [];

  const visible = [];

  const isActiveAttendee = await Registration.exists({
    event: event._id,
    attendee: user.id,
    status: { $ne: "cancelled" },
  });
  if (isActiveAttendee) visible.push("attendees");

  const isApprovedSponsor = await Sponsor.exists({
    event: event._id,
    user: user.id,
    status: "approved",
  });
  if (isApprovedSponsor) visible.push("sponsors");

  if (visible.length > 0) visible.push("all");
  return visible;
};

export const createAnnouncement = async (req, res) => {
  try {
    const { event: eventId, title, body, audience } = req.body;

    if (!eventId || !title || !body) {
      return res.status(400).json({ message: "event, title and body are required" });
    }

    const event = await Event.findById(eventId);
    if (!event) return res.status(404).json({ message: "Event not found" });
    if (!canManageEvent(event, req.user)) {
      return res.status(403).json({ message: "Forbidden" });
    }

    const announcement = await Announcement.create({
      event: eventId,
      postedBy: req.user.id,
      title,
      body,
      audience,
    });

    res.status(201).json(announcement);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

export const getAnnouncementsForEvent = async (req, res) => {
  try {
    const { event: eventId } = req.query;
    if (!eventId) {
      return res.status(400).json({ message: "event query param is required" });
    }

    const event = await Event.findById(eventId);
    if (!event) return res.status(404).json({ message: "Event not found" });

    const visibleAudiences = await resolveVisibleAudiences(event, req.user);
    if (visibleAudiences.length === 0) {
      return res.status(403).json({ message: "This event's announcements are not visible to you" });
    }

    const announcements = await Announcement.find({
      event: eventId,
      audience: { $in: visibleAudiences },
    })
      .populate("postedBy", "name")
      .sort({ createdAt: -1 });

    res.status(200).json(announcements);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

export const updateAnnouncement = async (req, res) => {
  try {
    const announcement = await Announcement.findById(req.params.id);
    if (!announcement) {
      return res.status(404).json({ message: "Announcement not found" });
    }

    const event = await Event.findById(announcement.event);
    if (!event || !canManageEvent(event, req.user)) {
      return res.status(403).json({ message: "Forbidden" });
    }

    const allowedFields = ["title", "body", "audience"];
    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) announcement[field] = req.body[field];
    });

    await announcement.save();
    res.status(200).json(announcement);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

export const deleteAnnouncement = async (req, res) => {
  try {
    const announcement = await Announcement.findById(req.params.id);
    if (!announcement) {
      return res.status(404).json({ message: "Announcement not found" });
    }

    const event = await Event.findById(announcement.event);
    if (!event || !canManageEvent(event, req.user)) {
      return res.status(403).json({ message: "Forbidden" });
    }

    await announcement.deleteOne();
    res.status(200).json({ message: "Announcement deleted" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
