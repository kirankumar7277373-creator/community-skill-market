import Review from "../models/Review.js";
import Skill from "../models/Skill.js";

export const createReview = async (req, res) => {
  const skill = await Skill.findById(req.body.skillId);
  if (!skill) return res.status(404).json({ message: "Skill not found" });

  const review = await Review.create({
    skill: skill._id,
    provider: skill.provider,
    customer: req.user._id,
    rating: req.body.rating,
    comment: req.body.comment
  });
  res.status(201).json(review);
};

export const getReviews = async (_req, res) => {
  const reviews = await Review.find()
    .populate("skill", "title")
    .populate("customer provider", "name")
    .sort({ createdAt: -1 });
  res.json(reviews);
};
