
const taskRoutes = require("./routes/taskRoutes");
const express = require("express");
const authRoutes = require("./routes/authRoutes");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);
// Home route
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Welcome to TaskFlow API!"
  });
});

// Health check route
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    status: "OK",
    message: "TaskFlow backend is running"
  });
});

// Server port
const PORT = process.env.PORT || 5000;

// Start server after MongoDB connection
if (require.main === module) {
  const startServer = async () => {
    try {
      await connectDB();

      app.listen(PORT, () => {
        console.log(`TaskFlow server running on port ${PORT}`);
      });
    } catch (error) {
      console.error("Server startup failed:", error.message);
      process.exit(1);
    }
  };

  startServer();
}

module.exports = app;
