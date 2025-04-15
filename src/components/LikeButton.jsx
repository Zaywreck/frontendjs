import { useState } from "react";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { toggleLike } from "../lib/api";
import { useAuth } from "../lib/AuthContext";

const LikeButton = ({ blogId, initialLikes = [], onLikeToggle }) => {
  const { isAuthenticated, user } = useAuth();
  const [likes, setLikes] = useState(initialLikes);
  const [isLiking, setIsLiking] = useState(false);
  const [error, setError] = useState("");
  
  // Check if the current user has liked this post
  const hasLiked = isAuthenticated && user && likes.includes(user.id);
  
  const handleLikeClick = async () => {
    if (!isAuthenticated) {
      setError("Beğenmek için giriş yapmalısınız");
      setTimeout(() => setError(""), 3000); // Clear error after 3 seconds
      return;
    }
    
    if (!user || !user.id) {
      setError("Kullanıcı bilgisi bulunamadı");
      return;
    }
    
    setIsLiking(true);
    try {
      const response = await toggleLike(blogId, user.id);
      
      // Update the local likes state
      if (hasLiked) {
        // Remove the user's ID from likes
        setLikes(likes.filter(id => id !== user.id));
      } else {
        // Add the user's ID to likes
        setLikes([...likes, user.id]);
      }
      
      // Call the parent callback if provided
      if (typeof onLikeToggle === 'function') {
        onLikeToggle(response.data.likes);
      }
    } catch (err) {
      console.error("Error toggling like:", err);
      setError("Beğeni işlemi sırasında bir hata oluştu");
      setTimeout(() => setError(""), 3000);
    } finally {
      setIsLiking(false);
    }
  };
  
  return (
    <div className="flex items-center">
      <motion.button
        whileTap={{ scale: 0.9 }}
        onClick={handleLikeClick}
        disabled={isLiking}
        className={`flex items-center space-x-1 px-3 py-2 rounded-full transition-colors ${
          hasLiked 
            ? "bg-pink-500/20 text-pink-400 hover:bg-pink-500/30" 
            : "bg-gray-800 text-gray-400 hover:bg-gray-700"
        }`}
      >
        <Heart 
          className={`${hasLiked ? "fill-pink-400" : ""} ${isLiking ? "animate-pulse" : ""}`} 
          size={18} 
        />
        <span>{likes.length}</span>
      </motion.button>
      
      {error && (
        <motion.span
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0 }}
          className="ml-2 text-sm text-red-400"
        >
          {error}
        </motion.span>
      )}
    </div>
  );
};

export default LikeButton;
