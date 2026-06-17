"use client";
import React, { ReactNode } from "react";
import { useTheme } from "@/context/ThemeContext";
import { getGoldButton, hoverButton } from "@/utils/glamourTheme";

interface ButtonProps {
  children: ReactNode; // Button text or content
  size?: "sm" | "md"; // Button size
  variant?: "primary" | "outline" | "danger"; // Button variant
  startIcon?: ReactNode; // Icon before the text
  endIcon?: ReactNode; // Icon after the text
  onClick?: () => void; // Click handler
  disabled?: boolean; // Disabled state
  className?: string; // Additional classes
  type?: "button" | "submit" | "reset"; // Button type
}

const Button: React.FC<ButtonProps> = ({
  children,
  size = "md",
  variant = "primary",
  startIcon,
  endIcon,
  onClick,
  className = "",
  disabled = false,
  type = "button", // Default to "button" to prevent form submission
}) => {
  const { theme } = useTheme();
  
  // Size Classes
  const sizeClasses = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-5 py-3.5 text-sm",
  };

  // Get base button style from theme
  const getButtonStyle = () => {
    if (variant === "danger") {
      return {
        background: theme === "dark" ? "rgba(239,68,68,0.2)" : "rgba(239,68,68,0.1)",
        borderWidth: "1px",
        borderStyle: "solid",
        borderColor: "rgba(239,68,68,0.4)",
        color: theme === "dark" ? "#f87171" : "#dc2626",
        borderRadius: 12,
        transition: "all 0.3s ease",
      } as React.CSSProperties;
    }
    return getGoldButton(theme, variant === "outline" ? "ghost" : "primary");
  };

  const baseStyle = getButtonStyle();

  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center font-medium gap-2 transition ${className} ${
        sizeClasses[size]
      } ${
        disabled ? "cursor-not-allowed opacity-50" : ""
      }`}
      style={baseStyle}
      onClick={onClick}
      disabled={disabled}
      onMouseEnter={(e) => {
        if (!disabled) {
          Object.assign(e.currentTarget.style, hoverButton(theme));
        }
      }}
      onMouseLeave={(e) => {
        if (!disabled) {
          Object.assign(e.currentTarget.style, baseStyle);
        }
      }}
    >
      {startIcon && <span className="flex items-center text-current">{startIcon}</span>}
      {children}
      {endIcon && <span className="flex items-center text-current">{endIcon}</span>}
    </button>
  );
};

export default Button;