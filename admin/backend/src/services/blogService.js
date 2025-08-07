const fs = require("fs-extra");
const path = require("path");
const { v4: uuidv4 } = require("uuid");
const {
  blogsDataPath,
  readAllBlogsData,
  writeBlogData,
  deleteBlogFolder,
  getBlogImagesFolderPath,
  getBlogDataFilePath,
} = require("../config/database");

// Helper function to read blogs from individual files
const readBlogs = () => {
  try {
    const individualBlogs = readAllBlogsData();

    // Read from main blogs.json file for metadata/references
    let blogReferences = [];
    if (fs.existsSync(blogsDataPath)) {
      try {
        blogReferences = fs.readJsonSync(blogsDataPath);
      } catch (error) {
        console.error("Error reading main blogs file:", error);
      }
    }

    // Merge individual files with references, prioritizing individual files
    const allBlogs = [...individualBlogs];
    blogReferences.forEach((reference) => {
      if (!allBlogs.find((blog) => blog.id === reference.id)) {
        // If individual file doesn't exist, create it from reference
        // This handles cases where blogs.json has data but individual file is missing
        allBlogs.push(reference);
      }
    });

    return allBlogs;
  } catch (error) {
    console.error("Error reading blogs:", error);
    return [];
  }
};

// Helper function to write blog to individual file
const writeBlog = (blogId, blogData) => {
  try {
    writeBlogData(blogId, blogData);
    return true;
  } catch (error) {
    console.error("Error writing blog:", error);
    return false;
  }
};

// Helper function to update main blogs.json file with references only
const updateMainBlogsFile = (blogs) => {
  try {
    console.log("Updating main blogs file:", blogsDataPath);
    console.log("File exists:", fs.existsSync(blogsDataPath));
    console.log("Blogs to write:", blogs.length);

    // Ensure the directory exists
    const dir = path.dirname(blogsDataPath);
    fs.ensureDirSync(dir);

    // Create references with metadata only, not full content
    const blogReferences = blogs.map((blog) => ({
      id: blog.id,
      title: blog.title,
      excerpt: blog.excerpt,
      author: blog.author,
      category: blog.category,
      tags: blog.tags,
      status: blog.status,
      featured: blog.featured,
      createdAt: blog.createdAt,
      updatedAt: blog.updatedAt,
      images: blog.images,
      // Don't include full content in the reference
      // content is stored in individual files only
    }));

    fs.writeJsonSync(blogsDataPath, blogReferences, { spaces: 2 });
    console.log("Successfully updated main blogs file with references");
    return true;
  } catch (error) {
    console.error("Error updating main blogs file:", error);
    return false;
  }
};

// Get all blogs (returns references only for listing)
const getAllBlogs = () => {
  try {
    // Read from main blogs.json file for references only
    let blogReferences = [];
    if (fs.existsSync(blogsDataPath)) {
      try {
        blogReferences = fs.readJsonSync(blogsDataPath);
      } catch (error) {
        console.error("Error reading main blogs file:", error);
      }
    }
    return blogReferences;
  } catch (error) {
    console.error("Error reading blogs:", error);
    return [];
  }
};

// Get blog by ID
const getBlogById = (id) => {
  try {
    const dataFilePath = getBlogDataFilePath(id);
    if (fs.existsSync(dataFilePath)) {
      return fs.readJsonSync(dataFilePath);
    }
    return null;
  } catch (error) {
    console.error("Error reading blog by ID:", error);
    return null;
  }
};

