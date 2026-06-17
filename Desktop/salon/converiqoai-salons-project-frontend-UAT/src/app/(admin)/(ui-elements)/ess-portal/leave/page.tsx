"use client";

import React, { useMemo, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useRouter } from "next/navigation";
import { useTheme } from "@/context/ThemeContext";
import DashboardHeader from "@/components/header/DashboardHeader";
import {
  getBackgroundStyle,
  getGlamourColors,
  getGlassCard,
  getMutedText,
  getIconWrapper,
  getGoldButton,
  playfair,
  inter,
} from "@/utils/glamourTheme";
import { CalendarCheck2, Shield, Sparkles, SunMoon } from "lucide-react";

const leaveBalances = [
  { type: "Casual Leave", remaining: 8, total: 12, note: "Reset in 54 days" },
  { type: "Sick Leave", remaining: 5, total: 8, note: "Doctor note on record" },
  { type: "Weekly Off", remaining: 6, total: 8, note: "Auto-scheduled" },
];

const leaveHistory = [
  { id: "LV-3201", dates: "02-03 Jan", type: "Casual", status: "Approved", approver: "Ops Lead" },
  { id: "LV-3202", dates: "18 Jan", type: "Sick", status: "Pending", approver: "Clinic desk" },
  { id: "LV-3203", dates: "26 Jan", type: "Weekly Off Swap", status: "Approved", approver: "Branch Manager" },
  { id: "LV-3204", dates: "12 Feb", type: "Wellness", status: "Waitlist", approver: "HR Concierge" },
];

const policyHighlights = [
  "Weekly offs auto-balance across pods and cannot fall on event blackout periods.",
  "VIP concierge weeks lock casual leave once 60% staffing threshold is hit.",
  "Medical leaves route directly to People Ops for faster approvals.",
];

const statusTone: Record<string, string> = {
  Approved: "#22c55e",
  Pending: "#f97316",
  Waitlist: "#eab308",
};

