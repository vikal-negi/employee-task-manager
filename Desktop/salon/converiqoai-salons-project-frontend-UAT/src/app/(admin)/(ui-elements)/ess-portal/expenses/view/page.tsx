"use client";

import React from "react";
import { useAuth } from "@/hooks/useAuth";
import { useTheme } from "@/context/ThemeContext";
import DashboardHeader from "@/components/header/DashboardHeader";
import { getBackgroundStyle, getGlamourColors, getGlassCard, getMutedText, inter } from "@/utils/glamourTheme";
import { Receipt } from "lucide-react";

const viewData = [
  { id: "EXP-3101", pod: "Colour Bar", type: "Retail refill", amount: "₹15,200", status: "Approved", processedOn: "05 Jan" },
  { id: "EXP-3102", pod: "Mobility Crew", type: "Travel", amount: "₹6,400", status: "Pending", processedOn: "—" },
  { id: "EXP-3103", pod: "Bridal Lab", type: "Hospitality", amount: "₹11,900", status: "Paid", processedOn: "03 Jan" },
];

export default function ExpenseViewPage() {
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
          title="Expense Ledger"
          subtitle="Recent reimbursements and claim statuses."
          icon={Receipt}
          breadcrumbs={[{ label: 'Home', href: '/Home' }, { label: 'ESS Portal' }, { label: 'Expenses' }, { label: 'View' }]}
        />

        <div className="overflow-hidden rounded-3xl border shadow-lg" style={{ ...getGlassCard(theme), borderColor: colors.border }}>
          <div className={`grid grid-cols-6 px-4 py-3 text-xs font-semibold uppercase tracking-[0.2em] ${inter.className}`} style={{ ...getMutedText(theme), background: theme === "dark" ? "rgba(255,255,255,0.02)" : "rgba(0,0,0,0.02)" }}>
            <span>ID</span>
            <span>Pod</span>
            <span>Type</span>
            <span>Amount</span>
            <span>Status</span>
            <span className="text-right">Processed on</span>
          </div>
          {viewData.map((row, idx) => (
            <div
              key={row.id}
              className={`grid grid-cols-6 px-4 py-4 text-sm ${inter.className}`}
              style={{
                background: idx % 2 === 0 
                  ? (theme === "dark" ? "rgba(255,255,255,0.02)" : "transparent")
                  : (theme === "dark" ? "rgba(255,255,255,0.01)" : "rgba(0,0,0,0.01)"),
              }}
            >
              <span className="font-semibold" style={{ color: colors.text }}>{row.id}</span>
              <span style={{ color: colors.text }}>{row.pod}</span>
              <span style={{ color: colors.text }}>{row.type}</span>
              <span style={{ color: colors.text }}>{row.amount}</span>
              <span style={{ color: colors.gold }}>{row.status}</span>
              <span className="text-right" style={{ ...getMutedText(theme) }}>{row.processedOn}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
