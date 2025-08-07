const express = require("express");
const cors = require("cors");
const path = require("path");
const {
  initializeDirectories,
  uploadsDir,
  blogsFolderPath,
} = require("./config/database");
const routes = require("./routes");
const errorHandler = require("./middleware/errorHandler");

const app = express();

// Initialize directories
initializeDirectories();

// Middleware
app.use(cors());
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: true, limit: "50mb" }));

// Serve uploaded files
app.use("/uploads", express.static(uploadsDir));

// Serve blog images from individual blog folders
app.use("/blogs", express.static(blogsFolderPath));

// API routes
app.use("/api", routes);

// Error handling middleware (must be last)
app.use(errorHandler);

module.exports = app;
