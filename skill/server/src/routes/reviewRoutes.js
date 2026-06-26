import express from "express";
import { createReview, getReviews } from "../controllers/reviewController.js";
import { adminOnly, protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, createReview);
router.get("/", protect, adminOnly, getReviews);

export default router;
