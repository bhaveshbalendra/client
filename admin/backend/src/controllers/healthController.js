const os = require("os");
const { blogsDataPath, uploadsDir } = require("../config/database");
const fs = require("fs-extra");

// Health check endpoint
const getHealth = async (req, res) => {
  try {
    const healthData = {
      status: "OK",
      timestamp: new Date().toISOString(),
      message: "Lawxygen Admin API is running",
      uptime: process.uptime(),
      environment: process.env.NODE_ENV || "development",
      version: process.env.npm_package_version || "1.0.0",
      system: {
        platform: os.platform(),
        arch: os.arch(),
        nodeVersion: process.version,
        memory: {
          used: Math.round(process.memoryUsage().heapUsed / 1024 / 1024),
          total: Math.round(process.memoryUsage().heapTotal / 1024 / 1024),
        },
      },
      services: {
        database: {
          status: "OK",
          path: blogsDataPath,
          exists: fs.existsSync(blogsDataPath),
        },
        uploads: {
          status: "OK",
          path: uploadsDir,
          exists: fs.existsSync(uploadsDir),
        },
      },
    };

    res.json(healthData);
  } catch (error) {
    console.error("Health check error:", error);
    res.status(500).json({
      status: "ERROR",
      timestamp: new Date().toISOString(),
      message: "Health check failed",
      error: error.message,
    });
  }
};

// System info endpoint
const getSystemInfo = async (req, res) => {
  try {
    const systemInfo = {
      platform: os.platform(),
      arch: os.arch(),
      nodeVersion: process.version,
      memory: {
        used: Math.round(process.memoryUsage().heapUsed / 1024 / 1024),
        total: Math.round(process.memoryUsage().heapTotal / 1024 / 1024),
        external: Math.round(process.memoryUsage().external / 1024 / 1024),
      },
      cpu: {
        cores: os.cpus().length,
        model: os.cpus()[0].model,
      },
      uptime: {
        process: process.uptime(),
        system: os.uptime(),
      },
      environment: process.env.NODE_ENV || "development",
      pid: process.pid,
    };

    res.json(systemInfo);
  } catch (error) {
    console.error("System info error:", error);
    res.status(500).json({
      error: "Failed to get system info",
      message: error.message,
    });
  }
};

// API status endpoint
const getApiStatus = async (req, res) => {
  try {
    const apiStatus = {
      status: "operational",
      timestamp: new Date().toISOString(),
      endpoints: {
        blogs: {
          status: "operational",
          baseUrl: "/api/blogs",
        },
        health: {
          status: "operational",
          baseUrl: "/api/health",
        },
        uploads: {
          status: "operational",
          baseUrl: "/uploads",
        },
      },
      version: "1.0.0",
      documentation: "/api/health",
    };

    res.json(apiStatus);
  } catch (error) {
    console.error("API status error:", error);
    res.status(500).json({
      status: "degraded",
      timestamp: new Date().toISOString(),
      error: error.message,
    });
  }
};

module.exports = {
  getHealth,
  getSystemInfo,
  getApiStatus,
};
