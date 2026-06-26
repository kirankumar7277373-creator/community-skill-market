import express from "express";
import { createBooking, getMyBookings, updateBookingStatus } from "../controllers/bookingController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.route("/").get(protect, getMyBookings).post(protect, createBooking);
router.patch("/:id/status", protect, updateBookingStatus);

export default router;
