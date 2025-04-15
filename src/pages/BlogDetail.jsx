import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { getBlog, addComment } from "../lib/api";
import CommentSection from "../components/CommentSection";
import LikeButton from "../components/LikeButton";
import { Calendar, User, ArrowLeft, MessageSquare } from "lucide-react";

const BlogDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        setLoading(true);
        const response = await getBlog(id);
        setBlog(response.data);
      } catch (err) {
        console.error("Error fetching blog:", err);
        setError("Blog yazısı yüklenirken bir hata oluştu.");
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [id]);

  const handleAddComment = async (blogId, commentData) => {
    try {
      // If it's just a refresh request, refetch the blog
      if (commentData.refresh) {
        const response = await getBlog(id);
        setBlog(response.data);
        return;
      }
      
      const response = await addComment(blogId, commentData);
      // Update the blog with the new comment
      setBlog({
        ...blog,
        comments: [...(blog.comments || []), response.data]
      });
      return response.data;
    } catch (error) {
      console.error("Error adding comment:", error);
      throw error;
    }
  };
  
  // Handle like toggle
  const handleLikeToggle = async () => {
    // Refresh the blog to get updated likes
    try {
      const response = await getBlog(id);
      setBlog(response.data);
    } catch (error) {
      console.error("Error refreshing blog after like:", error);
    }
  };

  // Format date to a more readable format
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('tr-TR', options);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 to-indigo-900">
        <p className="text-xl text-white animate-pulse">Yükleniyor...</p>
      </div>
    );
  }

  if (error || !blog) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-900 to-indigo-900 px-4">
        <div className="text-center max-w-md">
          <h2 className="text-2xl font-bold text-red-400 mb-4">
            {error || "Blog yazısı bulunamadı."}
          </h2>
          <p className="text-gray-300 mb-6">
            İstediğiniz blog yazısına şu anda ulaşılamıyor. Lütfen daha sonra tekrar deneyin.
          </p>
          <button
            onClick={() => navigate("/blog")}
            className="px-6 py-2 bg-indigo-600 text-white rounded-full font-semibold hover:bg-indigo-700 transition-all duration-300"
          >
            Blog Sayfasına Dön
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-gray-900 via-indigo-950 to-black text-white">
      <div className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 py-12">
        {/* Back Button */}
        <Link
          to="/blog"
          className="inline-flex items-center text-indigo-400 hover:text-indigo-300 mb-8 transition-colors duration-300"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Tüm Yazılar
        </Link>

        {/* Blog Content */}
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-gray-800/50 rounded-xl p-6 md:p-8 shadow-xl"
        >
          <h1 className="text-3xl md:text-4xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-500">
            {blog.title}
          </h1>

          <div className="flex flex-wrap items-center text-gray-400 mb-6 text-sm">
            <div className="flex items-center mr-6 mb-2">
              <Calendar className="w-4 h-4 mr-2" />
              <span>{formatDate(blog.date)}</span>
            </div>
            <div className="flex items-center mb-2">
              <User className="w-4 h-4 mr-2" />
              <span>{blog.author}</span>
            </div>
          </div>
          
          <div className="flex justify-between items-center mb-8">
            <div className="flex items-center text-gray-400 text-sm">
              <MessageSquare className="w-5 h-5 mr-2" />
              <span>{blog.comments?.length || 0} Yorum</span>
            </div>
            <LikeButton 
              blogId={blog.id} 
              initialLikes={blog.likes || []} 
              onLikeToggle={handleLikeToggle}
            />
          </div>

          {/* Blog Content - Split paragraphs for better readability */}
          <div className="prose prose-invert prose-indigo max-w-none">
            {blog.content.split('\n\n').map((paragraph, index) => (
              <p key={index} className="mb-4 text-gray-300 leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>
        </motion.article>

        {/* Comments Section */}
        <CommentSection 
          comments={blog.comments || []} 
          blogId={blog.id} 
          onAddComment={handleAddComment} 
        />
      </div>
    </div>
  );
};

export default BlogDetail;
