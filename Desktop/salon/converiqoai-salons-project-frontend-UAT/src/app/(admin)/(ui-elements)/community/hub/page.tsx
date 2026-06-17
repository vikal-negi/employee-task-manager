"use client";

import React from "react";
import { motion } from "framer-motion";
import { Image as ImageIcon, MessageSquare, BookOpen, Shield } from "lucide-react";
import Link from "next/link";
import { useTheme } from "@/context/ThemeContext";
import { getBackgroundStyle, getSectionTitle, getMutedText, getGlassCard, getCardTitle } from "@/utils/glamourTheme";

const communityModules = [
  {
    id: "feed",
    title: "Style Community",
    description: "Browse and share haircut transformations in an Instagram-style feed",
    icon: <ImageIcon size={32} />,
    href: "/community/feed",
    color: "#D4AF37",
  },
  {
    id: "forum",
    title: "Trend Discussions",
    description: "Join Reddit-style discussions about grooming trends and advice",
    icon: <MessageSquare size={32} />,
    href: "/community/forum",
    color: "#D4AF37",
  },
  {
    id: "tips",
    title: "Grooming Tips",
    description: "Access expert knowledge hub with grooming tips and tutorials",
    icon: <BookOpen size={32} />,
    href: "/community/tips",
    color: "#D4AF37",
  },
  {
    id: "moderation",
    title: "Moderation Panel",
    description: "Admin dashboard for managing reported content and users",
    icon: <Shield size={32} />,
    href: "/community/moderation",
    color: "#D4AF37",
    adminOnly: true,
  },
];

export default function CommunityHubPage() {
  const { theme } = useTheme();
  const backgroundStyle = getBackgroundStyle(theme);
  const glassCardStyle = getGlassCard(theme, "soft");

  return (
    <div style={backgroundStyle} className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h1 style={getSectionTitle(theme)} className="mb-4">
            Community & Forums
          </h1>
          <p style={getMutedText(theme)} className="text-base max-w-2xl">
            Connect with the community, share your style transformations, discuss trends, and access expert grooming tips
          </p>
        </div>

        {/* Modules Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          {communityModules.map((module, index) => (
            <motion.div
              key={module.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Link href={module.href}>
                <div
                  style={glassCardStyle}
                  className="p-6 cursor-pointer h-full transition-transform hover:scale-[1.02]"
                >
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center mb-4"
                    style={{
                      background: theme === "dark" 
                        ? "rgba(212,175,55,0.15)" 
                        : "rgba(212,175,55,0.2)",
                      color: module.color,
                    }}
                  >
                    {module.icon}
                  </div>
                  <h2 style={getCardTitle(theme)} className="font-semibold text-xl mb-2">
                    {module.title}
                  </h2>
                  <p style={getMutedText(theme)} className="text-sm mb-4">
                    {module.description}
                  </p>
                  {module.adminOnly && (
                    <span
                      className="inline-block px-3 py-1 rounded-full text-xs font-medium"
                      style={{
                        background: theme === "dark" 
                          ? "rgba(212,175,55,0.15)" 
                          : "rgba(212,175,55,0.2)",
                        color: theme === "dark" ? "#D4AF37" : "#D4AF37",
                      }}
                    >
                      Admin Only
                    </span>
                  )}
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}









