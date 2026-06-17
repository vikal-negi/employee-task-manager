"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { MessageSquare, Clock, ArrowLeft, Send, Plus } from "lucide-react";
import Image from "next/image";
import { useTheme } from "@/context/ThemeContext";
import { getBackgroundStyle, getSectionTitle, getMutedText, getPillStyle, getGlassCard, getCardTitle, getGlamourColors } from "@/utils/glamourTheme";
import ThreadCard from "@/components/community/ThreadCard";
import { RAGClassification } from "@/components/community/RAGBadge";
import { Modal } from "@/components/ui/modal";

// Import dummy data from centralized location
import { sampleThreads, sampleReplies, categories } from '@/dummy-data/community/forum-data';

type SortOption = "latest" | "popular" | "unanswered";

export default function ForumPage() {
  const { theme } = useTheme();
  const colors = getGlamourColors(theme);
  const [view, setView] = useState<"list" | "detail">("list");
  const [selectedThread, setSelectedThread] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<SortOption>("latest");
  const [newReply, setNewReply] = useState("");
  const [replies, setReplies] = useState(sampleReplies);
  const [threads, setThreads] = useState(sampleThreads);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newThread, setNewThread] = useState({
    title: "",
    category: "General",
    description: "",
  });

  const backgroundStyle = getBackgroundStyle(theme);
  const glassCardStyle = getGlassCard(theme, "soft");

  const sortedThreads = [...threads].sort((a, b) => {
    if (sortBy === "popular") return b.replies - a.replies;
    if (sortBy === "unanswered") return a.replies - b.replies;
    return 0; // latest (default order)
  });

  const handleCreateThread = (e: React.FormEvent) => {
    e.preventDefault();
    if (newThread.title.trim() && newThread.description.trim()) {
      const thread = {
        id: Date.now().toString(),
        title: newThread.title,
        category: newThread.category,
        replies: 0,
        lastActivity: "Just now",
        classification: "general" as RAGClassification,
      };
      setThreads([thread, ...threads]);
      setNewThread({ title: "", category: "General", description: "" });
      setShowCreateModal(false);
    }
  };

  const currentThread = threads.find((t) => t.id === selectedThread);

  const handleThreadClick = (id: string) => {
    setSelectedThread(id);
    setView("detail");
  };

  const handleBack = () => {
    setView("list");
    setSelectedThread(null);
  };

  const handleSubmitReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (newReply.trim()) {
      const reply = {
        id: Date.now().toString(),
        username: "You",
        avatar: "/images/user/user-01.jpg",
        text: newReply,
        likes: 0,
        timestamp: "Just now",
        isLiked: false,
      };
      setReplies([...replies, reply]);
      setNewReply("");
    }
  };

  if (view === "detail" && currentThread) {
    return (
      <div style={backgroundStyle} className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Back Button */}
          <button
            onClick={handleBack}
            className="flex items-center gap-2 mb-6"
            style={{ color: theme === "dark" ? "#D4AF37" : "#D4AF37" }}
          >
            <ArrowLeft size={20} />
            <span style={getMutedText(theme)}>Back to Discussions</span>
          </button>

          {/* Thread Detail */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            style={glassCardStyle}
            className="mb-6"
          >
            <div className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <span
                  className="px-3 py-1 rounded-full text-xs font-medium"
                  style={{
                    background: theme === "dark" ? "rgba(212,175,55,0.15)" : "rgba(212,175,55,0.2)",
                    color: theme === "dark" ? "#D4AF37" : "#D4AF37",
                  }}
                >
                  {currentThread.category}
                </span>
              </div>
              <h1 style={getSectionTitle(theme)} className="mb-4">
                {currentThread.title}
              </h1>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1.5">
                  <MessageSquare size={16} style={{ color: colors.textMuted }} />
                  <span style={getMutedText(theme)} className="text-sm">
                    {replies.length} {replies.length === 1 ? "reply" : "replies"}
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock size={16} style={{ color: colors.textMuted }} />
                  <span style={getMutedText(theme)} className="text-sm">
                    {currentThread.lastActivity}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Replies */}
          <div className="space-y-4 mb-6">
            {replies.map((reply) => (
              <motion.div
                key={reply.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                style={glassCardStyle}
              >
                <div className="p-5">
                  <div className="flex gap-4">
                    <div className="relative w-10 h-10 rounded-full overflow-hidden flex-shrink-0">
                      <Image
                        src={reply.avatar}
                        alt={reply.username}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span style={getCardTitle(theme)} className="font-semibold text-sm">
                          {reply.username}
                        </span>
                        <span style={getMutedText(theme)} className="text-xs">
                          {reply.timestamp}
                        </span>
                      </div>
                      <p style={getMutedText(theme)} className="text-sm mb-2">
                        {reply.text}
                      </p>
                      <button className="flex items-center gap-1">
                        <MessageSquare
                          size={14}
                          stroke={colors.textMuted}
                        />
                        <span style={getMutedText(theme)} className="text-xs">
                          {reply.likes} likes
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Reply Composer */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            style={glassCardStyle}
          >
            <div className="p-6">
              <h3 style={getCardTitle(theme)} className="font-semibold mb-4">
                Add a Reply
              </h3>
              <form onSubmit={handleSubmitReply} className="space-y-4">
                <textarea
                  value={newReply}
                  onChange={(e) => setNewReply(e.target.value)}
                  placeholder="Write your reply..."
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-opacity-50 resize-none"
                  style={{
                    background: colors.card,
                    borderColor: theme === "dark" ? "rgba(255,255,255,0.06)" : "rgba(200,180,150,0.18)",
                    color: colors.text,
                  }}
                />
                <button
                  type="submit"
                  className="flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-colors"
                  style={{
                    background: theme === "dark" ? "rgba(212,175,55,0.2)" : "rgba(212,175,55,0.2)",
                    color: "#D4AF37",
                    border: `1px solid ${theme === "dark" ? "rgba(212,175,55,0.4)" : "rgba(212,175,55,0.4)"}`,
                  }}
                >
                  <Send size={18} />
                  <span>Post Reply</span>
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div style={backgroundStyle} className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 style={getSectionTitle(theme)} className="mb-2">
                Trend Discussions
              </h1>
              <p style={getMutedText(theme)} className="text-base">
                Join conversations about grooming trends, tips, and advice
              </p>
            </div>
            <button
              onClick={() => setShowCreateModal(true)}
              className="flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all hover:scale-105"
              style={{
                background: theme === "dark" ? "rgba(212,175,55,0.2)" : "rgba(212,175,55,0.2)",
                color: "#D4AF37",
                border: `1px solid ${theme === "dark" ? "rgba(212,175,55,0.4)" : "rgba(212,175,55,0.4)"}`,
              }}
            >
              <Plus size={20} />
              <span>Start Discussion</span>
            </button>
          </div>
        </div>

        {/* Sort Options */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {(["latest", "popular", "unanswered"] as SortOption[]).map((option) => (
            <button
              key={option}
              onClick={() => setSortBy(option)}
              style={getPillStyle(theme, sortBy === option)}
              className="capitalize whitespace-nowrap"
            >
              {option}
            </button>
          ))}
        </div>

        {/* Threads List */}
        <div className="space-y-4">
          {sortedThreads.map((thread) => (
            <ThreadCard
              key={thread.id}
              {...thread}
              onClick={handleThreadClick}
            />
          ))}
        </div>
      </div>

      {/* Create Thread Modal */}
      <Modal isOpen={showCreateModal} onClose={() => setShowCreateModal(false)}>
        <div className="p-6" style={glassCardStyle}>
          <h2 style={getCardTitle(theme)} className="text-xl font-semibold mb-4">
            Start a New Discussion
          </h2>
          <form onSubmit={handleCreateThread} className="space-y-4">
            <div>
              <label style={getMutedText(theme)} className="block text-sm font-medium mb-2">
                Title
              </label>
              <input
                type="text"
                value={newThread.title}
                onChange={(e) => setNewThread({ ...newThread, title: e.target.value })}
                placeholder="What's your question or topic?"
                className="w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-opacity-50"
                style={{
                  background: colors.card,
                  borderColor: colors.border,
                  color: colors.text,
                }}
                required
              />
            </div>

            <div>
              <label style={getMutedText(theme)} className="block text-sm font-medium mb-2">
                Category
              </label>
              <select
                value={newThread.category}
                onChange={(e) => setNewThread({ ...newThread, category: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-opacity-50"
                style={{
                  background: colors.card,
                  borderColor: colors.border,
                  color: colors.text,
                }}
                required
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label style={getMutedText(theme)} className="block text-sm font-medium mb-2">
                Description
              </label>
              <textarea
                value={newThread.description}
                onChange={(e) => setNewThread({ ...newThread, description: e.target.value })}
                placeholder="Share your thoughts, ask questions, or start a conversation..."
                rows={6}
                className="w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-opacity-50 resize-none"
                style={{
                  background: colors.card,
                  borderColor: colors.border,
                  color: colors.text,
                }}
                required
              />
            </div>

            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowCreateModal(false)}
                className="flex-1 px-4 py-3 rounded-xl border transition-colors"
                style={{
                  borderColor: colors.border,
                  color: colors.text,
                }}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 px-4 py-3 rounded-xl font-medium transition-colors"
                style={{
                  background: theme === "dark" ? "rgba(212,175,55,0.2)" : "rgba(212,175,55,0.2)",
                  color: "#D4AF37",
                  border: `1px solid ${theme === "dark" ? "rgba(212,175,55,0.4)" : "rgba(212,175,55,0.4)"}`,
                }}
              >
                Create Discussion
              </button>
            </div>
          </form>
        </div>
      </Modal>
    </div>
  );
}

