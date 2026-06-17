"use client";
import React, { useState } from "react";
import { useTheme } from "@/context/ThemeContext";
import { getGlamourColors, GLAMOUR_COLORS } from "@/utils/glamourTheme";

interface SwitchProps {
  label: string;
  defaultChecked?: boolean;
  disabled?: boolean;
  onChange?: (checked: boolean) => void;
  color?: "gold" | "gray"; // Changed from "blue" to "gold"
}

const Switch: React.FC<SwitchProps> = ({
  label,
  defaultChecked = false,
  disabled = false,
  onChange,
  color = "gold", // Default to gold color
}) => {
  const { theme } = useTheme();
  const colors = getGlamourColors(theme);
  const [isChecked, setIsChecked] = useState(defaultChecked);

  const handleToggle = () => {
    if (disabled) return;
    const newCheckedState = !isChecked;
    setIsChecked(newCheckedState);
    if (onChange) {
      onChange(newCheckedState);
    }
  };

  const getSwitchStyle = () => {
    if (disabled) {
      return {
        background: theme === "dark" ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.05)",
      };
    }
    if (color === "gold") {
      return {
          background: isChecked
          ? GLAMOUR_COLORS.gold
          : theme === "dark" ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)",
      };
    }
    return {
          background: isChecked
        ? theme === "dark" ? colors.panel : "rgba(0,0,0,0.2)"
        : theme === "dark" ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)",
    };
        };

  return (
    <label
      className="flex cursor-pointer select-none items-center gap-3 text-sm font-medium"
      style={{
        color: disabled ? colors.textMuted : colors.text,
        cursor: disabled ? "not-allowed" : "pointer",
      }}
      onClick={handleToggle}
    >
      <div className="relative">
        <div
          className="block transition duration-150 ease-linear h-6 w-11 rounded-full"
          style={{
            ...getSwitchStyle(),
            pointerEvents: disabled ? "none" : "auto",
          }}
        ></div>
        <div
          className="absolute left-0.5 top-0.5 h-5 w-5 rounded-full shadow-theme-sm duration-150 ease-linear transform bg-white"
          style={{
            transform: isChecked ? "translateX(100%)" : "translateX(0)",
          }}
        ></div>
      </div>
      {label}
    </label>
  );
};

export default Switch;
