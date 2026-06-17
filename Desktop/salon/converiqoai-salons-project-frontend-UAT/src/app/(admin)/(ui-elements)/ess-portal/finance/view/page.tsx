"use client";

import React from "react";
import { useAuth } from "@/hooks/useAuth";
import { useTheme } from "@/context/ThemeContext";
import DashboardHeader from "@/components/header/DashboardHeader";
import { getBackgroundStyle, getGlamourColors, getGlassCard, getMutedText, inter } from "@/utils/glamourTheme";
import { Wallet } from "lucide-react";

const payoutTable = [
  { id: "PAY-7801", pod: "Colour Bar", amount: "₹9.2L", released: "05 Jan", mode: "Razorpay", status: "Settled" },
  { id: "PAY-7802", pod: "Spa & Wellness", amount: "₹6.8L", released: "04 Jan", mode: "NEFT", status: "Settled" },
  { id: "PAY-7803", pod: "Bridal Concierge", amount: "₹4.5L", released: "--", mode: "Wire", status: "Queued" },
];

export default function FinanceViewPage() {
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
          title="Payout Records"
          subtitle="View all payout transactions and their status."
          icon={Wallet}
          breadcrumbs={[{ label: 'Home', href: '/Home' }, { label: 'ESS Portal' }, { label: 'Finance' }, { label: 'View' }]}
        />

        <div className="overflow-hidden rounded-3xl border shadow-lg" style={{ ...getGlassCard(theme), borderColor: colors.border }}>
          <div className={`grid grid-cols-5 px-4 py-3 text-xs font-semibold uppercase tracking-[0.2em] ${inter.className}`} style={{ ...getMutedText(theme), background: theme === "dark" ? "rgba(255,255,255,0.02)" : "rgba(0,0,0,0.02)" }}>
            <span>ID</span>
            <span>Pod</span>
            <span>Amount</span>
            <span>Released</span>
            <span className="text-right">Status</span>
          </div>
          {payoutTable.map((row, idx) => (
            <div
              key={row.id}
              className={`grid grid-cols-5 px-4 py-4 text-sm ${inter.className}`}
              style={{
                background: idx % 2 === 0 
                  ? (theme === "dark" ? "rgba(255,255,255,0.02)" : "transparent")
                  : (theme === "dark" ? "rgba(255,255,255,0.01)" : "rgba(0,0,0,0.01)"),
              }}
            >
              <span className="font-semibold" style={{ color: colors.text }}>{row.id}</span>
              <span style={{ color: colors.text }}>{row.pod}</span>
              <span style={{ color: colors.text }}>{row.amount}</span>
              <span style={{ color: colors.text }}>{row.released}</span>
              <span className="text-right" style={{ color: colors.gold }}>{row.status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
