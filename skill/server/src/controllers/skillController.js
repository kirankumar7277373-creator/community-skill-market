import Skill from "../models/Skill.js";
import Review from "../models/Review.js";

export const createSkill = async (req, res) => {
  const skill = await Skill.create({ ...req.body, provider: req.user._id });
  res.status(201).json(skill);
};

export const getSkills = async (req, res) => {
  const { q, category, location, sort, page = "1", limit = "12" } = req.query;

  const pageNum = Math.max(1, parseInt(page, 10) || 1);
  const limitNum = Math.min(50, Math.max(1, parseInt(limit, 10) || 12));
  const skip = (pageNum - 1) * limitNum;

  const filter = { isActive: true };
  if (q) filter.$text = { $search: q };
  if (category) filter.category = new RegExp(category, "i");
  if (location) filter.location = new RegExp(location, "i");

  let sortObj = { createdAt: -1 };
  if (sort === "rateAsc") sortObj = { hourlyRate: 1 };
  if (sort === "rateDesc") sortObj = { hourlyRate: -1 };

  const [total, items] = await Promise.all([
    Skill.countDocuments(filter),
    Skill.find(filter)
      .populate("provider", "name location avatarUrl")
      .sort(sortObj)
      .skip(skip)
      .limit(limitNum)
  ]);

  res.json({ items, total });
};

export const getSkill = async (req, res) => {
  const skill = await Skill.findById(req.params.id).populate("provider", "name location bio avatarUrl");
  if (!skill) return res.status(404).json({ message: "Skill not found" });
  const reviews = await Review.find({ skill: skill._id }).populate("customer", "name").sort({ createdAt: -1 });
  res.json({ skill, reviews });
};

export const updateSkill = async (req, res) => {
  const skill = await Skill.findById(req.params.id);
  if (!skill) return res.status(404).json({ message: "Skill not found" });
  if (!skill.provider.equals(req.user._id) && req.user.role !== "admin") {
    return res.status(403).json({ message: "You cannot update this skill" });
  }
  Object.assign(skill, req.body);
  res.json(await skill.save());
};

export const deleteSkill = async (req, res) => {
  const skill = await Skill.findById(req.params.id);
  if (!skill) return res.status(404).json({ message: "Skill not found" });
  if (!skill.provider.equals(req.user._id) && req.user.role !== "admin") {
    return res.status(403).json({ message: "You cannot delete this skill" });
  }
  await skill.deleteOne();
  res.json({ message: "Skill deleted" });
};
