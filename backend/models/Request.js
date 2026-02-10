const mongoose = require("mongoose");

const requestSchema = new mongoose.Schema(
  {
    hostelId: { type: mongoose.Schema.Types.ObjectId, ref: "Hostel", required: true },

    userName: { type: String, required: true },
    userPhone: { type: String, required: true },

    requestType: { type: String, default: "viewing" }, // viewing or booking

    status: { type: String, default: "pending" }, // pending, approved, rejected
  },
  { timestamps: true }
);

module.exports = mongoose.model("Request", requestSchema);