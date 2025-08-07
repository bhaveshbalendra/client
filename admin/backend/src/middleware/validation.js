// Validation middleware for blog requests
const validateBlogData = (req, res, next) => {
  const { title, content, excerpt } = req.body;
  const errors = [];

  // Validate title
  if (!title || title.trim().length === 0) {
    errors.push("Title is required");
  } else if (title.length > 200) {
    errors.push("Title must be less than 200 characters");
  }

  // Validate content
  if (!content || content.trim().length === 0) {
    errors.push("Content is required");
  }

  // Validate excerpt
  if (excerpt && excerpt.length > 500) {
    errors.push("Excerpt must be less than 500 characters");
  }

  // Validate category
  if (req.body.category && req.body.category.length > 50) {
    errors.push("Category must be less than 50 characters");
  }

  // Validate tags
  if (req.body.tags) {
    try {
      const tags = JSON.parse(req.body.tags);
      if (!Array.isArray(tags)) {
        errors.push("Tags must be an array");
      } else if (tags.length > 10) {
        errors.push("Maximum 10 tags allowed");
      } else {
        tags.forEach((tag, index) => {
          if (typeof tag !== 'string' || tag.length > 30) {
            errors.push(`Tag ${index + 1} must be a string and less than 30 characters`);
          }
        });
      }
    } catch (error) {
      errors.push("Invalid tags format");
    }
  }

  if (errors.length > 0) {
    return res.status(400).json({
      error: "Validation failed",
      message: "Please check your input",
      details: errors
    });
  }

  next();
};

// Validate blog ID parameter
const validateBlogId = (req, res, next) => {
  const { id } = req.params;
  
  if (!id || id.trim().length === 0) {
    return res.status(400).json({
      error: "Invalid blog ID",
      message: "Blog ID is required"
    });
  }

  // Check if ID is a valid UUID format
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  if (!uuidRegex.test(id)) {
    return res.status(400).json({
      error: "Invalid blog ID format",
      message: "Blog ID must be a valid UUID"
    });
  }

  next();
};

// Validate search parameters
const validateSearchParams = (req, res, next) => {
  const { q, category, status, featured } = req.query;
  const errors = [];

  // Validate search query
  if (q && q.length > 100) {
    errors.push("Search query must be less than 100 characters");
  }

  // Validate category
  if (category && category.length > 50) {
    errors.push("Category filter must be less than 50 characters");
  }

  // Validate status
  if (status && !['draft', 'published'].includes(status)) {
    errors.push("Status must be either 'draft' or 'published'");
  }

  // Validate featured
  if (featured !== undefined && !['true', 'false'].includes(featured)) {
    errors.push("Featured must be either 'true' or 'false'");
  }

  if (errors.length > 0) {
    return res.status(400).json({
      error: "Invalid search parameters",
      message: "Please check your search criteria",
      details: errors
    });
  }

  next();
};

// Validate file upload
const validateFileUpload = (req, res, next) => {
  if (req.files && req.files.length > 10) {
    return res.status(400).json({
      error: "Too many files",
      message: "Maximum 10 files allowed per blog post"
    });
  }

  next();
};

module.exports = {
  validateBlogData,
  validateBlogId,
  validateSearchParams,
  validateFileUpload
}; 