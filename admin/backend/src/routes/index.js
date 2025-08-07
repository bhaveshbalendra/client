const express = require("express");
const router = express.Router();
const blogRoutes = require("./blogRoutes");
const { healthController } = require("../controllers");

// Health check routes
router.get("/health", healthController.getHealth);
router.get("/health/system", healthController.getSystemInfo);
router.get("/health/status", healthController.getApiStatus);

// Mount blog routes
router.use("/blogs", blogRoutes);

module.exports = router;
