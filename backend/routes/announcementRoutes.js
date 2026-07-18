import express from "express";
import {
  createAnnouncement,
  getAnnouncementsForEvent,
  updateAnnouncement,
  deleteAnnouncement,
} from "../controllers/announcementController.js";
import { protect, authorize } from "../middleware/authMiddleware.js";

const router = express.Router();

// Announcements are never public — always requires a logged-in user.
router.use(protect);

router.get("/", getAnnouncementsForEvent);
router.post("/", authorize("organizer", "admin"), createAnnouncement);
router.put("/:id", authorize("organizer", "admin"), updateAnnouncement);
router.delete("/:id", authorize("organizer", "admin"), deleteAnnouncement);

export default router;
