const mongoose = require("mongoose");

const deploymentSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
    index: true
  },
  application: { type: String, required: true, trim: true },
  version: { type: String, default: "v1.0.0" },
  environment: {
    type: String,
    enum: ["Production", "Staging", "Development"],
    default: "Development"
  },
  status: {
    type: String,
    enum: ["Successful", "Failed", "In Progress"],
    default: "In Progress"
  },
  deployedBy: { type: String, default: "" }
}, { timestamps: true });

module.exports = mongoose.model("Deployment", deploymentSchema);