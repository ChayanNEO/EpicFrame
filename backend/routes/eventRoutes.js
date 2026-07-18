import express from "express";
import {
  createEvent,
  getEvents,
  getEventById,
  updateEvent,
  deleteEvent,
  assignVenue,
} from "../controllers/eventController.js";
import { protect, authorize, optionalAuth } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", optionalAuth, getEvents);
router.get("/:id", getEventById);

router.post("/", protect, authorize("organizer", "admin"), createEvent);
router.put("/:id", protect, authorize("organizer", "admin"), updateEvent);
router.put("/:id/venue", protect, authorize("organizer", "admin"), assignVenue);
router.delete("/:id", protect, authorize("organizer", "admin"), deleteEvent);

export default router;
