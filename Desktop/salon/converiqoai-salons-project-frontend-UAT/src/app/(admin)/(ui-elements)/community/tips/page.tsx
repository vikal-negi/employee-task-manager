"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Plus, Search } from "lucide-react";
import Image from "next/image";
import { useTheme } from "@/context/ThemeContext";
import { getBackgroundStyle, getSectionTitle, getMutedText, getGlassCard, getCardTitle, getGlamourColors } from "@/utils/glamourTheme";
import TipCard from "@/components/community/TipCard";
import { Modal } from "@/components/ui/modal";

// Import dummy data from centralized location
import { sampleTips, tipCategories } from '@/dummy-data/community/tips-data';

export default function GroomingTipsPage() {
  const { theme } = useTheme();
  const colors = getGlamourColors(theme);
  const [selectedTip, setSelectedTip] = useState<string | null>(null);
  const [showRequestModal, setShowRequestModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [tipRequest, setTipRequest] = useState({
    category: "General Grooming",
    description: "",
    specificNeed: "",
  });
  const backgroundStyle = getBackgroundStyle(theme);
  const glassCardStyle = getGlassCard(theme, "soft");

  // Filter tips based on search query
  const filteredTips = sampleTips.filter((tip) => {
    if (!searchQuery.trim()) return true;
    const query = searchQuery.toLowerCase();
    return (
      tip.title.toLowerCase().includes(query) ||
      tip.description.toLowerCase().includes(query) ||
      tip.fullContent.toLowerCase().includes(query)
    );
  });

  const handleSubmitRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (tipRequest.description.trim() && tipRequest.specificNeed.trim()) {
      // Here you would typically send this to backend
      console.log("Tip Submitted:", tipRequest);
      alert("Thank you for sharing your tip! It will be reviewed and published soon.");
      setTipRequest({ category: "General Grooming", description: "", specificNeed: "" });
      setShowRequestModal(false);
    }
  };

  const currentTip = sampleTips.find((tip) => tip.id === selectedTip);

  if (selectedTip && currentTip) {
    return (
      <div style={backgroundStyle} className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Back Button */}
          <button
            onClick={() => setSelectedTip(null)}
            className="flex items-center gap-2 mb-6"
            style={{ color: theme === "dark" ? "#D4AF37" : "#D4AF37" }}
          >
            <ArrowLeft size={20} />
            <span style={getMutedText(theme)}>Back to Tips</span>
          </button>

          {/* Tip Detail */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            style={glassCardStyle}
          >
            <div className="p-8">
              {currentTip.image && (
                <div className="relative w-full h-64 rounded-2xl overflow-hidden mb-6">
                  <Image
                    src={currentTip.image}
                    alt={currentTip.title}
                    fill
                    className="object-cover"
                  />
                </div>
              )}
              <h1 style={getSectionTitle(theme)} className="mb-4">
                {currentTip.title}
              </h1>
              <div className="prose prose-sm max-w-none" style={{ color: colors.textMuted }}>
                <p className="text-base leading-relaxed whitespace-pre-line">
                  {currentTip.fullContent}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div style={backgroundStyle} className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 style={getSectionTitle(theme)} className="mb-2">
                Grooming Tips
              </h1>
              <p style={getMutedText(theme)} className="text-base">
                Expert advice and knowledge to help you look and feel your best
              </p>
            </div>
            <button
              onClick={() => setShowRequestModal(true)}
              className="flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all hover:scale-105"
              style={{
                background: theme === "dark" ? "rgba(212,175,55,0.2)" : "rgba(212,175,55,0.2)",
                color: "#D4AF37",
                border: `1px solid ${theme === "dark" ? "rgba(212,175,55,0.4)" : "rgba(212,175,55,0.4)"}`,
              }}
            >
              <Plus size={20} />
              <span>Give Tips</span>
            </button>
          </div>
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative">
            <Search
              size={20}
              className="absolute left-4 top-1/2 transform -translate-y-1/2"
              style={{ color: colors.textMuted }}
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search tips by keywords (e.g., beard, hair, skincare, shaving...)"
              className="w-full pl-12 pr-4 py-3 rounded-2xl border focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:ring-opacity-50"
              style={{
                background: theme === "dark" ? colors.panel : colors.card,
                borderColor: theme === "dark" ? "rgba(255,255,255,0.06)" : "rgba(200,180,150,0.18)",
                color: colors.text,
              }}
            />
          </div>
        </div>

        {/* Tips Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredTips.length > 0 ? (
              filteredTips.map((tip, index) => (
                <motion.div
                  key={tip.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <TipCard {...tip} onClick={setSelectedTip} />
                </motion.div>
              ))
            ) : (
              <div className="col-span-full text-center py-12">
                <p style={getMutedText(theme)} className="text-lg">
                  No tips found matching &quot;{searchQuery}&quot;
                </p>
                <p style={getMutedText(theme)} className="text-sm mt-2">
                  Try different keywords or clear the search
                </p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Give Tips Modal */}
      <Modal isOpen={showRequestModal} onClose={() => setShowRequestModal(false)}>
        <div className="p-6" style={glassCardStyle}>
          <h2 style={getCardTitle(theme)} className="text-xl font-semibold mb-4">
            Share Your Grooming Tips
          </h2>
          <p style={getMutedText(theme)} className="mb-6 text-sm">
            Help others by sharing your grooming knowledge and tips.
          </p>
          <form onSubmit={handleSubmitRequest} className="space-y-4">
            <div>
              <label style={getMutedText(theme)} className="block text-sm font-medium mb-2">
                Category
              </label>
              <select
                value={tipRequest.category}
                onChange={(e) => setTipRequest({ ...tipRequest, category: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-opacity-50"
                style={{
                  background: theme === "dark" ? colors.panel : colors.card,
                  borderColor: theme === "dark" ? "rgba(255,255,255,0.06)" : "rgba(200,180,150,0.18)",
                  color: colors.text,
                }}
                required
              >
                {tipCategories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label style={getMutedText(theme)} className="block text-sm font-medium mb-2">
                Tip Title
              </label>
              <input
                type="text"
                value={tipRequest.specificNeed}
                onChange={(e) => setTipRequest({ ...tipRequest, specificNeed: e.target.value })}
                placeholder="e.g., How to prevent razor burn, Best beard oil routine..."
                className="w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-opacity-50"
                style={{
                  background: theme === "dark" ? colors.panel : colors.card,
                  borderColor: theme === "dark" ? "rgba(255,255,255,0.06)" : "rgba(200,180,150,0.18)",
                  color: colors.text,
                }}
                required
              />
            </div>

            <div>
              <label style={getMutedText(theme)} className="block text-sm font-medium mb-2">
                Detailed Tip Description
              </label>
              <textarea
                value={tipRequest.description}
                onChange={(e) => setTipRequest({ ...tipRequest, description: e.target.value })}
                placeholder="Share your tip, technique, or advice in detail. Include steps, products, or methods that work for you..."
                rows={6}
                className="w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-opacity-50 resize-none"
                style={{
                  background: theme === "dark" ? colors.panel : colors.card,
                  borderColor: theme === "dark" ? "rgba(255,255,255,0.06)" : "rgba(200,180,150,0.18)",
                  color: colors.text,
                }}
                required
              />
            </div>

            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowRequestModal(false)}
                className="flex-1 px-4 py-3 rounded-xl border transition-colors"
                style={{
                  borderColor: theme === "dark" ? "rgba(255,255,255,0.06)" : "rgba(200,180,150,0.18)",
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
                Submit Tip
              </button>
            </div>
          </form>
        </div>
      </Modal>
    </div>
  );
}

