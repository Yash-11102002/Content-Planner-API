import mongoose from "mongoose";

const contentSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    niche: { type: String, required: true },
    platform: {
      type: String,
      enum: ["Instagram", "YouTube", "TikTok", "Twitter", "Other"],
      default: "Instagram",
    },
    status: {
      type: String,
      enum: ["idea", "planned", "editing", "scheduled", "published"],
      default: "idea",
    },
    scheduledAt: { type: Date },
    hashtags: [String],
    caption: String,
    audio: String,
    priority: { type: Number, default: 3 },
    notes: String,
    createdBy: { type: String, default: "Yash Shinde" },
  },
  { timestamps: true }
);

export default mongoose.model("Content", contentSchema);
