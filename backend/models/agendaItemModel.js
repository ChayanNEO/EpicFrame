import mongoose from "mongoose";

const agendaItemSchema = new mongoose.Schema(
  {
    event: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Event",
      required: true,
    },
    title: { type: String, required: true },
    description: { type: String, default: "" },
    startTime: { type: Date, required: true },
    endTime: { type: Date, required: true },
    speaker: { type: String, default: "" },
    room: { type: String, default: "" },
  },
  { timestamps: true }
);

const AgendaItem = mongoose.model("AgendaItem", agendaItemSchema);

export default AgendaItem;
