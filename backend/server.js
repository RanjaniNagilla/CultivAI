
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const { rateLimit } = require("express-rate-limit");

const sequelize = require("./config/db");
const authRoutes = require("./routes/authRoutes");

const app = express();

app.use(helmet());

app.use(cors({
  origin: process.env.FRONTEND_URL || "http://localhost:5173"
}));

app.use(express.json({ limit: "5mb" }));

app.use(rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 200,
  standardHeaders: true,
  legacyHeaders: false
}));

// Main route
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Welcome to CultivAI API"
  });
});

// Database health check
app.get("/api/health", async (req, res) => {
  let database = "disconnected";

  try {
    await sequelize.authenticate();
    database = "connected";
  } catch (error) {
    console.error("Database health check:", error.message);
  }

  res.status(200).json({
    success: true,
    application: "CultivAI",
    server: "running",
    database
  });
});

// Authentication routes
app.use("/api/auth", authRoutes);

// Start server
const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    await sequelize.authenticate();

    console.log("MySQL connected successfully.");

    app.listen(PORT, () => {
      console.log("--------------------------------");
      console.log("CultivAI Backend");
      console.log("--------------------------------");
      console.log(`Server: http://localhost:${PORT}`);
      console.log("--------------------------------");
    });

  } catch (error) {
    console.error("Unable to connect to MySQL:");
    console.error(error.message);
    process.exit(1);
  }
}

startServer();