// Create new blog
const createBlog = (blogData, files) => {
  const blogId = uuidv4();

  // Process uploaded images
  const processedImages = [];
  if (files && files.length > 0) {
    const imagesFolder = getBlogImagesFolderPath(blogId);
    fs.ensureDirSync(imagesFolder);

    files.forEach((file, index) => {
      const newFileName = `${Date.now()}-${index}${path.extname(
        file.originalname
      )}`;
      const newFilePath = path.join(imagesFolder, newFileName);

      // Copy file to blog's images folder
      fs.copyFileSync(file.path, newFilePath);

      processedImages.push({
        filename: newFileName,
        originalName: file.originalname,
        path: `/blogs/${blogId}/images/${newFileName}`,
      });
    });
  }

  const newBlog = {
    id: blogId,
    title: blogData.title,
    excerpt: blogData.excerpt,
    content: blogData.content,
    author: blogData.author || "Admin",
    category: blogData.category || "General",
    tags: blogData.tags ? JSON.parse(blogData.tags) : [],
    status: blogData.status || "draft",
    featured: blogData.featured === "true",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    images: processedImages,
  };

  if (writeBlog(blogId, newBlog)) {
    // Also update the main blogs.json file
    let allBlogs = readBlogs();
    // Only add if not already present
    if (!allBlogs.find((blog) => blog.id === blogId)) {
      allBlogs.push(newBlog);
    }
    updateMainBlogsFile(allBlogs);

    return newBlog;
  } else {
    throw new Error("Failed to save blog");
  }
};

// Update blog
const updateBlog = (id, blogData, files) => {
  const existingBlog = getBlogById(id);
  if (!existingBlog) {
    throw new Error("Blog not found");
  }

  // Process new uploaded images
  const newImages = [];
  if (files && files.length > 0) {
    const imagesFolder = getBlogImagesFolderPath(id);
    fs.ensureDirSync(imagesFolder);

    files.forEach((file, index) => {
      const newFileName = `${Date.now()}-${index}${path.extname(
        file.originalname
      )}`;
      const newFilePath = path.join(imagesFolder, newFileName);

      // Copy file to blog's images folder
      fs.copyFileSync(file.path, newFilePath);

      newImages.push({
        filename: newFileName,
        originalName: file.originalname,
        path: `/blogs/${id}/images/${newFileName}`,
      });
    });
  }

  const updatedBlog = {
    ...existingBlog,
    title: blogData.title || existingBlog.title,
    excerpt: blogData.excerpt || existingBlog.excerpt,
    content: blogData.content || existingBlog.content,
    author: blogData.author || existingBlog.author,
    category: blogData.category || existingBlog.category,
    tags: blogData.tags ? JSON.parse(blogData.tags) : existingBlog.tags,
    status: blogData.status || existingBlog.status,
    featured: blogData.featured === "true",
    updatedAt: new Date().toISOString(),
    images: [...(existingBlog.images || []), ...newImages],
  };

  if (writeBlog(id, updatedBlog)) {
    // Also update the main blogs.json file
    const allBlogs = readBlogs();
    const blogIndex = allBlogs.findIndex((blog) => blog.id === id);
    if (blogIndex !== -1) {
      allBlogs[blogIndex] = updatedBlog;
    } else {
      allBlogs.push(updatedBlog);
    }
    updateMainBlogsFile(allBlogs);

    return updatedBlog;
  } else {
    throw new Error("Failed to update blog");
  }
};

// Delete blog
const deleteBlog = (id) => {
  const existingBlog = getBlogById(id);
  if (!existingBlog) {
    throw new Error("Blog not found");
  }

  // Delete the entire blog folder (includes data.json and images folder)
  deleteBlogFolder(id);

  // Also update the main blogs.json file
  const allBlogs = readBlogs();
  const filteredBlogs = allBlogs.filter((blog) => blog.id !== id);
  updateMainBlogsFile(filteredBlogs);

  return { message: "Blog deleted successfully" };
};

// Delete specific image from blog
const deleteBlogImage = (blogId, imageFilename) => {
  const existingBlog = getBlogById(blogId);
  if (!existingBlog) {
    throw new Error("Blog not found");
  }

  // Remove image from blog data
  const updatedImages = existingBlog.images.filter(
    (img) => img.filename !== imageFilename
  );

  // Delete image file
  const imagePath = path.join(getBlogImagesFolderPath(blogId), imageFilename);
  if (fs.existsSync(imagePath)) {
    fs.unlinkSync(imagePath);
  }

  const updatedBlog = {
    ...existingBlog,
    images: updatedImages,
    updatedAt: new Date().toISOString(),
  };

  if (writeBlog(blogId, updatedBlog)) {
    return updatedBlog;
  } else {
    throw new Error("Failed to update blog");
  }
};

module.exports = {
  getAllBlogs,
  getBlogById,
  createBlog,
  updateBlog,
  deleteBlog,
  deleteBlogImage,
};
