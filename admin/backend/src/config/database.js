const path = require("path");
const fs = require("fs-extra");

// Get the absolute path to the project root (client/)
const projectRoot = path.resolve(__dirname, "../../../../");

// Data file paths - always use the existing lawxygen data folder
const lawxygenDataDir = path.join(projectRoot, "lawxygen", "src", "data");
const blogsDataPath = path.join(lawxygenDataDir, "blogs.json");
const blogsFolderPath = path.join(lawxygenDataDir, "blogs");

// Uploads directory in existing lawxygen public folder
const uploadsDir = path.join(projectRoot, "lawxygen", "public", "uploads");

// Ensure directories exist
const initializeDirectories = () => {
  fs.ensureDirSync(lawxygenDataDir);
  fs.ensureDirSync(uploadsDir);
  fs.ensureDirSync(blogsFolderPath);

  // Initialize blogs data file if it doesn't exist
  if (!fs.existsSync(blogsDataPath)) {
    fs.writeJsonSync(blogsDataPath, []);
  }
};

// Helper function to get blog folder path
const getBlogFolderPath = (blogId) => {
  return path.join(blogsFolderPath, blogId);
};

// Helper function to get blog data file path
const getBlogDataFilePath = (blogId) => {
  return path.join(getBlogFolderPath(blogId), "data.json");
};

// Helper function to get blog images folder path
const getBlogImagesFolderPath = (blogId) => {
  return path.join(getBlogFolderPath(blogId), "images");
};

// Helper function to create blog folder structure
const createBlogFolderStructure = (blogId) => {
  const blogFolder = getBlogFolderPath(blogId);
  const imagesFolder = getBlogImagesFolderPath(blogId);

  fs.ensureDirSync(blogFolder);
  fs.ensureDirSync(imagesFolder);
};

// Helper function to get all blog folders
const getAllBlogFolders = () => {
  if (!fs.existsSync(blogsFolderPath)) {
    return [];
  }

  const folders = fs.readdirSync(blogsFolderPath, { withFileTypes: true });
  return folders
    .filter((dirent) => dirent.isDirectory())
    .map((dirent) => dirent.name);
};

// Helper function to read blog data from individual files
const readAllBlogsData = () => {
  const blogFolders = getAllBlogFolders();
  const blogs = [];

  blogFolders.forEach((blogId) => {
    const dataFilePath = getBlogDataFilePath(blogId);
    if (fs.existsSync(dataFilePath)) {
      try {
        const blogData = fs.readJsonSync(dataFilePath);
        blogs.push(blogData);
      } catch (error) {
        console.error(`Error reading blog data for ${blogId}:`, error);
      }
    }
  });

  return blogs;
};

// Helper function to write blog data to individual file
const writeBlogData = (blogId, blogData) => {
  createBlogFolderStructure(blogId);
  const dataFilePath = getBlogDataFilePath(blogId);
  fs.writeJsonSync(dataFilePath, blogData, { spaces: 2 });
};

// Helper function to delete blog folder
const deleteBlogFolder = (blogId) => {
  const blogFolder = getBlogFolderPath(blogId);
  if (fs.existsSync(blogFolder)) {
    fs.removeSync(blogFolder);
  }
};

module.exports = {
  blogsDataPath,
  lawxygenDataDir,
  uploadsDir,
  blogsFolderPath,
  initializeDirectories,
  getBlogFolderPath,
  getBlogDataFilePath,
  getBlogImagesFolderPath,
  createBlogFolderStructure,
  getAllBlogFolders,
  readAllBlogsData,
  writeBlogData,
  deleteBlogFolder,
};
