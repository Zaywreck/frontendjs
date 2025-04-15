import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Calendar, MessageSquare } from "lucide-react";
import LikeButton from "./LikeButton";

const BlogCard = ({ blog }) => {
  // Format date to a more readable format
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('tr-TR', options);
  };

  // Truncate content for preview
  const truncateContent = (content, maxLength = 150) => {
    if (content.length <= maxLength) return content;
    return content.substring(0, maxLength) + '...';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-gradient-to-br from-gray-800 to-indigo-900 rounded-xl overflow-hidden shadow-xl hover:shadow-indigo-500/20 transition-all duration-300 hover:scale-[1.02]"
    >
      <div className="p-6">
        <h3 className="text-xl font-bold mb-3 text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-500">
          {blog.title}
        </h3>
        
        <div className="flex items-center text-gray-400 mb-4 text-sm">
          <Calendar className="w-4 h-4 mr-2" />
          <span>{formatDate(blog.date)}</span>
          <span className="mx-2">•</span>
          <span>{blog.author}</span>
        </div>
        
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center text-gray-400 text-sm">
            <MessageSquare className="w-4 h-4 mr-1" />
            <span>{blog.comments?.length || 0}</span>
          </div>
          <LikeButton blogId={blog.id} initialLikes={blog.likes || []} />
        </div>
        
        <p className="text-gray-300 mb-4 line-clamp-3">
          {truncateContent(blog.content)}
        </p>
        
        <Link 
          to={`/blog/${blog.id}`}
          className="inline-block px-4 py-2 bg-indigo-600 text-white rounded-full text-sm font-medium hover:bg-indigo-700 transition-colors duration-300"
        >
          Devamını Oku
        </Link>
      </div>
    </motion.div>
  );
};

export default BlogCard;
