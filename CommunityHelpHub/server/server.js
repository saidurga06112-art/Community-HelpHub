
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Import routes
const authRoutes = require("./routes/authRoutes");
const helpRequestRoutes = require("./routes/helpRequestRoutes");
const adminRoutes = require("./routes/adminRoutes");

// Middleware
app.use(cors({
  origin: process.env.CLIENT_URL || "http://localhost:5173"
}));

app.use(express.json());

// API routes
app.use("/api/auth", authRoutes);
app.use("/api/requests", helpRequestRoutes);
app.use("/api/admin", adminRoutes);

// Home route
app.get("/", (req, res) => {
  res.send("Community Help Hub API is running.");
});

// Health check
app.get("/api/health", (req, res) => {
  const mongoose = require("mongoose");
  const connected = mongoose.connection.readyState === 1;

  res.status(connected ? 200 : 503).json({
    status: connected ? "ok" : "error",
    message: "Community Help Hub API is running",
    database: connected ? "connected" : "disconnected"
  });
});

// Start server
async function startServer() {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`API server running at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
}

startServer();
