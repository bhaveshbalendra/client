const blogService = require("../services/blogService");

// Get all blogs
const getAllBlogs = async (req, res) => {
  try {
    const blogs = blogService.getAllBlogs();
    res.json(blogs);
  } catch (error) {
    console.error("Error fetching blogs:", error);
    res.status(500).json({
      error: "Failed to fetch blogs",
      message: error.message,
    });
  }
};

// Get single blog by ID
const getBlogById = async (req, res) => {
  try {
    const { id } = req.params;
    const blog = blogService.getBlogById(id);

    if (!blog) {
      return res.status(404).json({
        error: "Blog not found",
        message: `Blog with ID ${id} does not exist`,
      });
    }

    res.json(blog);
  } catch (error) {
    console.error("Error fetching blog:", error);
    res.status(500).json({
      error: "Failed to fetch blog",
      message: error.message,
    });
  }
};

// Create new blog
const createBlog = async (req, res) => {
  try {
    const blogData = req.body;
    const files = req.files;

    // Validate required fields
    if (!blogData.title || !blogData.content) {
      return res.status(400).json({
        error: "Missing required fields",
        message: "Title and content are required",
      });
    }

    const newBlog = blogService.createBlog(blogData, files);

    res.status(201).json({
      message: "Blog created successfully",
      blog: newBlog,
    });
  } catch (error) {
    console.error("Error creating blog:", error);
    res.status(500).json({
      error: "Failed to create blog",
      message: error.message,
    });
  }
};

// Update blog
const updateBlog = async (req, res) => {
  try {
    const { id } = req.params;
    const blogData = req.body;
    const files = req.files;

    const updatedBlog = blogService.updateBlog(id, blogData, files);

    res.json({
      message: "Blog updated successfully",
      blog: updatedBlog,
    });
  } catch (error) {
    console.error("Error updating blog:", error);

    if (error.message === "Blog not found") {
      return res.status(404).json({
        error: "Blog not found",
        message: `Blog with ID ${req.params.id} does not exist`,
      });
    }

    res.status(500).json({
      error: "Failed to update blog",
      message: error.message,
    });
  }
};

// Delete blog
const deleteBlog = async (req, res) => {
  try {
    const { id } = req.params;
    const result = blogService.deleteBlog(id);

    res.json({
      message: "Blog deleted successfully",
      result,
    });
  } catch (error) {
    console.error("Error deleting blog:", error);

    if (error.message === "Blog not found") {
      return res.status(404).json({
        error: "Blog not found",
        message: `Blog with ID ${req.params.id} does not exist`,
      });
    }

    res.status(500).json({
      error: "Failed to delete blog",
      message: error.message,
    });
  }
};

// Get blog statistics
const getBlogStats = async (req, res) => {
  try {
    const blogs = blogService.getAllBlogs();

    const stats = {
      total: blogs.length,
      published: blogs.filter((blog) => blog.status === "published").length,
      draft: blogs.filter((blog) => blog.status === "draft").length,
      featured: blogs.filter((blog) => blog.featured).length,
      categories: [...new Set(blogs.map((blog) => blog.category))],
      recent: blogs
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 5),
    };

    res.json(stats);
  } catch (error) {
    console.error("Error fetching blog stats:", error);
    res.status(500).json({
      error: "Failed to fetch blog statistics",
      message: error.message,
    });
  }
};

// Search blogs
const searchBlogs = async (req, res) => {
  try {
    const { q, category, status, featured } = req.query;
    const blogs = blogService.getAllBlogs();

    let filteredBlogs = blogs;

    // Search by query
    if (q) {
      const searchTerm = q.toLowerCase();
      filteredBlogs = filteredBlogs.filter(
        (blog) =>
          blog.title.toLowerCase().includes(searchTerm) ||
          blog.content.toLowerCase().includes(searchTerm) ||
          blog.excerpt.toLowerCase().includes(searchTerm) ||
          blog.author.toLowerCase().includes(searchTerm) ||
          blog.tags.some((tag) => tag.toLowerCase().includes(searchTerm))
      );
    }

    // Filter by category
    if (category) {
      filteredBlogs = filteredBlogs.filter(
        (blog) => blog.category.toLowerCase() === category.toLowerCase()
      );
    }

    // Filter by status
    if (status) {
      filteredBlogs = filteredBlogs.filter((blog) => blog.status === status);
    }

    // Filter by featured
    if (featured !== undefined) {
      const isFeatured = featured === "true";
      filteredBlogs = filteredBlogs.filter(
        (blog) => blog.featured === isFeatured
      );
    }

    res.json({
      count: filteredBlogs.length,
      blogs: filteredBlogs,
    });
  } catch (error) {
    console.error("Error searching blogs:", error);
    res.status(500).json({
      error: "Failed to search blogs",
      message: error.message,
    });
  }
};

module.exports = {
  getAllBlogs,
  getBlogById,
  createBlog,
  updateBlog,
  deleteBlog,
  getBlogStats,
  searchBlogs,
};
