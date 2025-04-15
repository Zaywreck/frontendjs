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
    <div className="w-full">
      <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-500 mb-6">
        {editingBlog ? "Blog Güncelle" : "Yeni Blog Ekle"}
      </h2>
      <input
        type="text"
        placeholder="Başlık"
        value={newBlog.title}
        onChange={(e) => setNewBlog({ ...newBlog, title: e.target.value })}
        className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-white mb-4"
      />
      <textarea
        placeholder="İçerik"
        value={newBlog.content}
        onChange={(e) => setNewBlog({ ...newBlog, content: e.target.value })}
        className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-white mb-4"
        rows="6"
      ></textarea>
      <input
        type="date"
        value={newBlog.date}
        onChange={(e) => setNewBlog({ ...newBlog, date: e.target.value })}
        className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-white mb-4"
      />
      <input
        type="text"
        placeholder="Yazar"
        value={newBlog.author}
        onChange={(e) => setNewBlog({ ...newBlog, author: e.target.value })}
        className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-white mb-4"
      />
      <div className="flex justify-end mb-8">
        {editingBlog ? (
          <div className="space-x-3">
            <button
              onClick={() => {
                setEditingBlog(null);
                setNewBlog({ title: "", content: "", date: "", author: "" });
              }}
              className="px-5 py-2 bg-gray-700 text-white rounded-full font-medium hover:bg-gray-600 transition-all duration-300"
            >
              İptal
            </button>
            <button
              onClick={updateBlog}
              className="px-5 py-2 bg-indigo-600 text-white rounded-full font-medium hover:bg-indigo-700 shadow-lg shadow-indigo-500/20 transition-all duration-300"
            >
              Güncelle
            </button>
          </div>
        ) : (
          <button
            onClick={addBlog}
            className="px-5 py-2 bg-indigo-600 text-white rounded-full font-medium hover:bg-indigo-700 shadow-lg shadow-indigo-500/20 transition-all duration-300"
          >
            Ekle
          </button>
        )}
      </div>

      <div className="mt-10">
        <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-500 mb-6">Mevcut Bloglar</h3>
        <div className="space-y-4">
          {blogs.map((blog) => (
            <div key={blog.id} className="bg-gray-800/70 p-5 rounded-xl shadow-lg border border-indigo-500/10 hover:border-indigo-500/30 transition-all duration-300">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="text-lg font-bold text-indigo-400">{blog.title}</h4>
                  <p className="text-gray-300 mt-2">{blog.content}</p>
                  <p className="text-sm text-gray-400 mt-2">{blog.date} - {blog.author}</p>
                </div>
                <div className="space-x-2">
                  <button
                    onClick={() => handleEdit(blog)}
                    className="bg-indigo-600 text-white px-3 py-1 rounded-md hover:bg-indigo-700 transition-all duration-300"
                  >
                    Düzenle
                  </button>
                  <button
                    onClick={() => deleteBlog(blog.id)}
                    className="bg-red-600 text-white px-3 py-1 rounded-md hover:bg-red-700 transition-all duration-300"
                  >
                    Sil
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {error && <div className="text-red-400 p-3 bg-red-900/30 rounded-lg mb-4">{error}</div>}
    </div>
  );
};

export default BlogComponent;