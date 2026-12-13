const mongoose = require("mongoose");

const serviceSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
    index: true
  },
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    default: ""
  },
  provider: {
    type: String,
    default: "Other"
  },
  environment: {
    type: String,
    enum: ["Production", "Staging", "Development"],
    default: "Development"
  },
  status: {
    type: String,
    enum: ["Running", "Stopped", "Degraded"],
    default: "Running"
  },
  region: {
    type: String,
    default: ""
  },
  endpoint: {
    type: String,
    default: ""
  }
}, { timestamps: true });

module.exports = mongoose.model("Service", serviceSchema);
