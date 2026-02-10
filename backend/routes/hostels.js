const express = require("express");
const Hostel = require("../models/Hostel");

const router = express.Router();

// Get all hostels
router.get("/", async (req, res) => {
  try {
    const hostels = await Hostel.find().sort({ createdAt: -1 });
    res.json(hostels);
  } catch (err) {
    res.status(500).json({ message: "Error fetching hostels" });
  }
});

// Add hostel (Admin use)
router.post("/", async (req, res) => {
  try {
    const newHostel = new Hostel(req.body);
    await newHostel.save();
    res.json({ message: "Hostel added successfully", hostel: newHostel });
  } catch (err) {
    res.status(500).json({ message: "Error adding hostel" });
  }
});

// Get hostel by id
router.get("/:id", async (req, res) => {
  try {
    const hostel = await Hostel.findById(req.params.id);
    if (!hostel) return res.status(404).json({ message: "Hostel not found" });
    res.json(hostel);
  } catch (err) {
    res.status(500).json({ message: "Error fetching hostel" });
  }
});

module.exports = router;