export default function LeaveManagementPage() {
  const { isLoading } = useAuth();
  const router = useRouter();
  const { theme } = useTheme();
  const colors = getGlamourColors(theme);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [halfDay, setHalfDay] = useState(false);
  const today = useMemo(() => new Date().toISOString().slice(0, 10), []);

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
          title="Leaves & Off Days"
          subtitle="Luxury-grade wellness cockpit for Glamour stylists. Formal, HR-compliant, and glassy."
          icon={CalendarCheck2}
          breadcrumbs={[{ label: 'Home', href: '/Home' }, { label: 'ESS Portal' }, { label: 'Leave Management' }]}
          actions={(
            <button
              onClick={() => setIsModalOpen(true)}
              className="rounded-full px-6 py-3 text-sm font-semibold shadow-lg transition hover:-translate-y-0.5"
              style={getGoldButton(theme)}
            >
              Apply for Leave
            </button>
          )}
        />

        <section className="grid gap-6 md:grid-cols-3">
          {leaveBalances.map((balance) => (
            <div key={balance.type} className="rounded-[32px] border p-6 shadow-2xl" style={{ ...getGlassCard(theme), borderColor: colors.border }}>
              <div className="flex items-center justify-between">
                <div>
                  <p className={`text-xs uppercase tracking-[0.3em] ${inter.className}`} style={getMutedText(theme)}>{balance.type}</p>
                  <h3 className={`text-3xl font-semibold ${inter.className}`} style={{ color: colors.text }}>
                    2.5 / 10
                    <span className="text-base font-normal" style={getMutedText(theme)}> / {balance.total} days</span>
                  </h3>
                </div>
                <div className="rounded-2xl p-3" style={getIconWrapper(theme)}>
                  <SunMoon className="h-5 w-5" style={{ color: colors.gold }} />
                </div>
              </div>
              <p className={`mt-3 text-sm ${inter.className}`} style={getMutedText(theme)}>{balance.note}</p>
              <div className="mt-4 h-2 rounded-full" style={{ background: theme === "dark" ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.05)" }}>
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${(balance.remaining / balance.total) * 100}%`,
                    background: `linear-gradient(90deg, ${colors.gold}, ${colors.iconGold})`,
                  }}
                />
              </div>
            </div>
          ))}
        </section>

        <section className="rounded-[32px] border p-6 shadow-2xl space-y-4" style={{ ...getGlassCard(theme), borderColor: colors.border }}>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl p-3" style={getIconWrapper(theme)}>
                <Shield className="h-5 w-5" style={{ color: colors.gold }} />
              </div>
              <div>
                <p className={`text-xs uppercase tracking-[0.3em] ${inter.className}`} style={getMutedText(theme)}>Leave Ledger</p>
                <h3 className={`text-2xl font-semibold ${inter.className}`} style={{ color: colors.text }}>History & approvals</h3>
              </div>
            </div>
            <button
              onClick={() => router.push("/ess-portal/leave/view")}
              className="rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em]"
              style={getGoldButton(theme)}
            >
              View Full Log
            </button>
          </div>

          <div className="overflow-hidden rounded-3xl border" style={{ borderColor: colors.border }}>
            <div className={`grid grid-cols-5 px-4 py-3 text-xs font-semibold uppercase tracking-[0.2em] ${inter.className}`} style={{ ...getMutedText(theme), background: theme === "dark" ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.02)" }}>
              <span>ID</span>
              <span>Dates</span>
              <span>Type</span>
              <span>Approver</span>
              <span className="text-right">Status</span>
            </div>
            {leaveHistory.map((entry, idx) => (
              <div
                key={entry.id}
                className="grid grid-cols-5 items-center px-4 py-4 text-sm"
                style={{
                  background: idx % 2 === 0
                    ? theme === "dark" ? "rgba(255,255,255,0.02)" : "transparent"
                    : theme === "dark" ? "rgba(255,255,255,0.015)" : "rgba(0,0,0,0.01)",
                  color: colors.text,
                }}
              >
                <span className="font-semibold">{entry.id}</span>
                <span>{entry.dates}</span>
                <span>{entry.type}</span>
                <span className="text-sm" style={getMutedText(theme)}>{entry.approver}</span>
                <span className="text-right">
                  <span
                    className="rounded-full px-3 py-1 text-xs font-semibold"
                    style={{
                      background: `${(statusTone[entry.status] || colors.iconGold)}15`,
                      color: statusTone[entry.status] || colors.gold,
                      border: `1px solid ${(statusTone[entry.status] || colors.iconGold)}55`,
                    }}
                  >
                    {entry.status}
                  </span>
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-[32px] border p-6 shadow-2xl" style={{ ...getGlassCard(theme), borderColor: colors.border }}>
            <div className="flex items-center gap-3">
              <div className="rounded-2xl p-3" style={getIconWrapper(theme)}>
                <Sparkles className="h-5 w-5" style={{ color: colors.gold }} />
              </div>
              <div>
                <p className={`text-xs uppercase tracking-[0.3em] ${inter.className}`} style={getMutedText(theme)}>Policy Insiders</p>
                <h3 className={`text-xl font-semibold ${inter.className}`} style={{ color: colors.text }}>HR-grade precision</h3>
              </div>
            </div>
            <ul className="mt-4 space-y-3 text-sm" style={getMutedText(theme)}>
              {policyHighlights.map((line) => (
                <li key={line} className="flex items-start gap-3">
                  <span className="mt-1 h-2 w-2 rounded-full" style={{ background: colors.gold }} />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[32px] border p-6 shadow-2xl space-y-4" style={{ ...getGlassCard(theme), borderColor: colors.border }}>
            <p className={`text-xs uppercase tracking-[0.3em] ${inter.className}`} style={getMutedText(theme)}>Concierge actions</p>
            <h3 className={`text-2xl font-semibold ${inter.className}`} style={{ color: colors.text }}>Branch readiness</h3>
            <div className="rounded-2xl border p-4" style={{ borderColor: colors.border }}>
              <p className="text-sm" style={{ color: colors.text }}>Wedding blackout · Feb 10 – Mar 15</p>
              <p className="text-xs" style={getMutedText(theme)}>Leave routing escalates to HR Business Partners.</p>
            </div>
            <div className="rounded-2xl border p-4" style={{ borderColor: colors.border }}>
              <p className="text-sm" style={{ color: colors.text }}>Burnout guardrail triggered</p>
              <p className="text-xs" style={getMutedText(theme)}>3 consecutive wellness days flagged for manager empathy call.</p>
            </div>
          </div>
        </section>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/60 px-4">
          <div className="w-full max-w-2xl rounded-[32px] border p-6 shadow-2xl space-y-4" style={{ ...getGlassCard(theme), borderColor: colors.gold }}>
            <div className="flex items-center justify-between">
              <div>
                <p className={`text-xs uppercase tracking-[0.3em] ${inter.className}`} style={getMutedText(theme)}>Apply for Leave</p>
                <h3 className={`text-2xl font-semibold ${inter.className}`} style={{ color: colors.text }}>Concierge submission form</h3>
              </div>
              <button
                className="rounded-full px-3 py-1 text-xs font-semibold"
                style={{ border: `1px solid ${colors.border}`, color: colors.text }}
                onClick={() => setIsModalOpen(false)}
              >
                Close
              </button>
            </div>
            <form className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="text-xs uppercase tracking-[0.3em]" style={getMutedText(theme)}>From Date</label>
                <input
                  type="date"
                  defaultValue={today}
                  className="mt-2 w-full rounded-2xl px-4 py-3 text-sm outline-none"
                  style={{ background: theme === "dark" ? "rgba(18,18,20,0.85)" : "rgba(255,255,255,0.9)", border: `1px solid ${colors.border}`, color: colors.text }}
                />
              </div>
              <div>
                <label className="text-xs uppercase tracking-[0.3em]" style={getMutedText(theme)}>To Date</label>
                <input
                  type="date"
                  className="mt-2 w-full rounded-2xl px-4 py-3 text-sm outline-none"
                  style={{ background: theme === "dark" ? "rgba(18,18,20,0.85)" : "rgba(255,255,255,0.9)", border: `1px solid ${colors.border}`, color: colors.text }}
                />
              </div>
              <div>
                <label className="text-xs uppercase tracking-[0.3em]" style={getMutedText(theme)}>Leave Type</label>
                <select
                  className="mt-2 w-full rounded-2xl px-4 py-3 text-sm outline-none"
                  style={{ background: theme === "dark" ? "rgba(18,18,20,0.85)" : "rgba(255,255,255,0.9)", border: `1px solid ${colors.border}`, color: colors.text }}
                >
                  <option>Casual Leave</option>
                  <option>Sick Leave</option>
                  <option>Weekly Off Swap</option>
                  <option>Wellness Day</option>
                </select>
              </div>
              <div className="flex items-center justify-between rounded-2xl border px-4 py-3" style={{ borderColor: colors.border }}>
                <div>
                  <p className="text-sm" style={{ color: colors.text }}>Half Day</p>
                  <p className="text-xs" style={getMutedText(theme)}>Toggle if only half shift needed</p>
                </div>
                <button
                  type="button"
                  onClick={() => setHalfDay((prev) => !prev)}
                  className={`w-12 h-6 rounded-full transition-all ${halfDay ? "bg-[#D4AF37]" : "bg-gray-400/40"}`}
                >
                  <span className={`block h-5 w-5 rounded-full bg-white transition-all ${halfDay ? "translate-x-6" : "translate-x-1"}`} />
                </button>
              </div>
              <div className="md:col-span-2">
                <label className="text-xs uppercase tracking-[0.3em]" style={getMutedText(theme)}>Reason</label>
                <textarea
                  className="mt-2 w-full rounded-2xl px-4 py-3 text-sm outline-none"
                  rows={4}
                  placeholder="Describe the request..."
                  style={{ background: theme === "dark" ? "rgba(18,18,20,0.85)" : "rgba(255,255,255,0.9)", border: `1px solid ${colors.border}`, color: colors.text }}
                />
              </div>
            </form>
            <div className="flex flex-col gap-3 md:flex-row">
              <button
                className="w-full rounded-full px-5 py-3 text-sm font-semibold"
                style={{ background: colors.gold, color: theme === "dark" ? "#0C0C0E" : "#1F140C" }}
              >
                Submit to Manager
              </button>
              <button
                className="w-full rounded-full px-5 py-3 text-sm font-semibold"
                style={getGoldButton(theme)}
                onClick={() => setIsModalOpen(false)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
