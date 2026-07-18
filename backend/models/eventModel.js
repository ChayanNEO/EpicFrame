import mongoose from "mongoose";

const eventSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, default: "" },
    category: {
      type: String,
      enum: [
        "Birthday",
        "Wedding",
        "Anniversary",
        "Camping",
        "Virtual",
        "Hybrid",
      ],
      required: true,
    },
    packageType: {
      type: String,
      enum: ["silver", "gold", "diamond"],
      default: "silver",
    },
    organizer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    venue: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Venue",
      default: null,
    },
    status: {
      type: String,
      enum: ["draft", "published", "ongoing", "completed", "cancelled"],
      default: "draft",
    },
    startDate: { type: Date, required: true },
    endDate: { type: Date },
    expectedGuests: { type: Number, default: 0 },
    budget: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const Event = mongoose.model("Event", eventSchema);

export default Event;
