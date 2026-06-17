"use client";

import React from "react";
import { useAuth } from "@/hooks/useAuth";
import { useTheme } from "@/context/ThemeContext";
import DashboardHeader from "@/components/header/DashboardHeader";
import { getBackgroundStyle, getGlamourColors, getGlassCard, getMutedText, inter } from "@/utils/glamourTheme";
import { CalendarCheck2 } from "lucide-react";

const history = [
  { id: "LV-2211", stylist: "Avni Rao", dates: "05-07 Dec", type: "Annual", status: "Approved", approver: "Cluster GM" },
  { id: "LV-2212", stylist: "Neeraj Menon", dates: "11 Dec", type: "Training", status: "Auto-approved", approver: "Rota Bot" },
  { id: "LV-2213", stylist: "Ishani Kapoor", dates: "18-20 Dec", type: "Wellness", status: "Rejected", approver: "Wedding Lead" },
];

export default function LeaveHistoryPage() {
  const { isLoading } = useAuth();
  const { theme } = useTheme();
  const colors = getGlamourColors(theme);

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center" style={getBackgroundStyle(theme)}>
        <div 
          className="h-8 w-8 animate-spin rounded-full border-2 border-t-transparent" 
          style={{ borderColor: colors.iconGold }}
        />
      </div>
    );
  }

  return (
    <div className="relative min-h-screen overflow-hidden" style={getBackgroundStyle(theme)}>
      <div className="relative z-10 w-full p-4 sm:p-6 lg:p-8 space-y-8">
        <DashboardHeader
          title="Leave Approvals History"
          subtitle="Snapshot of recent stylist leave decisions across the network."
          icon={CalendarCheck2}
          breadcrumbs={[{ label: 'Home', href: '/Home' }, { label: 'ESS Portal' }, { label: 'Leave' }, { label: 'View' }]}
        />

        <div className="overflow-hidden rounded-3xl border shadow-lg" style={{ ...getGlassCard(theme), borderColor: colors.border }}>
          <div className={`grid grid-cols-6 px-4 py-3 text-xs font-semibold uppercase tracking-[0.2em] ${inter.className}`} style={{ ...getMutedText(theme), background: theme === "dark" ? "rgba(255,255,255,0.02)" : "rgba(0,0,0,0.02)" }}>
            <span>ID</span>
            <span>Stylist</span>
            <span>Dates</span>
            <span>Type</span>
            <span>Status</span>
            <span className="text-right">Approver</span>
          </div>
          {history.map((entry, idx) => (
            <div
              key={entry.id}
              className={`grid grid-cols-6 px-4 py-4 text-sm ${inter.className}`}
              style={{
                background: idx % 2 === 0 
                  ? (theme === "dark" ? "rgba(255,255,255,0.02)" : "transparent")
                  : (theme === "dark" ? "rgba(255,255,255,0.01)" : "rgba(0,0,0,0.01)"),
              }}
            >
              <span className="font-semibold" style={{ color: colors.text }}>{entry.id}</span>
              <span style={{ color: colors.text }}>{entry.stylist}</span>
              <span style={{ color: colors.text }}>{entry.dates}</span>
              <span style={{ color: colors.text }}>{entry.type}</span>
              <span style={{ color: colors.gold }}>{entry.status}</span>
              <span className="text-right" style={{ ...getMutedText(theme) }}>{entry.approver}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
