import { getApiUrl } from "../config/api";

// Test API connectivity
export const testApiConnection = async (): Promise<boolean> => {
  try {
    const response = await fetch(getApiUrl("/api/health"));
    if (response.ok) {
      const data = await response.json();
      console.log("✅ API Connection successful:", data.message);
      return true;
    } else {
      console.warn("⚠️ API Connection failed:", response.status);
      return false;
    }
  } catch (error) {
    console.error("❌ API Connection error:", error);
    return false;
  }
};

// Test blogs API
export const testBlogsApi = async (): Promise<boolean> => {
  try {
    const response = await fetch(getApiUrl("/api/blogs"));
    if (response.ok) {
      const blogs = await response.json();
      console.log("✅ Blogs API working, found", blogs.length, "blogs");
      return true;
    } else {
      console.warn("⚠️ Blogs API failed:", response.status);
      return false;
    }
  } catch (error) {
    console.error("❌ Blogs API error:", error);
    return false;
  }
};
