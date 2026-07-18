import express from "express";
import {
  createResource,
  getResourcesForEvent,
  updateResource,
  deleteResource,
} from "../controllers/resourceController.js";
import { protect, authorize } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect, authorize("organizer", "admin"));

router.get("/", getResourcesForEvent);
router.post("/", createResource);
router.put("/:id", updateResource);
router.delete("/:id", deleteResource);

export default router;
