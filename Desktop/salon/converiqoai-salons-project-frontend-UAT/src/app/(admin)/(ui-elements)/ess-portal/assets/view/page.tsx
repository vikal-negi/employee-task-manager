"use client";

import React from "react";
import { useAuth } from "@/hooks/useAuth";
import { useTheme } from "@/context/ThemeContext";
import DashboardHeader from "@/components/header/DashboardHeader";
import { getBackgroundStyle, getGlamourColors, getGlassCard, getMutedText, inter } from "@/utils/glamourTheme";
import { Package } from "lucide-react";

const assets = [
  { id: "KIT-120", name: "Colour Bar Luxe", location: "Bandra", status: "Active", lastAudit: "05 Jan" },
  { id: "KIT-098", name: "Spa Hydro Chair", location: "Powai", status: "Maintenance", lastAudit: "03 Jan" },
  { id: "KIT-077", name: "Bridal Light Rig", location: "Punjabi Bagh", status: "Allocated", lastAudit: "30 Dec" },
];

export default function AssetViewPage() {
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
          title="Asset Registry"
          subtitle="Full list of branch assets with latest audit log."
          icon={Package}
          breadcrumbs={[{ label: 'Home', href: '/Home' }, { label: 'ESS Portal' }, { label: 'Assets' }, { label: 'View' }]}
        />

        <div className="overflow-hidden rounded-3xl border shadow-lg" style={{ ...getGlassCard(theme), borderColor: colors.border }}>
          <div className={`grid grid-cols-5 px-4 py-3 text-xs font-semibold uppercase tracking-[0.2em] ${inter.className}`} style={{ ...getMutedText(theme), background: theme === "dark" ? "rgba(255,255,255,0.02)" : "rgba(0,0,0,0.02)" }}>
            <span>ID</span>
            <span>Name</span>
            <span>Location</span>
            <span>Status</span>
            <span className="text-right">Last audit</span>
          </div>
          {assets.map((asset, idx) => (
            <div
              key={asset.id}
              className={`grid grid-cols-5 px-4 py-4 text-sm ${inter.className}`}
              style={{
                background: idx % 2 === 0 
                  ? (theme === "dark" ? "rgba(255,255,255,0.02)" : "transparent")
                  : (theme === "dark" ? "rgba(255,255,255,0.01)" : "rgba(0,0,0,0.01)"),
              }}
            >
              <span className="font-semibold" style={{ color: colors.text }}>{asset.id}</span>
              <span style={{ color: colors.text }}>{asset.name}</span>
              <span style={{ color: colors.text }}>{asset.location}</span>
              <span style={{ color: colors.gold }}>{asset.status}</span>
              <span className="text-right" style={{ ...getMutedText(theme) }}>{asset.lastAudit}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
