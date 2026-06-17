"use client";

import React from "react";
import { motion } from "framer-motion";
import { MessageSquare, Clock } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";
import { getGlassCard, getMutedText, getCardTitle, getGlamourColors, GLAMOUR_COLORS } from "@/utils/glamourTheme";
import RAGBadge, { RAGClassification } from "./RAGBadge";

interface ThreadCardProps {
  id: string;
  title: string;
  category: string;
  replies: number;
  lastActivity: string;
  classification: RAGClassification;
  onClick?: (id: string) => void;
}

const ThreadCard: React.FC<ThreadCardProps> = ({
  id,
  title,
  category,
  replies,
  lastActivity,
  classification,
  onClick,
}) => {
  const { theme } = useTheme();
  const colors = getGlamourColors(theme);
  const glassCardStyle = getGlassCard(theme, "soft");

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      onClick={() => onClick?.(id)}
      className="cursor-pointer mb-4"
      style={glassCardStyle}
    >
      <div className="p-5">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <h3 style={getCardTitle(theme)} className="font-semibold text-lg mb-2 hover:opacity-80 transition-opacity">
              {title}
            </h3>
            <div className="flex items-center gap-3 mb-3">
              <span
                className="px-3 py-1 rounded-full text-xs font-medium"
                style={{
                  background: theme === "dark" ? "rgba(212,175,55,0.15)" : "rgba(212,175,55,0.2)",
                  color: GLAMOUR_COLORS.gold,
                }}
              >
                {category}
              </span>
              <RAGBadge classification={classification} />
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <MessageSquare size={16} style={{ color: colors.textMuted }} />
            <span style={getMutedText(theme)} className="text-sm">
              {replies} {replies === 1 ? "reply" : "replies"}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock size={16} style={{ color: colors.textMuted }} />
            <span style={getMutedText(theme)} className="text-sm">
              {lastActivity}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ThreadCard;

