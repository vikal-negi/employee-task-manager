"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { useTheme } from "@/context/ThemeContext";
import { getGlassCard, getMutedText, getCardTitle } from "@/utils/glamourTheme";

interface TipCardProps {
  id: string;
  title: string;
  description: string;
  image?: string;
  icon?: React.ReactNode;
  onClick?: (id: string) => void;
}

const TipCard: React.FC<TipCardProps> = ({
  id,
  title,
  description,
  image,
  icon,
  onClick,
}) => {
  const { theme } = useTheme();
  const glassCardStyle = getGlassCard(theme, "soft");

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      onClick={() => onClick?.(id)}
      className="cursor-pointer h-full"
      style={glassCardStyle}
    >
      <div className="p-6">
        {image && (
          <div className="relative w-full h-48 rounded-xl overflow-hidden mb-4">
            <Image
              src={image}
              alt={title}
              fill
              className="object-cover"
            />
          </div>
        )}
        {icon && !image && (
          <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4"
            style={{
              background: theme === "dark" ? "rgba(212,175,55,0.15)" : "rgba(212,175,55,0.2)",
            }}
          >
            {icon}
          </div>
        )}
        <h3 style={getCardTitle(theme)} className="font-semibold text-lg mb-2">
          {title}
        </h3>
        <p style={getMutedText(theme)} className="text-sm mb-4 line-clamp-3">
          {description}
        </p>
        <div className="flex items-center gap-2 text-sm font-medium"
          style={{ color: theme === "dark" ? "#D4AF37" : "#D4AF37" }}
        >
          <span>Read More</span>
          <ArrowRight size={16} />
        </div>
      </div>
    </motion.div>
  );
};

export default TipCard;




