import { useState, useEffect } from "react";
import axios from "axios";
import { baseUrlAdmin } from "../lib/constants";

const BlogPage = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const response = await axios.get(`${baseUrlAdmin}blogs`);
        setBlogs(response.data);
      } catch (error) {
        console.error("Bloglar yüklenirken hata oluştu:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, []);

  if (loading) return <div className="text-center py-10">Yükleniyor...</div>;

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Blog Yazılarım</h1>
      <ul className="space-y-6">
        {blogs.map((blog) => (
          <li key={blog.id} className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-semibold text-gray-800">{blog.title}</h2>
            <p className="text-sm text-gray-500 mt-1">{blog.date} - {blog.author}</p>
            <p className="text-gray-700 mt-2">{blog.content}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default BlogPage;