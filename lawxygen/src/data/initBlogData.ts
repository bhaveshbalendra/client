import { BlogPost } from "./blogTypes";

// Initialize empty blog data structure
export const initializeBlogData = (): BlogPost[] => {
  return [];
};

// Sample blog data for testing
export const sampleBlogs: BlogPost[] = [
  {
    id: "sample-blog-1",
    title: "Understanding Legal Contracts",
    excerpt:
      "A comprehensive guide to understanding and drafting legal contracts in India.",
    content: "Legal contracts are the foundation of business relationships...",
    author: "Legal Expert",
    category: "Business Law",
    tags: ["contracts", "business", "legal"],
    status: "published",
    featured: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    images: [],
  },
];

// Export for use in other files
export default sampleBlogs;
