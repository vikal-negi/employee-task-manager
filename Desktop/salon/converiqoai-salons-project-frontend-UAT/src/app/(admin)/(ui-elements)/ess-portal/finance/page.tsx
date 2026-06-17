"use client";

import React from "react";
import { useAuth } from "@/hooks/useAuth";
import { useRouter } from "next/navigation";
import { useTheme } from "@/context/ThemeContext";
import DashboardHeader from "@/components/header/DashboardHeader";
import { getBackgroundStyle, getGlamourColors, getGlassCard, getMutedText, getGoldButton, playfair, inter } from "@/utils/glamourTheme";
import { Wallet, TrendingUp, AlertTriangle } from "lucide-react";

const financeSignals = [
  { label: "Payouts queued", value: "₹38.2L" },
  { label: "Expense approvals", value: 27 },
  { label: "Escalations", value: 3 },
];

export default function EssPortalFinancePage() {
  const { isLoading } = useAuth();
  const router = useRouter();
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
          title="Salon Finance Hub"
          subtitle="Monitor cash flow, payouts, and escalations for every salon pod."
          icon={Wallet}
          breadcrumbs={[{ label: 'Home', href: '/Home' }, { label: 'ESS Portal' }, { label: 'Finance' }]}
          actions={(
            <button
              onClick={() => router.push("/ess-portal/finance/payslip/create")}
              className="rounded-full px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:scale-105"
              style={getGoldButton(theme)}
            >
              Create payslip
            </button>
          )}
        />

        <section className="grid gap-6 sm:grid-cols-3">
          {financeSignals.map((signal) => (
            <div
              key={signal.label}
              className="rounded-3xl border p-6 shadow-lg"
              style={{ ...getGlassCard(theme), borderColor: colors.border }}
            >
              <p className={`text-xs uppercase tracking-[0.3em] ${inter.className}`} style={{ ...getMutedText(theme) }}>{signal.label}</p>
              <p className={`mt-2 text-3xl font-semibold ${inter.className}`} style={{ color: colors.gold }}>{signal.value}</p>
            </div>
          ))}
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border p-6 shadow-lg" style={{ ...getGlassCard(theme), borderColor: colors.border }}>
            <div className="flex items-center gap-3">
              <Wallet className="h-5 w-5" style={{ color: colors.gold }} />
              <div>
                <p className={`text-xs uppercase tracking-[0.3em] ${inter.className}`} style={{ ...getMutedText(theme) }}>Highlights</p>
                <h2 className={`text-2xl font-semibold ${inter.className}`} style={{ color: colors.text }}>Cash position</h2>
              </div>
            </div>
            <p className={`mt-4 text-sm ${inter.className}`} style={{ ...getMutedText(theme) }}>
              Membership wallets hold ₹12.4L; vendor payouts scheduled for Friday. Suggest unlocking ₹4L from corporate float to power the bridal promo.
            </p>
          </div>

          <div className="rounded-3xl border p-6 shadow-lg" style={{ ...getGlassCard(theme), borderColor: colors.border }}>
            <div className="flex items-center gap-3">
              <TrendingUp className="h-5 w-5" style={{ color: colors.gold }} />
              <div>
                <p className={`text-xs uppercase tracking-[0.3em] ${inter.className}`} style={{ ...getMutedText(theme) }}>Growth</p>
                <h2 className={`text-2xl font-semibold ${inter.className}`} style={{ color: colors.text }}>Revenue notes</h2>
              </div>
            </div>
            <ul className={`mt-4 space-y-3 text-sm ${inter.className}`} style={{ ...getMutedText(theme) }}>
              <li>• Balayage & gloss kits added ₹6.2L incremental revenue WoW.</li>
              <li>• Spa hydro chairs ROI at 14 weeks for Powai lab.</li>
              <li>• Mobility pop-ups need cost compression before next sprint.</li>
            </ul>
          </div>
        </section>

        <section className="rounded-3xl border p-6 shadow-lg" style={{ ...getGlassCard(theme), borderColor: colors.border }}>
          <div className="flex items-center gap-3">
            <AlertTriangle className="h-5 w-5" style={{ color: colors.iconGold }} />
            <div>
              <p className={`text-xs uppercase tracking-[0.3em] ${inter.className}`} style={{ ...getMutedText(theme) }}>Escalations</p>
              <h2 className={`text-2xl font-semibold ${inter.className}`} style={{ color: colors.text }}>Action items</h2>
            </div>
          </div>
          <div className={`mt-4 space-y-3 text-sm ${inter.className}`} style={{ ...getMutedText(theme) }}>
            <p>• Punjabi Bagh bridal lab beverage budget exceeded cap by 8%.</p>
            <p>• Corporate pop-up reimbursements pending invoice upload.</p>
            <p>• Request finance approval for international bridal travel kit.</p>
          </div>
        </section>
      </div>
    </div>
  );
}
