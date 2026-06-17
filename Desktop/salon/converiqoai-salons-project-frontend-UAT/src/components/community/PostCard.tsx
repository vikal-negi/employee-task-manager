"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Heart, MessageCircle, Bookmark, Share2, MoreVertical, Repeat2 } from "lucide-react";
import Image from "next/image";
import { useTheme } from "@/context/ThemeContext";
import { getGlassCard, getMutedText, getCardTitle, getGlamourColors, GLAMOUR_COLORS } from "@/utils/glamourTheme";
import RAGBadge, { RAGClassification } from "./RAGBadge";
import { Modal } from "@/components/ui/modal";

interface PostCardProps {
  id: string;
  username: string;
  avatar: string;
  image: string;
  caption: string;
  tags: string[];
  likes: number;
  comments: number;
  reposts?: number;
  isLiked?: boolean;
  isSaved?: boolean;
  isReposted?: boolean;
  classification: RAGClassification;
  onLike?: (id: string) => void;
  onComment?: (id: string) => void;
  onSave?: (id: string) => void;
  onShare?: (id: string) => void;
  onRepost?: (id: string) => void;
  onReport?: (id: string) => void;
}

const PostCard: React.FC<PostCardProps> = ({
  id,
  username,
  avatar,
  image,
  caption,
  tags,
  likes,
  comments,
  reposts = 0,
  isLiked = false,
  isSaved = false,
  isReposted = false,
  classification,
  onLike,
  onComment,
  onSave,
  onShare,
  onRepost,
  onReport,
}) => {
  const { theme } = useTheme();
  const colors = getGlamourColors(theme);
  const [liked, setLiked] = useState(isLiked);
  const [saved, setSaved] = useState(isSaved);
  const [reposted, setReposted] = useState(isReposted);
  const [likeCount, setLikeCount] = useState(likes);
  const [repostCount, setRepostCount] = useState(reposts);
  const [showReportModal, setShowReportModal] = useState(false);

  const handleLike = () => {
    setLiked(!liked);
    setLikeCount(liked ? likeCount - 1 : likeCount + 1);
    onLike?.(id);
  };

  const handleSave = () => {
    setSaved(!saved);
    onSave?.(id);
  };

  const handleRepost = () => {
    setReposted(!reposted);
    setRepostCount(reposted ? repostCount - 1 : repostCount + 1);
    onRepost?.(id);
  };

  const glassCardStyle = getGlassCard(theme, "soft");

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="mb-6"
        style={glassCardStyle}
      >
        {/* Header - Instagram/Facebook Style */}
        <div className="flex items-center justify-between p-4 pb-3 border-b"
          style={{ borderColor: theme === "dark" ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)" }}>
          <div className="flex items-center gap-3">
            <div className="relative w-10 h-10 rounded-full overflow-hidden border-2" 
              style={{ 
                borderColor: GLAMOUR_COLORS.gold,
                boxShadow: `0 0 0 2px ${theme === "dark" ? "rgba(212,175,55,0.3)" : "rgba(212,175,55,0.2)"}`
              }}>
              <Image
                src={avatar}
                alt={username}
                fill
                className="object-cover"
              />
            </div>
            <div>
              <h3 style={getCardTitle(theme)} className="font-semibold text-sm">
                {username}
              </h3>
              <p style={getMutedText(theme)} className="text-xs">
                2 hours ago
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <RAGBadge classification={classification} />
            <button
              onClick={() => setShowReportModal(true)}
              className="p-2 rounded-full hover:bg-opacity-10 transition-colors"
              style={{ color: colors.textMuted }}
            >
              <MoreVertical size={18} />
            </button>
          </div>
        </div>

        {/* Image */}
        <div className="relative w-full aspect-square overflow-hidden" 
          style={{ 
            background: theme === "dark" 
              ? colors.panel 
              : colors.background 
          }}>
          <Image
            src={image || avatar}
            alt={caption}
            fill
            className="object-cover"
            unoptimized
            onError={(e) => {
              // Fallback to avatar if image fails to load
              const target = e.target as HTMLImageElement;
              if (target.src !== avatar) {
                target.src = avatar;
              }
            }}
          />
        </div>

        {/* Actions - Instagram/Facebook Style */}
        <div className="flex items-center justify-between px-4 py-3 border-b"
          style={{ borderColor: theme === "dark" ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)" }}>
          <div className="flex items-center gap-4">
            <button
              onClick={handleLike}
              className="flex items-center gap-2 transition-all hover:scale-110 active:scale-95"
            >
              <Heart
                size={24}
                fill={liked ? "#EF4444" : "none"}
                stroke={liked ? "#EF4444" : colors.textMuted}
                strokeWidth={liked ? 0 : 2}
                className="transition-all"
              />
              <span style={getMutedText(theme)} className="text-sm font-semibold">
                {likeCount > 0 && likeCount}
              </span>
            </button>
            <button
              onClick={() => onComment?.(id)}
              className="flex items-center gap-2 transition-all hover:scale-110 active:scale-95"
            >
              <MessageCircle
                size={24}
                stroke={colors.textMuted}
                strokeWidth={2}
              />
              <span style={getMutedText(theme)} className="text-sm font-semibold">
                {comments > 0 && comments}
              </span>
            </button>
            <button
              onClick={handleRepost}
              className="flex items-center gap-2 transition-all hover:scale-110 active:scale-95"
            >
              <Repeat2
                size={24}
                fill={reposted ? GLAMOUR_COLORS.gold : "none"}
                stroke={reposted ? GLAMOUR_COLORS.gold : colors.textMuted}
                strokeWidth={2}
                className="transition-all"
              />
              <span style={getMutedText(theme)} className="text-sm font-semibold">
                {repostCount > 0 && repostCount}
              </span>
            </button>
            <button
              onClick={() => onShare?.(id)}
              className="transition-all hover:scale-110 active:scale-95"
            >
              <Share2
                size={24}
                stroke={colors.textMuted}
                strokeWidth={2}
              />
            </button>
          </div>
          <button
            onClick={handleSave}
            className="transition-all hover:scale-110 active:scale-95"
          >
            <Bookmark
              size={24}
              fill={saved ? GLAMOUR_COLORS.gold : "none"}
              stroke={saved ? GLAMOUR_COLORS.gold : colors.textMuted}
              strokeWidth={saved ? 0 : 2}
              className="transition-all"
            />
          </button>
        </div>

        {/* Caption & Tags - Instagram/Facebook Style */}
        <div className="px-4 py-3">
          <p style={getCardTitle(theme)} className="mb-2 text-sm">
            <span className="font-semibold mr-2">{username}</span>
            <span className="font-normal">{caption}</span>
          </p>
          {tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-2">
              {tags.map((tag, index) => (
                <span
                  key={index}
                  className="text-sm font-medium cursor-pointer hover:opacity-80 transition-opacity"
                  style={{ color: "#0095F6" }}
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
          {comments > 0 && (
            <button
              onClick={() => onComment?.(id)}
              style={getMutedText(theme)}
              className="text-sm mt-2 hover:opacity-70 transition-opacity"
            >
              View all {comments} {comments === 1 ? "comment" : "comments"}
            </button>
          )}
        </div>
      </motion.div>

      {/* Report Modal */}
      <Modal isOpen={showReportModal} onClose={() => setShowReportModal(false)}>
        <div className="p-6">
          <h2 style={getCardTitle(theme)} className="text-xl font-semibold mb-4">
            Report Post
          </h2>
          <p style={getMutedText(theme)} className="mb-6">
            Why are you reporting this post?
          </p>
          <div className="space-y-2">
            {[
              "Incorrect grooming advice",
              "Harmful beauty hack",
              "Offensive / spam content",
              "Misinformation",
              "Safety risk",
            ].map((reason) => (
              <button
                key={reason}
                onClick={() => {
                  onReport?.(id);
                  setShowReportModal(false);
                }}
                className="w-full text-left p-3 rounded-xl border transition-colors hover:bg-opacity-10"
                style={{
                  borderColor: colors.border,
                  color: colors.text,
                }}
              >
                {reason}
              </button>
            ))}
          </div>
        </div>
      </Modal>
    </>
  );
};

export default PostCard;

