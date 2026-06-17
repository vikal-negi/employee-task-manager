"use client";

import React, { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useTheme } from "@/context/ThemeContext";
import DashboardHeader from "@/components/header/DashboardHeader";
import { getBackgroundStyle, getGlamourColors, getGlassCard, getGoldButton, inter } from "@/utils/glamourTheme";
import { ReceiptText } from "lucide-react";

const categories = ["Retail Refill", "Mobility Pop-up", "Training", "Wellness"];

export default function SubmitExpensePage() {
  const { isLoading } = useAuth();
  const { theme } = useTheme();
  const colors = getGlamourColors(theme);
  const [form, setForm] = useState({ stylist: "", amount: "", category: categories[0], notes: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (key: keyof typeof form, value: string) => setForm((prev) => ({ ...prev, [key]: value }));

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
          title="Expense Form"
          subtitle="Submit your expense claim for approval."
          icon={ReceiptText}
          breadcrumbs={[{ label: 'Home', href: '/Home' }, { label: 'ESS Portal' }, { label: 'Expenses' }, { label: 'Submit' }]}
        />

        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSubmitted(true);
          }}
          className="space-y-5 rounded-3xl border p-8 shadow-2xl"
          style={{ ...getGlassCard(theme), borderColor: colors.border }}
        >
          <label className={`space-y-2 text-sm font-semibold ${inter.className}`} style={{ color: colors.text }}>
            Stylist / Pod
            <input
              required
              value={form.stylist}
              onChange={(e) => handleChange("stylist", e.target.value)}
              className="w-full rounded-2xl border px-4 py-3 outline-none transition"
              style={{
                borderColor: colors.border,
                background: theme === "dark" ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.02)",
                color: colors.text,
              }}
              onFocus={(e) => {
                e.target.style.borderColor = colors.gold;
                e.target.style.boxShadow = `0 0 0 2px ${colors.gold}40`;
              }}
              onBlur={(e) => {
                e.target.style.borderColor = colors.border;
                e.target.style.boxShadow = "none";
              }}
              placeholder="Avni Rao"
            />
          </label>

          <div className="grid gap-6 sm:grid-cols-2">
            <label className={`space-y-2 text-sm font-semibold ${inter.className}`} style={{ color: colors.text }}>
              Amount (₹)
              <input
                required
                type="number"
                value={form.amount}
                onChange={(e) => handleChange("amount", e.target.value)}
                className="w-full rounded-2xl border px-4 py-3 outline-none transition"
                style={{
                  borderColor: colors.border,
                  background: theme === "dark" ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.02)",
                  color: colors.text,
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = colors.gold;
                  e.target.style.boxShadow = `0 0 0 2px ${colors.gold}40`;
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = colors.border;
                  e.target.style.boxShadow = "none";
                }}
                placeholder="12000"
              />
            </label>
            <label className={`space-y-2 text-sm font-semibold ${inter.className}`} style={{ color: colors.text }}>
              Category
              <select
                value={form.category}
                onChange={(e) => handleChange("category", e.target.value)}
                className="w-full rounded-2xl border px-4 py-3 outline-none transition"
                style={{
                  borderColor: colors.border,
                  background: theme === "dark" ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.02)",
                  color: colors.text,
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = colors.gold;
                  e.target.style.boxShadow = `0 0 0 2px ${colors.gold}40`;
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = colors.border;
                  e.target.style.boxShadow = "none";
                }}
              >
                {categories.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </label>
          </div>

          <label className={`space-y-2 text-sm font-semibold ${inter.className}`} style={{ color: colors.text }}>
            Notes / justification
            <textarea
              rows={4}
              value={form.notes}
              onChange={(e) => handleChange("notes", e.target.value)}
              className="w-full rounded-2xl border px-4 py-3 outline-none transition"
              style={{
                borderColor: colors.border,
                background: theme === "dark" ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.02)",
                color: colors.text,
              }}
              onFocus={(e) => {
                e.target.style.borderColor = colors.gold;
                e.target.style.boxShadow = `0 0 0 2px ${colors.gold}40`;
              }}
              onBlur={(e) => {
                e.target.style.borderColor = colors.border;
                e.target.style.boxShadow = "none";
              }}
              placeholder="Retail restock for balayage promo."
            />
          </label>

          <button 
            type="submit" 
            className="w-full rounded-full py-3 text-sm font-semibold text-white shadow-lg transition hover:scale-105"
            style={getGoldButton(theme)}
          >
            Submit expense
          </button>
        </form>

        {submitted && (
          <div 
            className="mt-6 rounded-2xl border px-4 py-3 text-sm"
            style={{
              borderColor: `${colors.gold}80`,
              background: theme === "dark" ? `${colors.gold}20` : `${colors.gold}15`,
              color: colors.gold,
            }}
          >
            Claim recorded. Finance desk notified for approval.
          </div>
        )}
      </div>
    </div>
  );
}
