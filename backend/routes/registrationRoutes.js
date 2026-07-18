import express from "express";
import {
  createRegistration,
  getRegistrations,
  updateRegistration,
  deleteRegistration,
} from "../controllers/registrationController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Any authenticated user (attendee, organizer, sponsor, admin) can register for events.
router.use(protect);

router.get("/", getRegistrations);
router.post("/", createRegistration);
router.put("/:id", updateRegistration);
router.delete("/:id", deleteRegistration);

export default router;
