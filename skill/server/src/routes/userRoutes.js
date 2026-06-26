import express from "express";
import { listUsers, updateProfile } from "../controllers/userController.js";
import { adminOnly, protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.put("/profile", protect, updateProfile);
router.get("/", protect, adminOnly, listUsers);

export default router;
