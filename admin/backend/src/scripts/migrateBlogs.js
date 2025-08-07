const fs = require("fs-extra");
const path = require("path");
const {
  blogsDataPath,
  blogsFolderPath,
  createBlogFolderStructure,
  writeBlogData,
  getBlogImagesFolderPath,
} = require("../config/database");

const migrateBlogs = async () => {
  try {
    console.log("🚀 Starting blog migration...");

    // Check if old blogs.json exists
    if (!fs.existsSync(blogsDataPath)) {
      console.log("❌ No existing blogs.json found. Nothing to migrate.");
      return;
    }

    // Read existing blogs
    const existingBlogs = fs.readJsonSync(blogsDataPath);
    console.log(`📖 Found ${existingBlogs.length} blogs to migrate`);

    // Create blogs folder if it doesn't exist
    fs.ensureDirSync(blogsFolderPath);

    let migratedCount = 0;
    let errorCount = 0;

    for (const blog of existingBlogs) {
      try {
        console.log(`📝 Migrating blog: ${blog.title}`);

        // Create blog folder structure
        createBlogFolderStructure(blog.id);

        // Write blog data to individual file
        const blogDataPath = path.join(blogsFolderPath, blog.id, "data.json");
        fs.writeJsonSync(blogDataPath, blog, { spaces: 2 });

        // Handle images if they exist
        if (blog.images && blog.images.length > 0) {
          const imagesFolder = getBlogImagesFolderPath(blog.id);
          fs.ensureDirSync(imagesFolder);

          for (const image of blog.images) {
            const oldImagePath = path.join(
              __dirname,
              "../../../lawxygen/public",
              image.path
            );

            if (fs.existsSync(oldImagePath)) {
              const newImagePath = path.join(imagesFolder, image.filename);
              fs.copyFileSync(oldImagePath, newImagePath);
              console.log(`  📸 Migrated image: ${image.filename}`);
            }
          }
        }

        migratedCount++;
        console.log(`✅ Successfully migrated: ${blog.title}`);
      } catch (error) {
        console.error(`❌ Error migrating blog ${blog.title}:`, error.message);
        errorCount++;
      }
    }

    console.log("\n📊 Migration Summary:");
    console.log(`✅ Successfully migrated: ${migratedCount} blogs`);
    console.log(`❌ Failed migrations: ${errorCount} blogs`);

    if (migratedCount > 0) {
      console.log("\n💡 Migration completed! You can now:");
      console.log("1. Test the new blog structure");
      console.log("2. Delete the old blogs.json file if everything works");
      console.log("3. Update your frontend to use the new API endpoints");
    }
  } catch (error) {
    console.error("❌ Migration failed:", error);
  }
};

// Run migration if this file is executed directly
if (require.main === module) {
  migrateBlogs();
}

module.exports = { migrateBlogs };
