const mongoose = require("mongoose");

const hostelSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    type: { type: String, required: true }, // self contained, chamber and hall, etc
    price: { type: Number, required: true },
    location: { type: String, required: true },
    description: { type: String, default: "" },
    images: { type: [String], default: [] },
    available: { type: Boolean, default: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Hostel", hostelSchema);