const mongoose = require("mongoose");

const testSchema = new mongoose.Schema({
  testName: {
    type: String,
    required: true,
    unique: true
  },
  unit: {
    type: String,
    required: true
  },
  type: {
    type: String,
    enum: ["time", "distance", "generic"],
    default: "generic",
    required: true
  }
});

module.exports = mongoose.model("Test", testSchema);
