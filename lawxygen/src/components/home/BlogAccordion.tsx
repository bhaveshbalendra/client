import { createSlug, getPublishedBlogs } from "@/data/blogService";
import { BlogPost } from "@/data/blogTypes";
import { Calendar, ChevronLeft, ChevronRight, Tag, User } from "lucide-react";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const BlogAccordion = () => {
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const loadBlogs = () => {
      const publishedBlogs = getPublishedBlogs();
      // Get the 5 most recent blogs
      const recentBlogs = publishedBlogs
        .sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        )
        .slice(0, 5);
      setBlogs(recentBlogs);
    };

    loadBlogs();
  }, []);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === blogs.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? blogs.length - 1 : prevIndex - 1
    );
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const truncateText = (text: string, maxLength: number) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength).trim() + "...";
  };

  if (blogs.length === 0) {
    return null;
  }

  return (
    <section className="py-16 bg-gray-50">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 md:text-5xl lg:text-6xl font-roboto leading-tight">
            Recent Legal Insights
          </h2>
          <p className="mt-6 text-xl text-gray-600 max-w-4xl mx-auto font-roboto leading-relaxed">
            Stay updated with the latest legal news, insights, and expert advice
          </p>
        </div>

        <div className="max-w-6xl mx-auto relative">
          {/* Carousel Container */}
          <div className="relative overflow-hidden rounded-2xl">
            <div className="flex transition-transform duration-500 ease-in-out">
              {blogs.map((blog, index) => (
                <div
                  key={blog.id}
                  className="w-full flex-shrink-0"
                  style={{ transform: `translateX(-${currentIndex * 100}%)` }}
                >
                  <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-lg">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                      {/* Blog Content */}
                      <div className="space-y-6">
                        <div className="flex items-center gap-4">
                          <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-primary/10 text-primary">
                            {blog.category}
                          </span>
                          {blog.featured && (
                            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-yellow-100 text-yellow-800">
                              Featured
                            </span>
                          )}
                        </div>

                        <h3 className="text-3xl font-bold text-gray-900 font-roboto leading-tight">
                          {blog.title}
                        </h3>

                        <p className="text-lg text-gray-600 font-roboto leading-relaxed">
                          {truncateText(blog.excerpt, 200)}
                        </p>

                        <div className="flex items-center gap-6 text-sm text-gray-500 font-roboto">
                          <div className="flex items-center gap-2">
                            <Calendar className="w-5 h-5" />
                            <span>{formatDate(blog.createdAt)}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <User className="w-5 h-5" />
                            <span>{blog.author}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Tag className="w-5 h-5" />
                            <span>{blog.tags.slice(0, 2).join(", ")}</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-4">
                          <span className="text-sm text-gray-500 font-roboto">
                            Read time: ~
                            {Math.ceil(blog.content.split(" ").length / 200)}{" "}
                            min
                          </span>
                          <Link
                            to={`/blog/${createSlug(blog.title)}`}
                            className="inline-flex items-center px-6 py-3 bg-primary text-white font-bold rounded-xl hover:bg-primary/90 transition-all duration-200 hover:shadow-lg font-roboto"
                          >
                            Read Full Article
                            <ChevronRight className="w-5 h-5 ml-2" />
                          </Link>
                        </div>
                      </div>

                      {/* Blog Image or Placeholder */}
                      <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-xl p-8 flex items-center justify-center">
                        <div className="text-center">
                          <div className="w-24 h-24 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Tag className="w-12 h-12 text-primary" />
                          </div>
                          <p className="text-primary font-semibold font-roboto">
                            Legal Insights
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute -left-6 top-1/2 transform -translate-y-1/2 bg-white hover:bg-gray-50 border border-gray-200 rounded-full p-4 shadow-lg transition-all duration-200 hover:shadow-xl z-10"
          >
            <ChevronLeft className="w-6 h-6 text-gray-700" />
          </button>

          <button
            onClick={nextSlide}
            className="absolute -right-6 top-1/2 transform -translate-y-1/2 bg-white hover:bg-gray-50 border border-gray-200 rounded-full p-4 shadow-lg transition-all duration-200 hover:shadow-xl z-10"
          >
            <ChevronRight className="w-6 h-6 text-gray-700" />
          </button>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-8 space-x-2">
            {blogs.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-200 ${
                  index === currentIndex
                    ? "bg-primary w-8"
                    : "bg-gray-300 hover:bg-gray-400"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="text-center mt-12">
          <Link
            to="/blog"
            className="inline-flex items-center px-8 py-4 bg-primary text-white font-bold text-lg rounded-xl hover:bg-primary/90 transition-all duration-200 hover:shadow-lg font-roboto"
          >
            View All Blog Posts
            <ChevronRight className="w-5 h-5 ml-3" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default BlogAccordion;
