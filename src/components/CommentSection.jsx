import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { MessageSquare, Send, Lock, Edit, Trash, X, Check } from "lucide-react";
import { useAuth } from "../lib/AuthContext";
import { updateComment, deleteComment } from "../lib/api";

const CommentSection = ({ comments = [], blogId, onAddComment }) => {
  // State for editing comments
  const [editingCommentId, setEditingCommentId] = useState(null);
  const [editedCommentText, setEditedCommentText] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const { isAuthenticated, user } = useAuth();
  const [name, setName] = useState("");
  const [comment, setComment] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  
  // Set name from logged-in user if available
  useEffect(() => {
    if (isAuthenticated && user?.name) {
      setName(user.name);
    }
  }, [isAuthenticated, user]);

  // Format date to a more readable format
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('tr-TR', options);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!name.trim() || !comment.trim()) {
      setError("İsim ve yorum alanları boş bırakılamaz.");
      return;
    }
    
    setIsSubmitting(true);
    setError("");
    
    try {
      // Include userId if user is authenticated
      await onAddComment(blogId, { 
        name, 
        comment,
        userId: isAuthenticated && user ? user.id : null
      });
      setName("");
      setComment("");
    } catch (err) {
      setError("Yorum eklenirken bir hata oluştu. Lütfen tekrar deneyin.");
      console.error("Comment submission error:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle editing a comment
  const handleEditClick = (comment) => {
    setEditingCommentId(comment.id);
    setEditedCommentText(comment.comment);
  };

  // Handle saving an edited comment
  const handleSaveEdit = async (commentId) => {
    if (!editedCommentText.trim()) {
      setError("Yorum alanı boş bırakılamaz.");
      return;
    }

    setIsEditing(true);
    try {
      await updateComment(blogId, commentId, {
        comment: editedCommentText,
        userId: user?.id
      });
      
      // Update the comment in the local state
      const updatedComments = comments.map(c => {
        if (c.id === commentId) {
          return { ...c, comment: editedCommentText, updatedAt: new Date().toISOString() };
        }
        return c;
      });
      
      // Reset editing state
      setEditingCommentId(null);
      setEditedCommentText("");
      
      // Force a refresh by calling the parent's callback
      if (typeof onAddComment === 'function') {
        // This is a bit of a hack to force a refresh - the parent component should re-fetch comments
        onAddComment(blogId, { refresh: true });
      }
    } catch (err) {
      setError("Yorum güncellenirken bir hata oluştu.");
      console.error("Comment update error:", err);
    } finally {
      setIsEditing(false);
    }
  };

  // Handle canceling an edit
  const handleCancelEdit = () => {
    setEditingCommentId(null);
    setEditedCommentText("");
  };

  // Handle deleting a comment
  const handleDeleteComment = async (commentId) => {
    if (!window.confirm("Bu yorumu silmek istediğinizden emin misiniz?")) {
      return;
    }

    setIsDeleting(true);
    try {
      await deleteComment(blogId, commentId, user?.id);
      
      // Update the local state to remove the deleted comment
      const updatedComments = comments.filter(c => c.id !== commentId);
      
      // Force a refresh by calling the parent's callback
      if (typeof onAddComment === 'function') {
        // This is a bit of a hack to force a refresh - the parent component should re-fetch comments
        onAddComment(blogId, { refresh: true });
      }
    } catch (err) {
      setError("Yorum silinirken bir hata oluştu.");
      console.error("Comment deletion error:", err);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="mt-12">
      <div className="mb-8">
        <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-500 flex items-center">
          <MessageSquare className="w-6 h-6 mr-2" />
          Yorumlar ({comments.length})
        </h3>
        
        {/* Comment Form */}
        <form onSubmit={handleSubmit} className="mt-6 bg-gray-800 rounded-xl p-6">
          {error && (
            <div className="mb-4 p-3 bg-red-900/30 text-red-400 rounded-lg text-sm">
              {error}
            </div>
          )}
          
          <div className="mb-4">
            <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-1 flex items-center">
              İsim
              {isAuthenticated && (
                <span className="ml-2 text-xs text-indigo-400 flex items-center">
                  <Lock className="w-3 h-3 mr-1" />
                  Otomatik dolduruldu
                </span>
              )}
            </label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-white"
              placeholder="İsminiz"
              disabled={isSubmitting || (isAuthenticated && user?.name)}
              readOnly={isAuthenticated && user?.name}
            />
          </div>
          
          <div className="mb-4">
            <label htmlFor="comment" className="block text-sm font-medium text-gray-300 mb-1">
              Yorum
            </label>
            <textarea
              id="comment"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-white min-h-[100px]"
              placeholder="Yorumunuz..."
              disabled={isSubmitting}
            />
          </div>
          
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex items-center px-5 py-2 bg-indigo-600 text-white rounded-full font-medium hover:bg-indigo-700 transition-colors duration-300 disabled:opacity-50"
          >
            <Send className="w-4 h-4 mr-2" />
            {isSubmitting ? "Gönderiliyor..." : "Yorum Yap"}
          </button>
        </form>
      </div>
      
      {/* Comments List */}
      <div className="space-y-4">
        {comments.length === 0 ? (
          <p className="text-gray-400 text-center py-6">Henüz yorum yapılmamış. İlk yorumu sen yap!</p>
        ) : (
          comments.map((comment, index) => (
            <motion.div
              key={comment.id || index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              className="bg-gray-800 rounded-lg p-4"
            >
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-semibold text-indigo-400">{comment.name}</h4>
                <div className="flex items-center">
                  <span className="text-xs text-gray-500 mr-2">
                    {comment.updatedAt ? `${formatDate(comment.updatedAt)} (düzenlendi)` : 
                     comment.createdAt ? formatDate(comment.createdAt) : "Şimdi"}
                  </span>
                  
                  {/* Show edit/delete buttons if the user is the author */}
                  {isAuthenticated && user && (user.id === comment.userId || user.name === comment.name) && (
                    <div className="flex space-x-2">
                      {editingCommentId !== comment.id && (
                        <>
                          <button 
                            onClick={() => handleEditClick(comment)}
                            className="text-indigo-400 hover:text-indigo-300 transition-colors"
                            title="Düzenle"
                            disabled={isEditing || isDeleting}
                          >
                            <Edit size={14} />
                          </button>
                          <button 
                            onClick={() => handleDeleteComment(comment.id)}
                            className="text-red-400 hover:text-red-300 transition-colors"
                            title="Sil"
                            disabled={isEditing || isDeleting}
                          >
                            <Trash size={14} />
                          </button>
                        </>
                      )}
                    </div>
                  )}
                </div>
              </div>
              
              {editingCommentId === comment.id ? (
                <div>
                  <textarea
                    value={editedCommentText}
                    onChange={(e) => setEditedCommentText(e.target.value)}
                    className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-white mb-2"
                    rows={3}
                    disabled={isEditing}
                  />
                  <div className="flex justify-end space-x-2">
                    <button
                      onClick={handleCancelEdit}
                      className="flex items-center px-3 py-1 bg-gray-700 text-white rounded-md hover:bg-gray-600 transition-colors"
                      disabled={isEditing}
                    >
                      <X size={14} className="mr-1" /> İptal
                    </button>
                    <button
                      onClick={() => handleSaveEdit(comment.id)}
                      className="flex items-center px-3 py-1 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors"
                      disabled={isEditing}
                    >
                      <Check size={14} className="mr-1" /> Kaydet
                    </button>
                  </div>
                </div>
              ) : (
                <p className="text-gray-300">{comment.comment}</p>
              )}
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
};

export default CommentSection;
