import express from "express";
import {
  createVenue,
  getVenues,
  getVenueById,
  updateVenue,
  deleteVenue,
} from "../controllers/venueController.js";
import { protect, authorize } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", getVenues);
router.get("/:id", getVenueById);

router.post("/", protect, authorize("organizer", "admin"), createVenue);
router.put("/:id", protect, authorize("organizer", "admin"), updateVenue);
router.delete("/:id", protect, authorize("organizer", "admin"), deleteVenue);

export default router;
