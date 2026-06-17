"use client";
import React from "react";
import { useTheme } from "@/context/ThemeContext";

type StatusType = "new" | "open" | "in process" | "won" | "lost" | "prospect" | "qualified" | "confirmed" | "cancelled" | string;

interface StatusBadgeProps {
    status: StatusType;
    className?: string;
}

const getStatusConfig = (status: string, theme: "light" | "dark") => {
    // Normalize status string
    const s = (status || "unknown")
        .toLowerCase()
        .replace(/[-_]/g, " ")
        .trim();

    const configs: Record<string, { bg: string; text: string; border: string }> = {
        new: {
            bg: theme === "dark" ? "rgba(212,175,55,0.15)" : "rgba(245,230,190,0.3)",
            text: theme === "dark" ? "#F5E6BE" : "#D4AF37",
            border: theme === "dark" ? "#D4AF37" : "#BF9B63",
        },
        open: {
            bg: "rgba(59,130,246,0.15)",
            text: "#3B82F6",
            border: "rgba(59,130,246,0.4)",
        },
        "in process": {
            bg: "rgba(245,158,11,0.15)",
            text: "#F59E0B",
            border: "rgba(245,158,11,0.4)",
        },
        won: {
            bg: "rgba(16,185,129,0.15)",
            text: "#10B981",
            border: "rgba(16,185,129,0.4)",
        },
        confirmed: {
            bg: "rgba(16,185,129,0.15)",
            text: "#10B981",
            border: "rgba(16,185,129,0.4)",
        },
        lost: {
            bg: "rgba(239,68,68,0.15)",
            text: "#EF4444",
            border: "rgba(239,68,68,0.4)",
        },
        cancelled: {
            bg: "rgba(239,68,68,0.15)",
            text: "#EF4444",
            border: "rgba(239,68,68,0.4)",
        },
        prospect: {
            bg: "rgba(139,92,246,0.15)",
            text: "#8B5CF6",
            border: "rgba(139,92,246,0.4)",
        },
        qualified: {
            bg: "rgba(6,182,212,0.15)",
            text: "#06B6D4",
            border: "rgba(6,182,212,0.4)",
        },
        pending: {
            bg: "rgba(245,158,11,0.15)",
            text: "#F59E0B",
            border: "rgba(245,158,11,0.4)",
        },
        contacted: {
            bg: "rgba(59,130,246,0.15)",
            text: "#3B82F6",
            border: "rgba(59,130,246,0.4)",
        },
        rejected: {
            bg: "rgba(239,68,68,0.15)",
            text: "#EF4444",
            border: "rgba(239,68,68,0.4)",
        },
        unknown: {
            bg: "rgba(107,114,128,0.1)",
            text: "#6B7280",
            border: "rgba(107,114,128,0.2)",
        }
    };

    return configs[s] || {
        bg: "rgba(107,114,128,0.15)",
        text: "#6B7280",
        border: "rgba(107,114,128,0.4)",
    };
};

const StatusBadge: React.FC<StatusBadgeProps> = ({ status, className = "" }) => {
    const { theme } = useTheme();
    // Use a default status if undefined/null to prevent crashes
    const safeStatus = status || "unknown";
    const config = getStatusConfig(safeStatus, theme);

    return (
        <span
            className={`inline-block px-3 py-1 rounded-full text-xs font-semibold border shadow-sm whitespace-nowrap transition-all duration-300 ${className}`}
            style={{
                backgroundColor: config.bg,
                color: config.text,
                borderColor: config.border,
            }}
        >
            {safeStatus.charAt(0).toUpperCase() + safeStatus.slice(1)}
        </span>
    );
};

export default StatusBadge;
