import mongoose from "mongoose";

const sponsorSchema = new mongoose.Schema(
  {
    event: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Event",
      required: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    companyName: { type: String, required: true },
    tier: {
      type: String,
      enum: ["platinum", "gold", "silver"],
      required: true,
    },
    boothNumber: { type: String, default: "" },
    status: {
      type: String,
      enum: ["applied", "approved", "declined"],
      default: "applied",
    },
  },
  { timestamps: true }
);

// One sponsorship application per sponsor per event.
sponsorSchema.index({ event: 1, user: 1 }, { unique: true });

const Sponsor = mongoose.model("Sponsor", sponsorSchema);

export default Sponsor;
