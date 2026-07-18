import Venue from "../models/venueModel.js";

const isOwnerOrAdmin = (venue, user) =>
  user.role === "admin" || venue.managedBy.toString() === user.id;

// Create venue (organizer/admin) — becomes part of the shared venue catalog
export const createVenue = async (req, res) => {
  try {
    const { name, address, capacity, amenities, pricePerDay } = req.body;

    if (!name || !address || !capacity) {
      return res
        .status(400)
        .json({ message: "name, address and capacity are required" });
    }

    const venue = await Venue.create({
      name,
      address,
      capacity,
      amenities,
      pricePerDay,
      managedBy: req.user.id,
    });

    res.status(201).json(venue);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// Public catalog listing, optionally filtered by minimum capacity
export const getVenues = async (req, res) => {
  try {
    const { minCapacity } = req.query;
    const filter = {};
    if (minCapacity) filter.capacity = { $gte: Number(minCapacity) };

    const venues = await Venue.find(filter)
      .populate("managedBy", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json(venues);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

export const getVenueById = async (req, res) => {
  try {
    const venue = await Venue.findById(req.params.id).populate(
      "managedBy",
      "name email"
    );

    if (!venue) {
      return res.status(404).json({ message: "Venue not found" });
    }

    res.status(200).json(venue);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

export const updateVenue = async (req, res) => {
  try {
    const venue = await Venue.findById(req.params.id);
    if (!venue) {
      return res.status(404).json({ message: "Venue not found" });
    }

    if (!isOwnerOrAdmin(venue, req.user)) {
      return res.status(403).json({ message: "Forbidden" });
    }

    const allowedFields = ["name", "address", "capacity", "amenities", "pricePerDay"];
    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        venue[field] = req.body[field];
      }
    });

    await venue.save();
    res.status(200).json(venue);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

export const deleteVenue = async (req, res) => {
  try {
    const venue = await Venue.findById(req.params.id);
    if (!venue) {
      return res.status(404).json({ message: "Venue not found" });
    }

    if (!isOwnerOrAdmin(venue, req.user)) {
      return res.status(403).json({ message: "Forbidden" });
    }

    await venue.deleteOne();
    res.status(200).json({ message: "Venue deleted" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
