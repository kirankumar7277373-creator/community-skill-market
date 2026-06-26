import User from "../models/User.js";

export const updateProfile = async (req, res) => {
  const allowed = ["name", "phone", "location", "bio", "avatarUrl"];
  allowed.forEach((field) => {
    if (req.body[field] !== undefined) req.user[field] = req.body[field];
  });
  const updated = await req.user.save();
  res.json(updated);
};

export const listUsers = async (_req, res) => {
  const users = await User.find().select("-password").sort({ createdAt: -1 });
  res.json(users);
};
