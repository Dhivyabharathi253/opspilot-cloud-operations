const mongoose = require("mongoose");

const incidentSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
    index: true
  },
  title: { type: String, required: true, trim: true },
  description: { type: String, default: "" },
  severity: {
    type: String,
    enum: ["Critical", "High", "Medium", "Low"],
    default: "Medium"
  },
  status: {
    type: String,
    enum: ["Open", "Investigating", "Resolved"],
    default: "Open"
  },
  service: { type: String, default: "General" },
  resolvedAt: { type: Date, default: null }
}, { timestamps: true });

module.exports = mongoose.model("Incident", incidentSchema);