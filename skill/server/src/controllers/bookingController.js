import Booking from "../models/Booking.js";
import Skill from "../models/Skill.js";
import Notification from "../models/Notification.js";

export const createBooking = async (req, res) => {

  const skill = await Skill.findById(req.body.skillId);
  if (!skill) return res.status(404).json({ message: "Skill not found" });
  if (skill.provider.equals(req.user._id)) {
    return res.status(400).json({ message: "You cannot book your own service" });
  }

  const booking = await Booking.create({
    skill: skill._id,
    provider: skill.provider,
    customer: req.user._id,
    scheduledAt: req.body.scheduledAt,
    notes: req.body.notes || ""
  });
  res.status(201).json(booking);
};

export const getMyBookings = async (req, res) => {
  const bookings = await Booking.find({
    $or: [{ customer: req.user._id }, { provider: req.user._id }]
  })
    .populate("skill", "title category hourlyRate")
    .populate("customer provider", "name email")
    .sort({ createdAt: -1 });
  res.json(bookings);
};

export const updateBookingStatus = async (req, res) => {

  const booking = await Booking.findById(req.params.id)
    .populate("skill", "title")
    .populate("customer provider", "name");
  if (!booking) return res.status(404).json({ message: "Booking not found" });

  const nextStatus = req.body.status;
  if (!booking.provider.equals(req.user._id) && req.user.role !== "admin") {
    return res.status(403).json({ message: "Only the provider can update this booking" });
  }

  if (!booking.status) booking.status = "pending";
  booking.status = nextStatus;

  const saved = await booking.save();

  // Persist notification for customer and (optionally) provider
  const customerId = booking.customer?._id || booking.customer;
  const eventType =
    nextStatus === "accepted"
      ? "booking_accepted"
      : nextStatus === "rejected"
        ? "booking_rejected"
        : "booking_updated";

  const notification = await Notification.create({
    user: customerId,
    type: eventType,
    payload: { bookingId: saved._id, skillTitle: booking.skill?.title, status: saved.status }
  });

  try {
    // best-effort socket notification
    const io = (globalThis.__ioInstance || null);
    const onlineUsers = (globalThis.__onlineUsersMap || null);
    const customerSocketId = onlineUsers?.get(customerId);
    if (io && customerSocketId && eventType) {
      io.to(customerSocketId).emit("notification:new", notification);
    }
  } catch {
    // ignore socket errors
  }

  return res.json(saved);

};



