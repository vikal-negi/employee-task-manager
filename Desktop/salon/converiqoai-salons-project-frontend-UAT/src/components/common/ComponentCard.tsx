"use client";
import React from "react";
import { useTheme } from "@/context/ThemeContext";
import { getGlamourColors, getGlassCard, getCardTitle, getMutedText } from "@/utils/glamourTheme";

interface ComponentCardProps {
  title: string;
  children: React.ReactNode;
  className?: string; // Additional custom classes for styling
  desc?: string; // Description text
}

const ComponentCard: React.FC<ComponentCardProps> = ({
  title,
  children,
  className = "",
  desc = "",
}) => {
  const { theme } = useTheme();
  const colors = getGlamourColors(theme);
  const cardStyle = getGlassCard(theme, "soft");
  
  return (
    <div
      className={`rounded-2xl ${className}`}
      style={cardStyle}
    >
      {/* Card Header */}
      <div className="px-6 py-5">
        <h3 
          className="text-base font-medium"
          style={getCardTitle(theme)}
        >
          {title}
        </h3>
        {desc && (
          <p 
            className="mt-1 text-sm"
            style={getMutedText(theme)}
          >
            {desc}
          </p>
        )}
      </div>

      {/* Card Body */}
      <div 
        className="p-4 border-t sm:p-6"
        style={{ 
          borderTopWidth: "1px",
          borderTopStyle: "solid",
          borderTopColor: colors.border 
        }}
      >
        <div className="space-y-6">{children}</div>
      </div>
    </div>
  );
};

export default ComponentCard;
