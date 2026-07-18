import express from "express";
import {
  createAgendaItem,
  getAgendaForEvent,
  updateAgendaItem,
  deleteAgendaItem,
} from "../controllers/agendaController.js";
import { protect, authorize, optionalAuth } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", optionalAuth, getAgendaForEvent);

router.post("/", protect, authorize("organizer", "admin"), createAgendaItem);
router.put("/:id", protect, authorize("organizer", "admin"), updateAgendaItem);
router.delete("/:id", protect, authorize("organizer", "admin"), deleteAgendaItem);

export default router;
