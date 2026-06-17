"use client";

import React, { useState, useEffect, useRef } from "react";
import { Search, TrendingUp, Image as ImageIcon, HelpCircle } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";
import { getBackgroundStyle, getSectionTitle, getMutedText, getPillStyle, getCardTitle, getGlamourColors } from "@/utils/glamourTheme";
import PostCard from "@/components/community/PostCard";
import CommentsModal from "@/components/community/CommentsModal";
import CreatePostModal from "@/components/community/CreatePostModal";
import { RAGClassification } from "@/components/community/RAGBadge";

// Import dummy data from centralized location
import { trendingTags, samplePosts, sampleComments } from '@/dummy-data/community/feed-data';

export default function CommunityFeedPage() {
  const { theme } = useTheme();
  const colors = getGlamourColors(theme);
  const [posts, setPosts] = useState(samplePosts);
  const [selectedPost, setSelectedPost] = useState<string | null>(null);
  const [showComments, setShowComments] = useState(false);
  const [showCreatePost, setShowCreatePost] = useState(false);
  const [loading, setLoading] = useState(false);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const loadMoreRef = useRef<HTMLDivElement>(null);

  const backgroundStyle = getBackgroundStyle(theme);

  useEffect(() => {
    // Infinite scroll setup
    if (observerRef.current) observerRef.current.disconnect();

    observerRef.current = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !loading) {
          setLoading(true);
          // Simulate loading more posts with unique IDs
          setTimeout(() => {
            const newPosts = samplePosts.map((post, idx) => ({
              ...post,
              id: `${post.id}-${Date.now()}-${idx}`, // Generate unique IDs
            }));
            setPosts((prevPosts) => [...prevPosts, ...newPosts]);
            setLoading(false);
          }, 1000);
        }
      },
      { threshold: 0.1 }
    );

    if (loadMoreRef.current) {
      observerRef.current.observe(loadMoreRef.current);
    }

    return () => {
      if (observerRef.current) observerRef.current.disconnect();
    };
  }, [loading]); // Remove posts from dependencies to avoid infinite loop

  const handleComment = (postId: string) => {
    setSelectedPost(postId);
    setShowComments(true);
  };

  const handleReport = (postId: string) => {
    console.log("Reported post:", postId);
    // Handle report logic
  };

  const handleCreatePost = (postData: {
    caption: string;
    image: string | null;
    tags: string[];
  }) => {
    const newPost = {
      id: Date.now().toString(),
      username: "You",
      avatar: "/images/user/user-01.jpg",
      image: postData.image || "/images/user/user-01.jpg",
      caption: postData.caption,
      tags: postData.tags,
      likes: 0,
      comments: 0,
      reposts: 0,
      isLiked: false,
      isSaved: false,
      isReposted: false,
      classification: "general" as RAGClassification,
    };
    setPosts([newPost, ...posts]);
  };

  const handleRepost = (postId: string) => {
    console.log("Reposted post:", postId);
    // Handle repost logic
  };

  return (
    <div style={backgroundStyle} className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 style={getSectionTitle(theme)} className="mb-4">
            Style Community
          </h1>
          <p style={getMutedText(theme)} className="text-base">
            Share your transformations and get inspired by the community
          </p>
        </div>

        {/* Action Bar with Search */}
        <div className="mb-6">
          <div className="flex items-center gap-3">
            {/* Post Icon Button - Left */}
            <button
              onClick={() => setShowCreatePost(true)}
              className="flex items-center justify-center w-12 h-12 rounded-2xl border transition-all hover:scale-105 active:scale-95"
              style={{
                background: theme === "dark" ? colors.panel : colors.card,
                borderColor: theme === "dark" ? "rgba(255,255,255,0.06)" : "rgba(200,180,150,0.18)",
                color: theme === "dark" ? "#D4AF37" : "#D4AF37",
              }}
              title="Create Post"
            >
              <ImageIcon size={24} />
            </button>

            {/* Search Bar - Middle */}
            <div className="flex-1 relative">
              <Search
                size={20}
                className="absolute left-4 top-1/2 transform -translate-y-1/2"
                style={{ color: colors.textMuted }}
              />
              <input
                type="text"
                placeholder="Search posts, tags, or users..."
                className="w-full pl-12 pr-4 py-3 rounded-2xl border focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:ring-opacity-50"
                style={{
                  background: colors.card,
                  borderColor: colors.border,
                  color: colors.text,
                }}
              />
            </div>

            {/* Ask Icon Button - Right */}
            <button
              className="flex items-center justify-center w-12 h-12 rounded-2xl border transition-all hover:scale-105"
              style={{
                background: theme === "dark" ? colors.panel : colors.card,
                borderColor: theme === "dark" ? "rgba(255,255,255,0.06)" : "rgba(200,180,150,0.18)",
                color: theme === "dark" ? "#D4AF37" : "#D4AF37",
              }}
              title="Ask Question"
            >
              <HelpCircle size={24} />
            </button>
          </div>
        </div>

        {/* Trending Tags */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp size={20} style={{ color: theme === "dark" ? "#D4AF37" : "#D4AF37" }} />
            <h2 style={getCardTitle(theme)} className="font-semibold">
              Trending Tags
            </h2>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 hide-scrollbar">
            {trendingTags.map((tag) => (
              <button
                key={tag}
                style={getPillStyle(theme, false)}
                className="whitespace-nowrap"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* Posts Feed */}
        <div className="space-y-6">
          {posts.map((post) => (
            <PostCard
              key={post.id}
              {...post}
              onComment={handleComment}
              onRepost={handleRepost}
              onReport={handleReport}
            />
          ))}
        </div>

        {/* Load More Trigger */}
        <div ref={loadMoreRef} className="h-20 flex items-center justify-center">
          {loading && (
            <div className="animate-spin rounded-full h-8 w-8 border-2 border-t-transparent"
              style={{ borderColor: theme === "dark" ? "#D4AF37" : "#D4AF37" }}
            />
          )}
        </div>
      </div>

      {/* Comments Modal */}
      <CommentsModal
        isOpen={showComments}
        onClose={() => {
          setShowComments(false);
          setSelectedPost(null);
        }}
        postId={selectedPost || ""}
        comments={sampleComments}
      />

      {/* Create Post Modal */}
      <CreatePostModal
        isOpen={showCreatePost}
        onClose={() => setShowCreatePost(false)}
        onSubmit={handleCreatePost}
      />
    </div>
  );
}

