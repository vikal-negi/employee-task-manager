"use client";

import React from "react";
import { useAuth } from "@/hooks/useAuth";
import { useTheme } from "@/context/ThemeContext";
import DashboardHeader from "@/components/header/DashboardHeader";
import { getBackgroundStyle, getGlamourColors, getGlassCard, getMutedText, inter } from "@/utils/glamourTheme";
import { CheckCircle2 } from "lucide-react";

const approvals = [
  { id: "APP-101", request: "Manager transfer", owner: "Salon Ops", status: "Approved", sla: "2h" },
  { id: "APP-102", request: "Franchise onboarding", owner: "People Ops", status: "Pending", sla: "4h" },
  { id: "APP-103", request: "Corporate concierge", owner: "Revenue", status: "Escalated", sla: "30m" },
];

export default function ApprovalViewPage() {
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
          title="Approval History"
          subtitle="Track workflow approvals and their status."
          icon={CheckCircle2}
          breadcrumbs={[{ label: 'Home', href: '/Home' }, { label: 'ESS Portal' }, { label: 'Approval' }]}
        />

        <div className="overflow-hidden rounded-3xl border shadow-lg" style={{ ...getGlassCard(theme), borderColor: colors.border }}>
          <div className={`grid grid-cols-4 px-4 py-3 text-xs font-semibold uppercase tracking-[0.2em] ${inter.className}`} style={{ ...getMutedText(theme), background: theme === "dark" ? "rgba(255,255,255,0.02)" : "rgba(0,0,0,0.02)" }}>
            <span>ID</span>
            <span>Request</span>
            <span>Owner</span>
            <span className="text-right">Status</span>
          </div>
          {approvals.map((row, idx) => (
            <div
              key={row.id}
              className={`grid grid-cols-4 px-4 py-4 text-sm ${inter.className}`}
              style={{
                background: idx % 2 === 0 
                  ? (theme === "dark" ? "rgba(255,255,255,0.02)" : "transparent")
                  : (theme === "dark" ? "rgba(255,255,255,0.01)" : "rgba(0,0,0,0.01)"),
              }}
            >
              <span className="font-semibold" style={{ color: colors.text }}>{row.id}</span>
              <span style={{ color: colors.text }}>{row.request}</span>
              <span style={{ ...getMutedText(theme) }}>{row.owner}</span>
              <span className="text-right" style={{ color: colors.gold }}>
                {row.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
