import express from "express";
import { sendMessage, getInbox, getThread } from "../controllers/messageController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect);

router.get("/inbox", getInbox);
router.get("/thread", getThread);
router.post("/", sendMessage);

export default router;
