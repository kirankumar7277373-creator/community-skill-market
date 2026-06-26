import User from "../models/User.js";
import Skill from "../models/Skill.js";
import Booking from "../models/Booking.js";
import Review from "../models/Review.js";

export const getAdminStats = async (_req, res) => {
  const [users, skills, bookings, reviews, latestBookings] = await Promise.all([
    User.countDocuments(),
    Skill.countDocuments(),
    Booking.countDocuments(),
    Review.countDocuments(),
    Booking.find()
      .populate("skill", "title")
      .populate("customer provider", "name")
      .sort({ createdAt: -1 })
      .limit(8)
  ]);

  res.json({ users, skills, bookings, reviews, latestBookings });
};
