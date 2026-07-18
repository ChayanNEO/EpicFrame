import mongoose from "mongoose";

const resourceSchema = new mongoose.Schema(
  {
    event: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Event",
      required: true,
    },
    name: { type: String, required: true },
    type: {
      type: String,
      enum: ["equipment", "staff", "catering", "decor", "transport", "other"],
      default: "other",
    },
    quantity: { type: Number, default: 1 },
    cost: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const Resource = mongoose.model("Resource", resourceSchema);

export default Resource;
