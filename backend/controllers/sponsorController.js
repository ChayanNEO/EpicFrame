import Sponsor from "../models/sponsorModel.js";
import Event from "../models/eventModel.js";

const canManageEvent = (event, user) =>
  !!user && (user.role === "admin" || event.organizer.toString() === user.id);

// A sponsor applies to sponsor a published event.
export const createSponsor = async (req, res) => {
  try {
    const { event: eventId, companyName, tier } = req.body;

    if (!eventId || !companyName || !tier) {
      return res
        .status(400)
        .json({ message: "event, companyName and tier are required" });
    }

    const event = await Event.findById(eventId);
    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    if (event.status !== "published") {
      return res
        .status(400)
        .json({ message: "You can only apply to sponsor published events" });
    }

    const sponsor = await Sponsor.create({
      event: eventId,
      user: req.user.id,
      companyName,
      tier,
    });

    res.status(201).json(sponsor);
  } catch (error) {
    if (error.code === 11000) {
      return res
        .status(409)
        .json({ message: "You have already applied to sponsor this event." });
    }
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// ?mine=true -> the caller's own sponsorship applications, any status
// ?event=<id> -> owning organizer/admin sees every application;
//                anyone else only sees approved sponsors of a published event
export const getSponsors = async (req, res) => {
  try {
    const { event: eventId, mine } = req.query;

    if (mine === "true") {
      if (!req.user) {
        return res.status(401).json({ message: "Not authorized, no token" });
      }
      const sponsors = await Sponsor.find({ user: req.user.id })
        .populate({
          path: "event",
          select: "title category startDate status organizer",
          populate: { path: "organizer", select: "name email" },
        })
        .sort({ createdAt: -1 });
      return res.status(200).json(sponsors);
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

    const isManager = canManageEvent(event, req.user);

    if (isManager) {
      const sponsors = await Sponsor.find({ event: eventId })
        .populate("user", "name email")
        .sort({ createdAt: -1 });
      return res.status(200).json(sponsors);
    }

    if (event.status !== "published") {
      return res.status(403).json({ message: "This event's sponsors are not public" });
    }

    const sponsors = await Sponsor.find({ event: eventId, status: "approved" })
      .populate("user", "name")
      .sort({ createdAt: -1 });
    res.status(200).json(sponsors);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// Owning organizer or admin approves/declines an application and may assign a booth.
export const updateSponsor = async (req, res) => {
  try {
    const sponsor = await Sponsor.findById(req.params.id);
    if (!sponsor) {
      return res.status(404).json({ message: "Sponsor application not found" });
    }

    const event = await Event.findById(sponsor.event);
    if (!event || !canManageEvent(event, req.user)) {
      return res.status(403).json({ message: "Forbidden" });
    }

    const { status, boothNumber } = req.body;
    if (status !== undefined) sponsor.status = status;
    if (boothNumber !== undefined) sponsor.boothNumber = boothNumber;

    await sponsor.save();
    res.status(200).json(sponsor);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// The applying sponsor may withdraw only while still "applied";
// the owning organizer or admin may remove a sponsor at any time.
export const deleteSponsor = async (req, res) => {
  try {
    const sponsor = await Sponsor.findById(req.params.id);
    if (!sponsor) {
      return res.status(404).json({ message: "Sponsor application not found" });
    }

    const event = await Event.findById(sponsor.event);
    const isManager = !!event && canManageEvent(event, req.user);
    const isSelf = sponsor.user.toString() === req.user.id;

    if (!isManager && !(isSelf && sponsor.status === "applied")) {
      return res.status(403).json({ message: "Forbidden" });
    }

    await sponsor.deleteOne();
    res.status(200).json({ message: "Sponsor application removed" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
