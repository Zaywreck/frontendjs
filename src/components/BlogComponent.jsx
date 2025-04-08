import { useState, useEffect } from "react";
import axios from "axios";
import { baseUrlAdmin } from "../lib/constants";

const BlogComponent = ({ blogs, fetchBlogs, deleteBlog }) => {
  const [newBlog, setNewBlog] = useState({
    title: "",
    content: "",
    date: "",
    author: "",
  });
  const [error, setError] = useState("");
  const [editingBlog, setEditingBlog] = useState(null);

  useEffect(() => {
    fetchBlogs();
  }, [fetchBlogs]);

  const addBlog = async () => {
    try {
      await axios.post(`${baseUrlAdmin}blogs`, newBlog);
      fetchBlogs();
      setNewBlog({ title: "", content: "", date: "", author: "" });
      setError("");
    } catch (err) {
      setError("Blog eklerken hata oluştu.");
      console.log(err);
    }
  };

  const updateBlog = async () => {
    try {
      await axios.put(`${baseUrlAdmin}blogs/${editingBlog.id}`, newBlog);
      fetchBlogs();
      setEditingBlog(null);
      setNewBlog({ title: "", content: "", date: "", author: "" });
      setError("");
    } catch (err) {
      setError("Blog güncellerken hata oluştu.");
      console.log(err);
    }
  };

  const handleEdit = (blog) => {
    setEditingBlog(blog);
    setNewBlog(blog);
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white shadow-lg rounded-lg">
      <h2 className="text-2xl font-semibold text-gray-800 mb-4">
        {editingBlog ? "Blog Güncelle" : "Yeni Blog Ekle"}
      </h2>
      <input
        type="text"
        placeholder="Başlık"
        value={newBlog.title}
        onChange={(e) => setNewBlog({ ...newBlog, title: e.target.value })}
        className="border p-3 rounded-lg w-full mb-4"
      />
      <textarea
        placeholder="İçerik"
        value={newBlog.content}
        onChange={(e) => setNewBlog({ ...newBlog, content: e.target.value })}
        className="border p-3 rounded-lg w-full mb-4"
      />
      <input
        type="date"
        value={newBlog.date}
        onChange={(e) => setNewBlog({ ...newBlog, date: e.target.value })}
        className="border p-3 rounded-lg w-full mb-4"
      />
      <input
        type="text"
        placeholder="Yazar"
        value={newBlog.author}
        onChange={(e) => setNewBlog({ ...newBlog, author: e.target.value })}
        className="border p-3 rounded-lg w-full mb-4"
      />
      <button
        onClick={editingBlog ? updateBlog : addBlog}
        className="w-full bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
      >
        {editingBlog ? "Blog Güncelle" : "Blog Ekle"}
      </button>

      <h2 className="text-2xl font-semibold text-gray-800 mt-8">Bloglar</h2>
      <ul className="mt-4 space-y-4">
        {blogs.map((blog) => (
          <li key={blog.id} className="bg-gray-100 p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold">{blog.title}</h3>
            <p>{blog.content}</p>
            <p className="text-sm text-gray-600">{blog.date} - {blog.author}</p>
            <div className="flex space-x-4 mt-4">
              <button
                onClick={() => handleEdit(blog)}
                className="bg-yellow-600 text-white px-4 py-2 rounded-lg hover:bg-yellow-700"
              >
                Düzenle
              </button>
              <button
                onClick={() => deleteBlog(blog.id)}
                className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
              >
                Sil
              </button>
            </div>
          </li>
        ))}
      </ul>
      {error && <div className="text-red-600 mt-4">{error}</div>}
    </div>
  );
};

export default BlogComponent;