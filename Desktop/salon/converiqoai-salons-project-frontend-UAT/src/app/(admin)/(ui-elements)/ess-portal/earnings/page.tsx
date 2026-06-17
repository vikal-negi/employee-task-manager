"use client";

import React, { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useTheme } from "@/context/ThemeContext";
import DashboardHeader from "@/components/header/DashboardHeader";
import {
  getBackgroundStyle,
  getGlamourColors,
  getGlassCard,
  getGoldButton,
  getIconWrapper,
  getMutedText,
  playfair,
  inter,
} from "@/utils/glamourTheme";
import { LineChart, Wallet, Gift, TrendingUp, HandCoins } from "lucide-react";

const earningsKpis = [
  { label: "Net payout", value: "₹1,22,840", meta: "Nov 2025", icon: Wallet },
  { label: "Service commission", value: "₹68,400", meta: "+18% vs target", icon: LineChart },
  { label: "Product commission", value: "₹21,600", meta: "Retail rituals", icon: TrendingUp },
  { label: "Bonuses", value: "₹18,500", meta: "VIP concierge", icon: Gift },
];

const earningsBreakdown = [
  { date: "Nov 24", type: "Luxury services", value: "₹38,200", status: "Cleared" },
  { date: "Nov 23", type: "Retail add-ons", value: "₹12,400", status: "Cleared" },
  { date: "Nov 22", type: "Wedding pod", value: "₹18,000", status: "Pending" },
  { date: "Nov 21", type: "Training incentive", value: "₹9,500", status: "Cleared" },
];

const trendData = [62, 78, 55, 88, 72, 94, 80];

