import mongoose from "mongoose";

const skillSchema = new mongoose.Schema(
  {
    provider: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    title: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    hourlyRate: { type: Number, required: true, min: 0 },
    location: { type: String, default: "" },
    availability: { type: String, default: "Flexible" },
    isActive: { type: Boolean, default: true }
  },
  { timestamps: true }
);

skillSchema.index({ title: "text", category: "text", description: "text", location: "text" });

export default mongoose.model("Skill", skillSchema);
