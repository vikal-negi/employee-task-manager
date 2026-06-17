"use client";

import React, { useMemo, useState } from "react";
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
import { Receipt, CreditCard, UploadCloud } from "lucide-react";

const expenseSummary = [
  { label: "Claims this week", value: "₹2.8L", meta: "84 submissions" },
  { label: "Awaiting approval", value: "18", meta: "Finance queue" },
  { label: "Auto-approved", value: "42", meta: "Policy compliant" },
  { label: "Avg payout time", value: "14h", meta: "BOT + finance" },
];

const claimStatuses = [
  { id: "EXP-3201", title: "Retail replenishment", amount: "₹18,400", state: "Approved", owner: "Retail Ops" },
  { id: "EXP-3202", title: "Mobility pop-up", amount: "₹9,800", state: "Pending", owner: "Finance Desk" },
  { id: "EXP-3203", title: "Bridal kit advance", amount: "₹22,600", state: "Rejected", owner: "Concierge" },
  { id: "EXP-3204", title: "Spa consumables", amount: "₹6,200", state: "Approved", owner: "Ops Review" },
];

const statusColors: Record<string, string> = {
  Approved: "#22c55e",
  Pending: "#f97316",
  Rejected: "#ef4444",
};

export default function ExpensesPage() {
  const { isLoading } = useAuth();
  const { theme } = useTheme();
  const colors = getGlamourColors(theme);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ type: "Retail replenishment", amount: "", date: "", costCenter: "", reason: "" });

  const handleFormChange = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [key]: e.target.value }));
  };

  const summaryContent = useMemo(
    () =>
      expenseSummary.map((stat) => (
        <div key={stat.label} className="rounded-3xl border p-5 shadow-2xl" style={{ ...getGlassCard(theme), borderColor: colors.border }}>
          <p className={`text-xs uppercase tracking-[0.3em] ${inter.className}`} style={getMutedText(theme)}>{stat.label}</p>
          <p className={`mt-2 text-3xl font-semibold ${playfair.className}`} style={{ color: colors.text }}>{stat.value}</p>
          <p className={`text-xs ${inter.className}`} style={getMutedText(theme)}>{stat.meta}</p>
        </div>
      )),
    [colors.border, colors.text, theme],
  );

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
          title="My Expenses"
          subtitle="Enterprise-grade reimbursement surface with champagne-gold confidence."
          icon={Receipt}
          breadcrumbs={[{ label: 'Home', href: '/Home' }, { label: 'ESS Portal' }, { label: 'Expenses' }]}
          actions={(
            <button
              onClick={() => setIsModalOpen(true)}
              className="rounded-full px-6 py-3 text-sm font-semibold shadow-lg transition hover:-translate-y-0.5"
              style={getGoldButton(theme)}
            >
              Submit Claim
            </button>
          )}
        />

        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {summaryContent}
        </section>

        <section className="grid gap-6 lg:grid-cols-[minmax(0,0.65fr)_minmax(0,0.35fr)]">
          <div className="rounded-[32px] border p-6 shadow-2xl space-y-4" style={{ ...getGlassCard(theme), borderColor: colors.border }}>
            <div className="flex items-center gap-3">
              <div className="rounded-2xl p-3" style={getIconWrapper(theme)}>
                <CreditCard className="h-5 w-5" style={{ color: colors.gold }} />
              </div>
              <div>
                <p className={`text-xs uppercase tracking-[0.3em] ${inter.className}`} style={getMutedText(theme)}>Submit new expense</p>
                <h3 className={`text-2xl font-semibold ${playfair.className}`} style={{ color: colors.text }}>When to raise a claim</h3>
              </div>
            </div>
            <ul className="space-y-3 text-sm" style={getMutedText(theme)}>
              <li>• Use the “Submit Claim” button to open the concierge form without leaving this page.</li>
              <li>• Capture receipts, amount, and cost center details—BOT checks policy compliance instantly.</li>
              <li>• Finance receives the request the moment you submit; SLA reminders fire at T+4h.</li>
            </ul>
            <div className="rounded-2xl border border-dashed px-4 py-3 text-sm" style={{ borderColor: colors.gold, color: colors.text }}>
              Tip: save drafts if you are waiting on receipts. All drafts live under Expenses → View.
            </div>
          </div>

          <div className="rounded-[32px] border p-6 shadow-2xl space-y-4" style={{ ...getGlassCard(theme), borderColor: colors.border }}>
            <div className="flex items-center gap-3">
              <div className="rounded-2xl p-3" style={getIconWrapper(theme)}>
                <Receipt className="h-5 w-5" style={{ color: colors.gold }} />
              </div>
              <div>
                <p className={`text-xs uppercase tracking-[0.3em] ${inter.className}`} style={getMutedText(theme)}>Latest Status</p>
                <h3 className={`text-xl font-semibold ${playfair.className}`} style={{ color: colors.text }}>Approval board</h3>
              </div>
            </div>
            <div className="space-y-3">
              {claimStatuses.map((claim) => (
                <div key={claim.id} className="rounded-2xl border p-4" style={{ borderColor: colors.border }}>
                  <div className="flex items-center justify-between text-sm" style={{ color: colors.text }}>
                    <span className="font-semibold">{claim.id}</span>
                    <span>{claim.amount}</span>
                  </div>
                  <p className="text-sm" style={{ color: colors.text }}>{claim.title}</p>
                  <p className="text-xs" style={getMutedText(theme)}>Owner · {claim.owner}</p>
                  <span
                    className="mt-2 inline-flex rounded-full px-3 py-1 text-xs font-semibold"
                    style={{
                      background: `${statusColors[claim.state]}25`,
                      color: statusColors[claim.state],
                      border: `1px solid ${statusColors[claim.state]}55`,
                    }}
                  >
                    {claim.state}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/60 px-4">
          <div className="w-full max-w-2xl rounded-[32px] border p-6 shadow-2xl space-y-4" style={{ ...getGlassCard(theme), borderColor: colors.gold }}>
            <div className="flex items-center justify-between">
              <div>
                <p className={`text-xs uppercase tracking-[0.3em] ${inter.className}`} style={getMutedText(theme)}>Submit expense claim</p>
                <h3 className={`text-2xl font-semibold ${playfair.className}`} style={{ color: colors.text }}>Concierge reimbursement form</h3>
              </div>
              <button
                className="rounded-full px-3 py-1 text-xs font-semibold"
                style={{ border: `1px solid ${colors.border}`, color: colors.text }}
                onClick={() => {
                  setIsModalOpen(false);
                  setSubmitted(false);
                }}
              >
                Close
              </button>
            </div>
            <form
              className="grid gap-4 md:grid-cols-2"
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
            >
              <div>
                <label className="text-xs uppercase tracking-[0.3em]" style={getMutedText(theme)}>Expense type</label>
                <select
                  value={form.type}
                  onChange={handleFormChange("type")}
                  className="mt-2 w-full rounded-2xl px-4 py-3 text-sm outline-none"
                  style={{
                    background: theme === "dark" ? "rgba(18,18,20,0.85)" : "rgba(255,255,255,0.9)",
                    border: `1px solid ${colors.border}`,
                    color: colors.text,
                  }}
                >
                  <option>Retail replenishment</option>
                  <option>Travel · Mobility</option>
                  <option>Bridal concierge</option>
                  <option>Spa consumables</option>
                </select>
              </div>
              <div>
                <label className="text-xs uppercase tracking-[0.3em]" style={getMutedText(theme)}>Amount</label>
                <input
                  required
                  value={form.amount}
                  onChange={handleFormChange("amount")}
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
                <label className="text-xs uppercase tracking-[0.3em]" style={getMutedText(theme)}>Date</label>
                <input
                  required
                  value={form.date}
                  onChange={handleFormChange("date")}
                  type="date"
                  className="mt-2 w-full rounded-2xl px-4 py-3 text-sm outline-none"
                  style={{
                    background: theme === "dark" ? "rgba(18,18,20,0.85)" : "rgba(255,255,255,0.9)",
                    border: `1px solid ${colors.border}`,
                    color: colors.text,
                  }}
                />
              </div>
              <div>
                <label className="text-xs uppercase tracking-[0.3em]" style={getMutedText(theme)}>Cost center</label>
                <input
                  required
                  value={form.costCenter}
                  onChange={handleFormChange("costCenter")}
                  type="text"
                  placeholder="e.g. Bandra Flagship"
                  className="mt-2 w-full rounded-2xl px-4 py-3 text-sm outline-none"
                  style={{
                    background: theme === "dark" ? "rgba(18,18,20,0.85)" : "rgba(255,255,255,0.9)",
                    border: `1px solid ${colors.border}`,
                    color: colors.text,
                  }}
                />
              </div>
              <div className="md:col-span-2">
                <label className="text-xs uppercase tracking-[0.3em]" style={getMutedText(theme)}>Reason</label>
                <textarea
                  required
                  value={form.reason}
                  onChange={handleFormChange("reason")}
                  rows={3}
                  placeholder="Describe the spend..."
                  className="mt-2 w-full rounded-2xl px-4 py-3 text-sm outline-none"
                  style={{
                    background: theme === "dark" ? "rgba(18,18,20,0.85)" : "rgba(255,255,255,0.9)",
                    border: `1px solid ${colors.border}`,
                    color: colors.text,
                  }}
                />
              </div>
              <div className="md:col-span-2">
                <label className="text-xs uppercase tracking-[0.3em]" style={getMutedText(theme)}>Receipt Upload</label>
                <div className="mt-2 flex flex-col items-center justify-center rounded-2xl border border-dashed px-4 py-8 text-center" style={{ borderColor: colors.border }}>
                  <UploadCloud className="h-8 w-8" style={{ color: colors.gold }} />
                  <p className="mt-2 text-sm" style={{ color: colors.text }}>Drop files or click to browse</p>
                  <p className="text-xs" style={getMutedText(theme)}>PDF · JPG · PNG · Max 10MB</p>
                  <input type="file" className="mt-3 text-xs" />
                </div>
              </div>
              <div className="md:col-span-2 flex flex-col gap-3 md:flex-row">
                <button type="submit" className="w-full rounded-full px-5 py-3 text-sm font-semibold" style={{ background: colors.gold, color: theme === "dark" ? "#0C0C0E" : "#1F140C" }}>
                  Submit Expense
                </button>
                <button type="button" className="w-full rounded-full px-5 py-3 text-sm font-semibold" style={getGoldButton(theme)}>
                  Save Draft
                </button>
              </div>
            </form>
            {submitted && (
              <div
                className="rounded-2xl border px-4 py-3 text-sm"
                style={{
                  borderColor: `${colors.gold}80`,
                  background: theme === "dark" ? `${colors.gold}20` : `${colors.gold}15`,
                  color: colors.gold,
                }}
              >
                Claim captured. Finance BOT will validate receipts and notify you within 4 hours.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
