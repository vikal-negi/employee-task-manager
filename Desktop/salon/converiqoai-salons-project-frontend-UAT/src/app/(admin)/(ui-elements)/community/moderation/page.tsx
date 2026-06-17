"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Trash2, AlertTriangle, Eye, CheckCircle } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";
import { getBackgroundStyle, getSectionTitle, getMutedText, getPillStyle, getGlassCard, getCardTitle, getGlamourColors } from "@/utils/glamourTheme";
import { Modal } from "@/components/ui/modal";

// Import dummy data from centralized location
import { sampleReportedPosts, type FilterType, type ReportedPost } from '@/dummy-data/community/moderation-data';

type TabType = "reported" | "users" | "flags";

export default function ModerationPanelPage() {
  const { theme } = useTheme();
  const colors = getGlamourColors(theme);
  const [activeTab, setActiveTab] = useState<TabType>("reported");
  const [filter, setFilter] = useState<FilterType>("all");
  const [posts, setPosts] = useState(sampleReportedPosts);
  const [selectedPost, setSelectedPost] = useState<ReportedPost | null>(null);
  const [showActionModal, setShowActionModal] = useState(false);
  const [actionType, setActionType] = useState<"delete" | "warn" | "approve" | "view" | null>(null);

  const backgroundStyle = getBackgroundStyle(theme);
  const glassCardStyle = getGlassCard(theme, "soft");

  const filteredPosts = filter === "all" 
    ? posts 
    : posts.filter((post) => post.classification === filter);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return theme === "dark" ? "text-yellow-400" : "text-yellow-600";
      case "approved":
        return theme === "dark" ? "text-green-400" : "text-green-600";
      case "deleted":
        return theme === "dark" ? "text-red-400" : "text-red-600";
      case "warned":
        return theme === "dark" ? "text-orange-400" : "text-orange-600";
      default:
        return theme === "dark" ? "text-gray-400" : "text-gray-600";
    }
  };

  const handleAction = (post: ReportedPost, action: "delete" | "warn" | "approve" | "view") => {
    setSelectedPost(post);
    setActionType(action);
    if (action === "view") {
      // Handle view action
      console.log("View post:", post.postId);
    } else {
      setShowActionModal(true);
    }
  };

  const confirmAction = () => {
    if (!selectedPost || !actionType) return;

    const updatedPosts = posts.map((post) => {
      if (post.id === selectedPost.id) {
        let newStatus: ReportedPost["status"] = post.status;
        if (actionType === "delete") newStatus = "deleted";
        if (actionType === "warn") newStatus = "warned";
        if (actionType === "approve") newStatus = "approved";
        return { ...post, status: newStatus };
      }
      return post;
    });

    setPosts(updatedPosts);
    setShowActionModal(false);
    setSelectedPost(null);
    setActionType(null);
  };

  const getFilterLabel = (filterType: FilterType) => {
    switch (filterType) {
      case "general":
        return "🟩 General";
      case "amber":
        return "🟧 Amber (Incorrect)";
      case "red":
        return "🟥 Red (Harmful)";
      case "inspiration":
        return "⚡ Inspiration";
      default:
        return "All";
    }
  };

  return (
    <div style={backgroundStyle} className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 style={getSectionTitle(theme)} className="mb-4">
            Moderation Panel
          </h1>
          <p style={getMutedText(theme)} className="text-base">
            Manage reported content and maintain community standards
          </p>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {(["reported", "users", "flags"] as TabType[]).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={getPillStyle(theme, activeTab === tab)}
              className="capitalize whitespace-nowrap"
            >
              {tab === "reported" ? "Reported Posts" : tab === "users" ? "Users" : "Content Flags"}
            </button>
          ))}
        </div>

        {/* Filters */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {(["all", "general", "amber", "red", "inspiration"] as FilterType[]).map((filterType) => (
            <button
              key={filterType}
              onClick={() => setFilter(filterType)}
              style={getPillStyle(theme, filter === filterType)}
              className="whitespace-nowrap"
            >
              {getFilterLabel(filterType)}
            </button>
          ))}
        </div>

        {/* Table */}
        <div style={glassCardStyle} className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr style={{ borderBottom: theme === "dark" ? "1px solid rgba(255,255,255,0.06)" : "1px solid rgba(200,180,150,0.18)" }}>
                <th className="text-left p-4" style={getCardTitle(theme)}>Post by</th>
                <th className="text-left p-4" style={getCardTitle(theme)}>Flag</th>
                <th className="text-left p-4" style={getCardTitle(theme)}>Reason</th>
                <th className="text-left p-4" style={getCardTitle(theme)}>Status</th>
                <th className="text-left p-4" style={getCardTitle(theme)}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredPosts.map((post, index) => (
                <motion.tr
                  key={post.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  style={{ 
                    borderBottom: theme === "dark" ? "1px solid rgba(255,255,255,0.06)" : "1px solid rgba(200,180,150,0.18)" 
                  }}
                  className="hover:bg-opacity-5 transition-colors"
                >
                  <td className="p-4">
                    <span style={getCardTitle(theme)} className="font-medium">
                      {post.username}
                    </span>
                  </td>
                  <td className="p-4">
                    <span style={getMutedText(theme)} className="text-sm">
                      {post.flag}
                    </span>
                  </td>
                  <td className="p-4">
                    <span style={getMutedText(theme)} className="text-sm">
                      {post.reason}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className={`text-sm font-medium capitalize ${getStatusColor(post.status)}`}>
                      {post.status}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleAction(post, "view")}
                        className="p-2 rounded-lg hover:bg-opacity-10 transition-colors"
                        style={{ color: theme === "dark" ? "#D4AF37" : "#D4AF37" }}
                        title="View Post"
                      >
                        <Eye size={18} />
                      </button>
                      {post.status === "pending" && (
                        <>
                          <button
                            onClick={() => handleAction(post, "approve")}
                            className="p-2 rounded-lg hover:bg-opacity-10 transition-colors"
                            style={{ color: theme === "dark" ? "#10B981" : "#059669" }}
                            title="Mark Safe"
                          >
                            <CheckCircle size={18} />
                          </button>
                          <button
                            onClick={() => handleAction(post, "warn")}
                            className="p-2 rounded-lg hover:bg-opacity-10 transition-colors"
                            style={{ color: theme === "dark" ? "#F59E0B" : "#D97706" }}
                            title="Warn User"
                          >
                            <AlertTriangle size={18} />
                          </button>
                          <button
                            onClick={() => handleAction(post, "delete")}
                            className="p-2 rounded-lg hover:bg-opacity-10 transition-colors"
                            style={{ color: theme === "dark" ? "#EF4444" : "#DC2626" }}
                            title="Delete Post"
                          >
                            <Trash2 size={18} />
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Action Confirmation Modal */}
        <Modal isOpen={showActionModal} onClose={() => setShowActionModal(false)}>
          <div className="p-6">
            <h2 style={getCardTitle(theme)} className="text-xl font-semibold mb-4">
              Confirm Action
            </h2>
            <p style={getMutedText(theme)} className="mb-6">
              Are you sure you want to {actionType} this post by {selectedPost?.username}?
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowActionModal(false)}
                className="flex-1 px-4 py-2 rounded-xl border transition-colors"
                style={{
                  borderColor: theme === "dark" ? "rgba(255,255,255,0.06)" : "rgba(200,180,150,0.18)",
                  color: colors.text,
                }}
              >
                Cancel
              </button>
              <button
                onClick={confirmAction}
                className="flex-1 px-4 py-2 rounded-xl font-medium transition-colors"
                style={{
                  background: actionType === "delete" 
                    ? (theme === "dark" ? "rgba(239,68,68,0.2)" : "rgba(220,38,38,0.2)")
                    : (theme === "dark" ? "rgba(212,175,55,0.2)" : "rgba(212,175,55,0.2)"),
                  color: actionType === "delete" 
                    ? (theme === "dark" ? "#EF4444" : "#DC2626")
                    : "#D4AF37",
                  border: `1px solid ${actionType === "delete" 
                    ? (theme === "dark" ? "rgba(239,68,68,0.4)" : "rgba(220,38,38,0.4)")
                    : (theme === "dark" ? "rgba(212,175,55,0.4)" : "rgba(212,175,55,0.4)")}`,
                }}
              >
                Confirm
              </button>
            </div>
          </div>
        </Modal>
      </div>
    </div>
  );
}

