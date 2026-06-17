"use client";

import React from "react";
import { useTheme } from "@/context/ThemeContext";

export type ProcurementRAGClassification = 
  | "normal"           // 🟩 Green - Vendor SOP (normal)
  | "mismatch"         // 🟧 Amber - Stock/PO mismatch
  | "contamination"    // 🟥 Red - Product contamination / allergic reactions
  | "vendor-updates";  // ⚡ Special - Vendor Updates

interface ProcurementRAGBadgeProps {
  classification: ProcurementRAGClassification;
  className?: string;
}

const ProcurementRAGBadge: React.FC<ProcurementRAGBadgeProps> = ({ 
  classification, 
  className = "" 
}) => {
  const { theme } = useTheme();

  const getBadgeConfig = () => {
    switch (classification) {
      case "normal":
        return {
          label: "🟩 Vendor SOP",
          bgColor: theme === "dark" 
            ? "bg-green-500/20 border-green-500/40" 
            : "bg-green-50 border-green-200",
          textColor: theme === "dark" ? "text-green-400" : "text-green-700",
        };
      case "mismatch":
        return {
          label: "🟧 Stock/PO Mismatch",
          bgColor: theme === "dark" 
            ? "bg-orange-500/20 border-orange-500/40" 
            : "bg-orange-50 border-orange-200",
          textColor: theme === "dark" ? "text-orange-400" : "text-orange-700",
        };
      case "contamination":
        return {
          label: "🟥 Contamination Risk",
          bgColor: theme === "dark" 
            ? "bg-red-500/20 border-red-500/40" 
            : "bg-red-50 border-red-200",
          textColor: theme === "dark" ? "text-red-400" : "text-red-700",
        };
      case "vendor-updates":
        return {
          label: "⚡ Vendor Updates",
          bgColor: theme === "dark" 
            ? "bg-yellow-500/20 border-yellow-500/40" 
            : "bg-yellow-50 border-yellow-200",
          textColor: theme === "dark" ? "text-yellow-400" : "text-yellow-700",
        };
      default:
        return {
          label: "🟩 Vendor SOP",
          bgColor: theme === "dark" 
            ? "bg-green-500/20 border-green-500/40" 
            : "bg-green-50 border-green-200",
          textColor: theme === "dark" ? "text-green-400" : "text-green-700",
        };
    }
  };

  const config = getBadgeConfig();

  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${config.bgColor} ${config.textColor} ${className}`}
    >
      {config.label}
    </span>
  );
};

export default ProcurementRAGBadge;









