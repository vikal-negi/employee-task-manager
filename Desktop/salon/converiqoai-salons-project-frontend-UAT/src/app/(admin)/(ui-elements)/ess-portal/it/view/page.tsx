"use client";

import React from "react";
import { useAuth } from "@/hooks/useAuth";
import { useTheme } from "@/context/ThemeContext";
import DashboardHeader from "@/components/header/DashboardHeader";
import { getBackgroundStyle, getGlamourColors, getGlassCard, getMutedText, playfair, inter } from "@/utils/glamourTheme";
import { Server, ShieldCheck } from "lucide-react";

const tickets = [
  { id: "IT-5401", title: "POS sync reboot", owner: "Tech Field", status: "In progress", eta: "1h" },
  { id: "IT-5402", title: "Membership kiosk patch", owner: "Platform", status: "Scheduled", eta: "Tonight" },
  { id: "IT-5403", title: "Wi-Fi mesh upgrade", owner: "Infra", status: "Completed", eta: "--" },
];

export default function ITViewPage() {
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
          title="IT Service Board"
          subtitle="Status of POS, kiosk, and network automation tasks."
          icon={Server}
          breadcrumbs={[{ label: 'Home', href: '/Home' }, { label: 'ESS Portal' }, { label: 'IT' }]}
        />

        <div className="rounded-3xl border p-6 shadow-lg" style={{ ...getGlassCard(theme), borderColor: colors.border }}>
          <div className={`grid grid-cols-4 px-4 py-3 text-xs font-semibold uppercase tracking-[0.2em] ${inter.className}`} style={{ ...getMutedText(theme), background: theme === "dark" ? "rgba(255,255,255,0.02)" : "rgba(0,0,0,0.02)" }}>
            <span>ID</span>
            <span>Title</span>
            <span>Owner</span>
            <span className="text-right">Status</span>
          </div>
          {tickets.map((ticket, idx) => (
            <div
              key={ticket.id}
              className={`grid grid-cols-4 px-4 py-4 text-sm ${inter.className}`}
              style={{
                background: idx % 2 === 0 
                  ? (theme === "dark" ? "rgba(255,255,255,0.02)" : "transparent")
                  : (theme === "dark" ? "rgba(255,255,255,0.01)" : "rgba(0,0,0,0.01)"),
              }}
            >
              <span className="font-semibold" style={{ color: colors.text }}>{ticket.id}</span>
              <span style={{ color: colors.text }}>{ticket.title}</span>
              <span style={{ ...getMutedText(theme) }}>{ticket.owner}</span>
              <span className="text-right" style={{ color: colors.gold }}>{ticket.status}</span>
            </div>
          ))}
        </div>

        <div className="rounded-3xl border p-6 shadow-lg" style={{ ...getGlassCard(theme), borderColor: colors.border }}>
          <div className="flex items-center gap-3">
            <ShieldCheck className="h-5 w-5" style={{ color: colors.gold }} />
            <div>
              <p className={`text-xs uppercase tracking-[0.3em] ${inter.className}`} style={{ ...getMutedText(theme) }}>Security posture</p>
              <h2 className={`text-xl font-semibold ${playfair.className}`} style={{ color: colors.text }}>Uptime 99.92%</h2>
            </div>
          </div>
          <p className={`mt-3 text-sm ${inter.className}`} style={{ ...getMutedText(theme) }}>All kiosks patched to v2.31; membership API keys rotated nightly.</p>
        </div>
      </div>
    </div>
  );
}
