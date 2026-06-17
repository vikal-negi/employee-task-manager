"use client";

import React, { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useTheme } from "@/context/ThemeContext";
import DashboardHeader from "@/components/header/DashboardHeader";
import { getBackgroundStyle, getGlamourColors, getGlassCard, getGoldButton, inter } from "@/utils/glamourTheme";
import { FileText } from "lucide-react";

export default function CreatePayslipPage() {
  const { isLoading } = useAuth();
  const { theme } = useTheme();
  const colors = getGlamourColors(theme);
  const [form, setForm] = useState({ stylist: "", period: "", gross: "", bonus: "" });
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

  const inputStyle = {
    borderColor: colors.border,
    background: theme === "dark" ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.02)",
    color: colors.text,
  };

  return (
    <div className="relative min-h-screen overflow-hidden" style={getBackgroundStyle(theme)}>
      <div className="relative z-10 w-full p-4 sm:p-6 lg:p-8 space-y-8">
        <DashboardHeader
          title="New Payslip"
          subtitle="For stylists under incentive pods."
          icon={FileText}
          breadcrumbs={[{ label: 'Home', href: '/Home' }, { label: 'ESS Portal' }, { label: 'Payslips' }, { label: 'Create' }]}
        />

        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSubmitted(true);
          }}
          className="mt-6 space-y-5 rounded-3xl border p-8 shadow-2xl"
          style={{ ...getGlassCard(theme), borderColor: colors.border }}
        >
          <label className={`space-y-2 text-sm font-semibold ${inter.className}`} style={{ color: colors.text }}>
            Stylist
            <input
              required
              value={form.stylist}
              onChange={(e) => handleChange("stylist", e.target.value)}
              className="w-full rounded-2xl border px-4 py-3 outline-none transition"
              style={inputStyle}
              onFocus={(e) => {
                e.target.style.borderColor = colors.gold;
                e.target.style.boxShadow = `0 0 0 2px ${colors.gold}40`;
              }}
              onBlur={(e) => {
                e.target.style.borderColor = colors.border;
                e.target.style.boxShadow = "none";
              }}
            />
          </label>

          <label className={`space-y-2 text-sm font-semibold ${inter.className}`} style={{ color: colors.text }}>
            Period
            <input
              type="month"
              required
              value={form.period}
              onChange={(e) => handleChange("period", e.target.value)}
              className="w-full rounded-2xl border px-4 py-3 outline-none transition"
              style={inputStyle}
              onFocus={(e) => {
                e.target.style.borderColor = colors.gold;
                e.target.style.boxShadow = `0 0 0 2px ${colors.gold}40`;
              }}
              onBlur={(e) => {
                e.target.style.borderColor = colors.border;
                e.target.style.boxShadow = "none";
              }}
            />
          </label>

          <div className="grid gap-6 sm:grid-cols-2">
            <label className={`space-y-2 text-sm font-semibold ${inter.className}`} style={{ color: colors.text }}>
              Gross (₹)
              <input
                type="number"
                required
                value={form.gross}
                onChange={(e) => handleChange("gross", e.target.value)}
                className="w-full rounded-2xl border px-4 py-3 outline-none transition"
                style={inputStyle}
                onFocus={(e) => {
                  e.target.style.borderColor = colors.gold;
                  e.target.style.boxShadow = `0 0 0 2px ${colors.gold}40`;
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = colors.border;
                  e.target.style.boxShadow = "none";
                }}
              />
            </label>
            <label className={`space-y-2 text-sm font-semibold ${inter.className}`} style={{ color: colors.text }}>
              Bonus (₹)
              <input
                type="number"
                value={form.bonus}
                onChange={(e) => handleChange("bonus", e.target.value)}
                className="w-full rounded-2xl border px-4 py-3 outline-none transition"
                style={inputStyle}
                onFocus={(e) => {
                  e.target.style.borderColor = colors.gold;
                  e.target.style.boxShadow = `0 0 0 2px ${colors.gold}40`;
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = colors.border;
                  e.target.style.boxShadow = "none";
                }}
              />
            </label>
          </div>

          <button 
            type="submit" 
            className="w-full rounded-full py-3 text-sm font-semibold text-white shadow-lg transition hover:scale-105"
            style={getGoldButton(theme)}
          >
            Save draft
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
            Payslip draft created. Review under Finance &gt; Payouts.
          </div>
        )}
      </div>
    </div>
  );
}
