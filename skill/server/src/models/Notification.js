import mongoose from "mongoose";

const notificationSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    type: {
      type: String,
      enum: ["booking_created", "booking_accepted", "booking_rejected", "new_message", "new_review"],
      required: true
    },
    payload: { type: Object, default: {} },
    readAt: { type: Date, default: null }
  },
  { timestamps: true }
);

export default mongoose.model("Notification", notificationSchema);

