import express from "express";
import {
  createSponsor,
  getSponsors,
  updateSponsor,
  deleteSponsor,
} from "../controllers/sponsorController.js";
import { protect, authorize, optionalAuth } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", optionalAuth, getSponsors);

router.post("/", protect, authorize("sponsor"), createSponsor);
router.put("/:id", protect, authorize("organizer", "admin"), updateSponsor);
router.delete("/:id", protect, deleteSponsor);

export default router;
