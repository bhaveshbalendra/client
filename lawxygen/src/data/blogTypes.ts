export interface BlogImage {
  filename: string;
  originalName: string;
  path: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  category: string;
  tags: string[];
  status: "published" | "draft";
  featured: boolean;
  images: BlogImage[];
  createdAt: string;
  updatedAt: string;
}

export interface BlogData {
  blogs: BlogPost[];
}
