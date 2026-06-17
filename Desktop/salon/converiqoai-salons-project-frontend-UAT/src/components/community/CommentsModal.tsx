"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Heart } from "lucide-react";
import Image from "next/image";
import { useTheme } from "@/context/ThemeContext";
import { getGlassCard, getMutedText, getCardTitle, getGlamourColors } from "@/utils/glamourTheme";
import { Modal } from "@/components/ui/modal";

interface Comment {
  id: string;
  username: string;
  avatar: string;
  text: string;
  likes: number;
  timestamp: string;
  isLiked?: boolean;
}

interface CommentsModalProps {
  isOpen: boolean;
  onClose: () => void;
  postId: string;
  comments: Comment[];
  onAddComment?: (text: string) => void;
}

const CommentsModal: React.FC<CommentsModalProps> = ({
  isOpen,
  onClose,
  comments: initialComments,
  onAddComment,
}) => {
  const { theme } = useTheme();
  const colors = getGlamourColors(theme);
  const [comments, setComments] = useState(initialComments);
  const [newComment, setNewComment] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newComment.trim()) {
      const comment: Comment = {
        id: Date.now().toString(),
        username: "You",
        avatar: "/images/user/user-01.jpg",
        text: newComment,
        likes: 0,
        timestamp: "Just now",
        isLiked: false,
      };
      setComments([...comments, comment]);
      onAddComment?.(newComment);
      setNewComment("");
    }
  };

  const handleLike = (commentId: string) => {
    setComments(
      comments.map((comment) =>
        comment.id === commentId
          ? {
              ...comment,
              isLiked: !comment.isLiked,
              likes: comment.isLiked ? comment.likes - 1 : comment.likes + 1,
            }
          : comment
      )
    );
  };

  const glassCardStyle = getGlassCard(theme, "soft");

  return (
    <Modal isOpen={isOpen} onClose={onClose} className="max-w-2xl">
      <div className="p-0" style={glassCardStyle}>
        {/* Header - Instagram/Facebook Style */}
        <div className="flex items-center justify-between p-4 border-b sticky top-0 z-10"
          style={{ 
            background: theme === "dark" ? colors.panel : colors.card,
            borderColor: theme === "dark" ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)"
          }}>
          <h2 style={getCardTitle(theme)} className="text-lg font-semibold">
            Comments
          </h2>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-opacity-10 transition-colors"
            style={{ color: colors.textMuted }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Comments List - Instagram/Facebook Style */}
        <div className="max-h-[500px] overflow-y-auto px-4 py-2">
          <AnimatePresence>
            {comments.length === 0 ? (
              <div className="text-center py-8">
                <p style={getMutedText(theme)} className="text-sm">
                  No comments yet. Be the first to comment!
                </p>
              </div>
            ) : (
              comments.map((comment) => (
                <motion.div
                  key={comment.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="flex gap-3 py-3"
                >
                  <div className="relative w-8 h-8 rounded-full overflow-hidden flex-shrink-0 border"
                    style={{ borderColor: colors.border }}>
                    <Image
                      src={comment.avatar}
                      alt={comment.username}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start gap-2 mb-1">
                      <span style={getCardTitle(theme)} className="font-semibold text-sm">
                        {comment.username}
                      </span>
                      <span style={getMutedText(theme)} className="text-xs whitespace-nowrap">
                        {comment.timestamp}
                      </span>
                    </div>
                    <p style={getMutedText(theme)} className="text-sm mb-1 break-words">
                      {comment.text}
                    </p>
                    <div className="flex items-center gap-4 mt-1">
                      <button
                        onClick={() => handleLike(comment.id)}
                        className="flex items-center gap-1 hover:opacity-70 transition-opacity"
                      >
                        <Heart
                          size={12}
                          fill={comment.isLiked ? "#EF4444" : "none"}
                          stroke={comment.isLiked ? "#EF4444" : colors.textMuted}
                          strokeWidth={comment.isLiked ? 0 : 1.5}
                          className="transition-all"
                        />
                        {comment.likes > 0 && (
                          <span style={getMutedText(theme)} className="text-xs font-medium">
                            {comment.likes}
                          </span>
                        )}
                      </button>
                      <button
                        style={getMutedText(theme)}
                        className="text-xs font-medium hover:opacity-70 transition-opacity"
                      >
                        Reply
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>

        {/* Comment Input - Instagram/Facebook Style */}
        <div className="p-4 border-t sticky bottom-0"
          style={{ 
            background: theme === "dark" ? colors.panel : colors.card,
            borderColor: theme === "dark" ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)"
          }}>
          <form onSubmit={handleSubmit} className="flex gap-2 items-center">
            <div className="relative w-8 h-8 rounded-full overflow-hidden flex-shrink-0 border"
              style={{ borderColor: colors.border }}>
              <Image
                src="/images/user/user-01.jpg"
                alt="Your avatar"
                fill
                className="object-cover"
              />
            </div>
            <input
              type="text"
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Add a comment..."
              className="flex-1 px-4 py-2 rounded-full border focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:ring-opacity-50 text-sm"
              style={{
                background: theme === "dark" ? colors.background : "#F5F5F5",
                borderColor: colors.border,
                color: colors.text,
              }}
            />
            <button
              type="submit"
              disabled={!newComment.trim()}
              className="px-4 py-2 rounded-full transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm font-semibold"
              style={{
                background: newComment.trim() ? "#0095F6" : colors.panel,
                color: newComment.trim() ? "#fff" : colors.textMuted,
              }}
            >
              Post
            </button>
          </form>
        </div>
      </div>
    </Modal>
  );
};

export default CommentsModal;

