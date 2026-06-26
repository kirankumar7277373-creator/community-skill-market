import Message from "../models/Message.js";

export const getConversation = async (req, res) => {
  const otherUserId = req.params.userId;
  const messages = await Message.find({
    $or: [
      { sender: req.user._id, receiver: otherUserId },
      { sender: otherUserId, receiver: req.user._id }
    ]
  }).sort({ createdAt: 1 });
  res.json(messages);
};

export const sendMessage = async (req, res) => {
  const message = await Message.create({
    sender: req.user._id,
    receiver: req.body.receiver,
    body: req.body.body
  });
  res.status(201).json(message);
};
