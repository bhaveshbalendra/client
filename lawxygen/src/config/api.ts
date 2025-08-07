// API Configuration
export const API_CONFIG = {
  // Backend API base URL
  BASE_URL:
    process.env.NODE_ENV === "production"
      ? "https://your-production-api.com"
      : "http://localhost:5000",

  // API endpoints
  ENDPOINTS: {
    BLOGS: "/api/blogs",
    BLOG_BY_ID: (id: string) => `/api/blogs/${id}`,
    HEALTH: "/api/health",
  },
};

// Helper function to get full API URL
export const getApiUrl = (endpoint: string): string => {
  return `${API_CONFIG.BASE_URL}${endpoint}`;
};
