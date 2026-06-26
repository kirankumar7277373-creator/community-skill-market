import express from "express";
import { getMyNotifications, markMyNotificationsRead } from "../controllers/notificationController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", protect, getMyNotifications);
router.post("/read", protect, markMyNotificationsRead);

export default router;

