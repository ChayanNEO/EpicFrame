import mongoose from "mongoose";

const registrationSchema = new mongoose.Schema(
  {
    event: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Event",
      required: true,
    },
    attendee: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    ticketType: {
      type: String,
      enum: ["silver", "gold", "diamond"],
      required: true,
    },
    guestsCount: { type: Number, default: 1, min: 1 },
    status: {
      type: String,
      enum: ["pending", "confirmed", "checked-in", "cancelled"],
      default: "confirmed",
    },
    paymentStatus: {
      type: String,
      enum: ["unpaid", "paid", "refunded"],
      default: "unpaid",
    },
  },
  { timestamps: true }
);

// One registration per attendee per event — resubmits should adjust
// guestsCount instead of creating a duplicate signup.
registrationSchema.index({ event: 1, attendee: 1 }, { unique: true });

const Registration = mongoose.model("Registration", registrationSchema);

export default Registration;