export default function EarningsPage() {
  const { isLoading } = useAuth();
  const { theme } = useTheme();
  const colors = getGlamourColors(theme);
  const [showAdvanceModal, setShowAdvanceModal] = useState(false);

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
          title="Earnings & Incentives"
          subtitle="Motivating, elegant, performance-first insights."
          icon={HandCoins}
          breadcrumbs={[{ label: 'Home', href: '/Home' }, { label: 'ESS Portal' }, { label: 'Earnings' }]}
          actions={(
            <button
              className="rounded-full px-5 py-2 text-sm font-semibold shadow-lg transition hover:-translate-y-0.5"
              style={getGoldButton(theme)}
              onClick={() => setShowAdvanceModal(true)}
            >
              Request Advance
            </button>
          )}
        />

        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {earningsKpis.map((kpi) => (
            <div key={kpi.label} className="rounded-3xl border p-5 shadow-2xl" style={{ ...getGlassCard(theme), borderColor: colors.border }}>
              <div className="flex items-center gap-3">
                <div className="rounded-2xl p-3" style={getIconWrapper(theme)}>
                  <kpi.icon className="h-5 w-5" style={{ color: colors.gold }} />
                </div>
                <div>
                  <p className={`text-xs uppercase tracking-[0.3em] ${inter.className}`} style={getMutedText(theme)}>{kpi.label}</p>
                  <p className={`text-2xl font-semibold ${inter.className}`} style={{ color: colors.text }}>{kpi.value}</p>
                  <p className="text-xs" style={getMutedText(theme)}>{kpi.meta}</p>
                </div>
              </div>
            </div>
          ))}
        </section>

        <section className="grid gap-6 xl:grid-cols-[minmax(0,0.7fr)_minmax(0,0.3fr)]">
          <div className="rounded-[32px] border p-6 shadow-2xl" style={{ ...getGlassCard(theme), borderColor: colors.border }}>
            <div className="flex items-center justify-between flex-wrap gap-3">
              <div>
                <p className={`text-xs uppercase tracking-[0.3em] ${inter.className}`} style={getMutedText(theme)}>Earnings breakdown</p>
                <h3 className={`text-2xl font-semibold ${inter.className}`} style={{ color: colors.text }}>Daily/weekly view</h3>
              </div>
              <button className="rounded-full px-4 py-2 text-xs font-semibold" style={getGoldButton(theme)}>
                Export CSV
              </button>
            </div>
            <div className="mt-4 space-y-3">
              {earningsBreakdown.map((entry) => (
                <div key={entry.date} className="rounded-2xl border p-4 flex items-center justify-between" style={{ borderColor: colors.border }}>
                  <div>
                    <p className="text-sm font-semibold" style={{ color: colors.text }}>{entry.type}</p>
                    <p className="text-xs" style={getMutedText(theme)}>{entry.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold" style={{ color: colors.text }}>{entry.value}</p>
                    <span
                      className="rounded-full px-3 py-1 text-xs font-semibold"
                      style={{
                        background: entry.status === "Cleared" ? "rgba(34,197,94,0.15)" : "rgba(234,179,8,0.15)",
                        color: entry.status === "Cleared" ? "#22c55e" : "#eab308",
                        border: `1px solid ${entry.status === "Cleared" ? "rgba(34,197,94,0.35)" : "rgba(234,179,8,0.35)"}`,
                      }}
                    >
                      {entry.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[32px] border p-6 shadow-2xl" style={{ ...getGlassCard(theme), borderColor: colors.border }}>
            <p className={`text-xs uppercase tracking-[0.3em] ${inter.className}`} style={getMutedText(theme)}>Performance trend</p>
            <h3 className={`text-xl font-semibold ${inter.className}`} style={{ color: colors.text }}>Weekly chart</h3>
            <div className="mt-6 flex h-40 items-end gap-3">
              {trendData.map((value, idx) => (
                <div
                  key={idx}
                  className="flex-1 rounded-full transition-all"
                  style={{
                    height: `${value}%`,
                    background: idx === trendData.length - 1 ? colors.gold : "rgba(212,175,55,0.25)",
                  }}
                />
              ))}
            </div>
            <p className="mt-4 text-sm" style={getMutedText(theme)}>Consistent uplift week over week. VIP pods driving bonus tiers.</p>
          </div>
        </section>
      </div>

      {showAdvanceModal && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/60 px-4">
          <div className="w-full max-w-lg rounded-[32px] border p-6 shadow-2xl space-y-4" style={{ ...getGlassCard(theme), borderColor: colors.gold }}>
            <div className="flex items-center justify-between">
              <div>
                <p className={`text-xs uppercase tracking-[0.3em] ${inter.className}`} style={getMutedText(theme)}>Request Advance</p>
                <h3 className={`text-2xl font-semibold ${inter.className}`} style={{ color: colors.text }}>Financial concierge</h3>
              </div>
              <button
                className="rounded-full px-3 py-1 text-xs font-semibold"
                style={{ border: `1px solid ${colors.border}`, color: colors.text }}
                onClick={() => setShowAdvanceModal(false)}
              >
                Close
              </button>
            </div>
            <form className="space-y-3">
              <div>
                <label className="text-xs uppercase tracking-[0.3em]" style={getMutedText(theme)}>Amount</label>
                <input
                  type="number"
                  placeholder="₹"
                  className="mt-2 w-full rounded-2xl px-4 py-3 text-sm outline-none"
                  style={{
                    background: theme === "dark" ? "rgba(18,18,20,0.85)" : "rgba(255,255,255,0.9)",
                    border: `1px solid ${colors.border}`,
                    color: colors.text,
                  }}
                />
              </div>
              <div>
                <label className="text-xs uppercase tracking-[0.3em]" style={getMutedText(theme)}>Reason</label>
                <textarea
                  rows={3}
                  placeholder="Describe the requirement..."
                  className="mt-2 w-full rounded-2xl px-4 py-3 text-sm outline-none"
                  style={{
                    background: theme === "dark" ? "rgba(18,18,20,0.85)" : "rgba(255,255,255,0.9)",
                    border: `1px solid ${colors.border}`,
                    color: colors.text,
                  }}
                />
              </div>
              <div>
                <label className="text-xs uppercase tracking-[0.3em]" style={getMutedText(theme)}>Repayment cycle</label>
                <select
                  className="mt-2 w-full rounded-2xl px-4 py-3 text-sm outline-none"
                  style={{
                    background: theme === "dark" ? "rgba(18,18,20,0.85)" : "rgba(255,255,255,0.9)",
                    border: `1px solid ${colors.border}`,
                    color: colors.text,
                  }}
                >
                  <option>Next payroll</option>
                  <option>Split over 2 cycles</option>
                </select>
              </div>
            </form>
            <div className="flex flex-col gap-3 md:flex-row">
              <button
                className="w-full rounded-full px-5 py-3 text-sm font-semibold"
                style={{ background: colors.gold, color: theme === "dark" ? "#0C0C0E" : "#1F140C" }}
              >
                Submit Advance
              </button>
              <button
                className="w-full rounded-full px-5 py-3 text-sm font-semibold"
                style={getGoldButton(theme)}
                onClick={() => setShowAdvanceModal(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}



























