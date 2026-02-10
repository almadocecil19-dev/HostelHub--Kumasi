const express = require("express");
const Request = require("../models/Request");

const router = express.Router();

// Create request (viewing/booking request)
router.post("/", async (req, res) => {
  try {
    const request = new Request(req.body);
    await request.save();

    res.json({
      message: "Request submitted successfully",
      request,
    });
  } catch (err) {
    res.status(500).json({ message: "Error submitting request" });
  }
});

// Get all requests (Admin use)
router.get("/", async (req, res) => {
  try {
    const requests = await Request.find().sort({ createdAt: -1 });
    res.json(requests);
  } catch (err) {
    res.status(500).json({ message: "Error fetching requests" });
  }
});

// Update request status
router.put("/:id", async (req, res) => {
  try {
    const updated = await Request.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );

    res.json({ message: "Request updated", updated });
  } catch (err) {
    res.status(500).json({ message: "Error updating request" });
  }
});

module.exports = router;