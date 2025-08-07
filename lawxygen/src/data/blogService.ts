import { getApiUrl } from "../config/api";
import { BlogData, BlogPost } from "./blogTypes";

// Type for blog references (without content)
type BlogReference = Omit<BlogPost, "content">;

// Import blogs data from individual folders
// This will be populated by the backend when blogs are created
let blogsData: BlogPost[] = [];

// Load blogs data from individual files
const loadBlogsData = async (): Promise<BlogPost[]> => {
  try {
    // Try to load from API first
    const apiUrl = getApiUrl("/api/blogs");
    console.log("🔄 Loading blogs from API:", apiUrl);

    const response = await fetch(apiUrl);
    if (response.ok) {
      const contentType = response.headers.get("content-type");
      if (contentType && contentType.includes("application/json")) {
        const references = await response.json();
        console.log("✅ Loaded", references.length, "blogs from API");
        // Convert references to full BlogPost objects with empty content
        blogsData = references.map((ref: BlogReference) => ({
          ...ref,
          content: "", // Content will be loaded separately when needed
        }));
      } else {
        // If response is not JSON, fallback to local data
        console.warn("⚠️ API returned non-JSON response, using local data");
        const localData = await import("./blogs.json");
        const references = localData.default;
        // Convert references to full BlogPost objects with empty content
        blogsData = references.map((ref: BlogReference) => ({
          ...ref,
          content: "", // Content will be loaded separately when needed
        }));
      }
    } else {
      // Fallback to local data if API is not available
      console.warn(
        "⚠️ API not available (status:",
        response.status,
        "), using local data"
      );
      const localData = await import("./blogs.json");
      const references = localData.default;
      // Convert references to full BlogPost objects with empty content
      blogsData = references.map((ref: BlogReference) => ({
        ...ref,
        content: "", // Content will be loaded separately when needed
      }));
    }
    return blogsData;
  } catch (error) {
    console.error("❌ Error loading blogs data:", error);
    // Fallback to local data
    const localData = await import("./blogs.json");
    const references = localData.default;
    // Convert references to full BlogPost objects with empty content
    blogsData = references.map((ref: BlogReference) => ({
      ...ref,
      content: "", // Content will be loaded separately when needed
    }));
    return blogsData;
  }
};

// Load full blog content by ID
export const loadFullBlogContent = async (
  blogId: string
): Promise<BlogPost | null> => {
  try {
    // Try to load from API first
    const response = await fetch(getApiUrl(`/api/blogs/${blogId}`));
    if (response.ok) {
      const contentType = response.headers.get("content-type");
      if (contentType && contentType.includes("application/json")) {
        return await response.json();
      } else {
        // If response is not JSON, fallback to local file
        console.warn("API returned non-JSON response, using local file");
        const localData = await import(`./blogs/${blogId}/data.json`);
        return localData.default;
      }
    } else {
      // Fallback to local file if API is not available
      console.warn("API not available, using local file");
      const localData = await import(`./blogs/${blogId}/data.json`);
      return localData.default;
    }
  } catch (error) {
    console.error("Error loading full blog content:", error);
    // Try to load from local file as last resort
    try {
      const localData = await import(`./blogs/${blogId}/data.json`);
      return localData.default;
    } catch (localError) {
      console.error("Failed to load from local file:", localError);
      return null;
    }
  }
};

// Get all published blogs
export const getPublishedBlogs = (): BlogPost[] => {
  return blogsData.filter((blog) => blog.status === "published");
};

// Get blog by ID
export const getBlogById = (id: string): BlogPost | undefined => {
  return blogsData.find((blog) => blog.id === id);
};

// Get blogs by category
export const getBlogsByCategory = (category: string): BlogPost[] => {
  return blogsData.filter(
    (blog) =>
      blog.status === "published" &&
      blog.category.toLowerCase() === category.toLowerCase()
  );
};

// Get featured blogs
export const getFeaturedBlogs = (): BlogPost[] => {
  return blogsData.filter(
    (blog) => blog.status === "published" && blog.featured
  );
};

// Get all categories
export const getCategories = (): string[] => {
  const categories = new Set(blogsData.map((blog) => blog.category));
  return Array.from(categories);
};

// Create slug from title
export const createSlug = (title: string): string => {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9 -]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
};

// Get blog by slug
export const getBlogBySlug = (slug: string): BlogPost | undefined => {
  return blogsData.find(
    (blog) => blog.status === "published" && createSlug(blog.title) === slug
  );
};

// Create unique slug
export const createUniqueSlug = (title: string): string => {
  const baseSlug = createSlug(title);
  const existingSlugs = blogsData.map((blog) => createSlug(blog.title));

  if (!existingSlugs.includes(baseSlug)) {
    return baseSlug;
  }

  let counter = 1;
  let uniqueSlug = `${baseSlug}-${counter}`;

  while (existingSlugs.includes(uniqueSlug)) {
    counter++;
    uniqueSlug = `${baseSlug}-${counter}`;
  }

  return uniqueSlug;
};

// Initialize blogs data
export const initializeBlogsData = async (): Promise<void> => {
  await loadBlogsData();
};

// Export the load function for external use
export { loadBlogsData };
