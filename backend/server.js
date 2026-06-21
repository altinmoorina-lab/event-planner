const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectMongo = require("./config/mongo");
const authRoutes = require("./routes/auth");
const eventRoutes = require("./routes/event");
const participantRoutes = require("./routes/participant");

const postimiRoutes = require("./routes/postimi");

const app = express();

// ✅ MUST HAVE
app.use(cors());
app.use(express.json()); // 🔥 THIS WAS PROBABLY YOUR PROBLEM

connectMongo();

// routes
app.use("/api/auth", authRoutes);
app.use("/api/events", eventRoutes);
app.use("/api/participants", participantRoutes);
app.use("/api/postimi", postimiRoutes);

app.get("/", (req, res) => {
  res.send("API running");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log("Server running on", PORT));