// Error handling middleware
const errorHandler = (error, req, res, next) => {
  console.error("Error:", error);

  // Handle multer errors
  if (error.code === "LIMIT_FILE_SIZE") {
    return res.status(400).json({
      error: "File too large. Maximum size is 10MB.",
    });
  }

  if (error.message === "Only image files are allowed!") {
    return res.status(400).json({
      error: "Only image files (jpeg, jpg, png, gif, webp) are allowed!",
    });
  }

  // Handle other errors
  res.status(500).json({
    error: error.message || "Internal server error",
  });
};

module.exports = errorHandler;
