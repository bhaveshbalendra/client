const express = require("express");
const router = express.Router();
const { upload } = require("../middleware/upload");
const {
  validateBlogData,
  validateBlogId,
  validateSearchParams,
  validateFileUpload,
} = require("../middleware/validation");
const { blogController } = require("../controllers");

// Get all blogs
router.get("/", blogController.getAllBlogs);

// Get single blog by ID
router.get("/:id", validateBlogId, blogController.getBlogById);

// Create new blog
router.post(
  "/",
  upload.array("images", 10),
  validateFileUpload,
  validateBlogData,
  blogController.createBlog
);

// Update blog
router.put(
  "/:id",
  upload.array("images", 10),
  validateBlogId,
  validateFileUpload,
  validateBlogData,
  blogController.updateBlog
);

// Delete blog
router.delete("/:id", validateBlogId, blogController.deleteBlog);

// Get blog statistics
router.get("/stats/overview", blogController.getBlogStats);

// Search blogs
router.get("/search", validateSearchParams, blogController.searchBlogs);

module.exports = router;
