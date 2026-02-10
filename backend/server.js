require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("HostelHub Kumasi Backend is running!");
});

const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("MongoDB connected successfully");
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.log("MongoDB connection error:", err);
  });
  const hostelsRoutes = require("./routes/hostels");
const requestsRoutes = require("./routes/requests");
const adminRoutes = require("./routes/admin");

app.use("/api/hostels", hostelsRoutes);
app.use("/api/requests", requestsRoutes);
app.use("/api/admin", adminRoutes);