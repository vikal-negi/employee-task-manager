'use client';

import React, { useMemo, useState } from "react";
import { format } from "date-fns";
import { useTheme } from "@/context/ThemeContext";
import {
  getGlamourColors,
  getGlassCard,
  getGoldButton,
  getIconWrapper,
  getMutedText,
  playfair,
  inter,
} from "@/utils/glamourTheme";
import {
  BadgeCheck,
  Banknote,
  CalendarCheck2,
  Download,
  ShieldCheck,
  WalletCards,
} from "lucide-react";

type PayslipRecord = {
  month: string;
  net: string;
  deductions: string;
  incentives: string;
  payoutDate: string;
  status: "Released" | "Processing";
  highlights: string[];
};

const payslipRecords: PayslipRecord[] = [
  {
    month: "November 2025",
    net: "₹1,22,840",
    deductions: "₹12,420",
    incentives: "₹18,500",
    payoutDate: "24 Nov 2025 · 09:30 AM",
    status: "Released",
    highlights: [
      "Tier-A service commission · +18%",
      "Leave encashment credited",
    ],
  },
  {
    month: "October 2025",
    net: "₹1,17,560",
    deductions: "₹11,980",
    incentives: "₹16,200",
    payoutDate: "24 Oct 2025 · 09:15 AM",
    status: "Released",
    highlights: ["Retail booster payout", "Night differentials cleared"],
  },
  {
    month: "September 2025",
    net: "₹1,08,940",
    deductions: "₹10,640",
    incentives: "₹14,050",
    payoutDate: "23 Sep 2025 · 05:45 PM",
    status: "Released",
    highlights: ["Manager override on leave", "Tax regime: New"],
  },
];

const paymentMethods = [
  {
    title: "Primary Account",
    bank: "Kotak Mahindra · Ending 9482",
    status: "Verified · Salon Payroll Ops",
    payoutMode: "Instant NEFT",
  },
  {
    title: "Backup Account",
    bank: "HDFC Bank · Ending 6351",
    status: "On hold · Awaiting manager approval",
    payoutMode: "Manual verification",
  },
];

const PayslipsComponent = () => {
  const { theme } = useTheme();
  const colors = getGlamourColors(theme);
  const [selectedMonth, setSelectedMonth] = useState(payslipRecords[0].month);

  const selectedRecord = useMemo(
    () => payslipRecords.find((record) => record.month === selectedMonth) ?? payslipRecords[0],
    [selectedMonth],
  );

  return (
    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <section className="rounded-[32px] border p-6 lg:p-8 shadow-2xl space-y-6" style={{ ...getGlassCard(theme), borderColor: colors.border }}>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className={`text-xs uppercase tracking-[0.3em] ${inter.className}`} style={getMutedText(theme)}>Payroll Overview</p>
            <h1 className={`text-3xl font-semibold ${playfair.className}`} style={{ color: colors.text }}>
              Secure salary & payslip workspace
            </h1>
            <p className={`text-sm mt-2 ${inter.className}`} style={getMutedText(theme)}>
              Premium-ready view of Glamour net salary, incentives, deductions, and payout governance.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <select
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className="rounded-2xl px-4 py-2 text-sm outline-none"
              style={{
                background: theme === "dark" ? "rgba(18,18,20,0.85)" : "rgba(255,255,255,0.9)",
                border: `1px solid ${colors.border}`,
                color: colors.text,
              }}
            >
              {payslipRecords.map((record) => (
                <option key={record.month}>{record.month}</option>
              ))}
            </select>
            <button
              className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold"
              style={getGoldButton(theme)}
            >
              <Download className="h-4 w-4" />
              Download PDF
            </button>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-4">
          <div className="rounded-2xl border p-4" style={{ ...getGlassCard(theme), borderColor: colors.border }}>
            <p className={`text-xs uppercase tracking-[0.3em] ${inter.className}`} style={getMutedText(theme)}>Net Salary</p>
            <p className={`mt-2 text-2xl font-semibold ${inter.className}`} style={{ color: colors.text }}>{selectedRecord.net}</p>
            <p className="text-xs" style={getMutedText(theme)}>{selectedRecord.month}</p>
          </div>
          <div className="rounded-2xl border p-4" style={{ ...getGlassCard(theme), borderColor: colors.border }}>
            <p className={`text-xs uppercase tracking-[0.3em] ${inter.className}`} style={getMutedText(theme)}>Deductions</p>
            <p className={`mt-2 text-2xl font-semibold ${inter.className}`} style={{ color: colors.text }}>{selectedRecord.deductions}</p>
            <p className="text-xs" style={getMutedText(theme)}>PF · ESIC · Tax</p>
          </div>
          <div className="rounded-2xl border p-4" style={{ ...getGlassCard(theme), borderColor: colors.border }}>
            <p className={`text-xs uppercase tracking-[0.3em] ${inter.className}`} style={getMutedText(theme)}>Incentives</p>
            <p className={`mt-2 text-2xl font-semibold ${inter.className}`} style={{ color: colors.text }}>{selectedRecord.incentives}</p>
            <p className="text-xs" style={getMutedText(theme)}>Services · Retail · Bonus</p>
          </div>
          <div className="rounded-2xl border p-4" style={{ ...getGlassCard(theme), borderColor: colors.border }}>
            <p className={`text-xs uppercase tracking-[0.3em] ${inter.className}`} style={getMutedText(theme)}>Payout Date</p>
            <p className={`mt-2 text-lg font-semibold ${inter.className}`} style={{ color: colors.text }}>{selectedRecord.payoutDate}</p>
            <p className="text-xs" style={getMutedText(theme)}>Status · {selectedRecord.status}</p>
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <div className="rounded-[32px] border p-6 shadow-2xl" style={{ ...getGlassCard(theme), borderColor: colors.border }}>
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b" style={{ borderColor: colors.border }}>
            <div className="flex items-center gap-3">
              <div className="rounded-2xl p-3" style={getIconWrapper(theme)}>
                <CalendarCheck2 className="h-5 w-5" style={{ color: colors.gold }} />
              </div>
              <div>
                <p className={`text-xs uppercase tracking-[0.3em] ${inter.className}`} style={getMutedText(theme)}>Payslip History</p>
                <h3 className={`text-2xl font-semibold ${inter.className}`} style={{ color: colors.text }}>Secure ledger</h3>
              </div>
            </div>
            <button className="rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em]" style={getGoldButton(theme)}>
              Trigger Re-check
            </button>
          </div>

          <div className="mt-4 space-y-3">
            {payslipRecords.map((record) => (
              <button
                key={record.month}
                onClick={() => setSelectedMonth(record.month)}
                className="w-full rounded-3xl border p-5 text-left transition-all hover:-translate-y-0.5"
                style={{
                  borderColor: selectedMonth === record.month ? colors.gold : colors.border,
                  background: selectedMonth === record.month
                    ? theme === "dark" ? "rgba(212,175,55,0.12)" : "rgba(212,175,55,0.15)"
                    : theme === "dark" ? "rgba(255,255,255,0.02)" : "rgba(255,255,255,0.85)",
                  color: colors.text,
                }}
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-base font-semibold">{record.month}</p>
                    <p className="text-xs" style={getMutedText(theme)}>{record.payoutDate}</p>
                  </div>
                  <span
                    className="rounded-full px-3 py-1 text-xs font-semibold"
                    style={{
                      background: record.status === "Released" ? "rgba(34,197,94,0.15)" : "rgba(234,179,8,0.15)",
                      color: record.status === "Released" ? "#22c55e" : "#eab308",
                      border: `1px solid ${record.status === "Released" ? "rgba(34,197,94,0.35)" : "rgba(234,179,8,0.35)"}`,
                    }}
                  >
                    {record.status}
                  </span>
                </div>
                <p className={`mt-3 text-2xl font-semibold ${inter.className}`}>{record.net}</p>
                <ul className="mt-3 space-y-1 text-sm" style={getMutedText(theme)}>
                  {record.highlights.map((line) => (
                    <li key={line}>• {line}</li>
                  ))}
                </ul>
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-[32px] border p-6 shadow-2xl space-y-5" style={{ ...getGlassCard(theme), borderColor: colors.border }}>
            <div className="flex items-center gap-3">
              <div className="rounded-2xl p-3" style={getIconWrapper(theme)}>
                <WalletCards className="h-5 w-5" style={{ color: colors.gold }} />
              </div>
              <div>
                <p className={`text-xs uppercase tracking-[0.3em] ${inter.className}`} style={getMutedText(theme)}>Digital Payslip</p>
                <h3 className={`text-xl font-semibold ${inter.className}`} style={{ color: colors.text }}>{selectedRecord.month}</h3>
              </div>
            </div>
            <div className="rounded-[28px] border p-6" style={{ borderColor: colors.border, background: theme === "dark" ? "rgba(12,12,14,0.85)" : "rgba(0,0,0,0.03)" }}>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className={`text-xs uppercase tracking-[0.3em] ${inter.className}`} style={{ color: colors.gold }}>Net amount</p>
                  <p className={`text-3xl font-semibold ${inter.className}`} style={{ color: colors.text }}>{selectedRecord.net}</p>
                </div>
                <BadgeCheck className="h-10 w-10" style={{ color: colors.gold }} />
              </div>
              <div className="mt-4 rounded-2xl border px-4 py-3 text-sm" style={{ borderColor: colors.border, color: colors.text }}>
                Release window · {selectedRecord.payoutDate}
              </div>
              <div className="mt-4 grid gap-4 md:grid-cols-2 text-sm" style={{ color: colors.text }}>
                <div>
                  <p className="text-xs uppercase tracking-[0.3em]" style={getMutedText(theme)}>Payout type</p>
                  <p className="font-semibold">Salon payroll · Direct deposit</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.3em]" style={getMutedText(theme)}>Approver chain</p>
                  <p className="font-semibold">Ops manager · Payroll BOT</p>
                </div>
              </div>
              <button
                className="mt-5 w-full rounded-full px-5 py-3 text-sm font-semibold"
                style={{
                  background: colors.gold,
                  color: theme === "dark" ? "#0C0C0E" : "#1F140C",
                }}
              >
                Download secure PDF
              </button>
            </div>
          </div>

          <div className="rounded-[32px] border p-6 shadow-2xl space-y-4" style={{ ...getGlassCard(theme), borderColor: colors.border }}>
            <div className="flex items-center gap-3">
              <div className="rounded-2xl p-3" style={getIconWrapper(theme)}>
                <Banknote className="h-5 w-5" style={{ color: colors.gold }} />
              </div>
              <div>
                <p className={`text-xs uppercase tracking-[0.3em] ${inter.className}`} style={getMutedText(theme)}>Payment Methods</p>
                <h3 className={`text-xl font-semibold ${inter.className}`} style={{ color: colors.text }}>Bank detail governance</h3>
              </div>
            </div>
            <div className="space-y-3">
              {paymentMethods.map((method) => (
                <div key={method.bank} className="rounded-2xl border p-4" style={{ borderColor: colors.border }}>
                  <p className={`text-xs uppercase tracking-[0.3em] ${inter.className}`} style={getMutedText(theme)}>{method.title}</p>
                  <p className="text-sm font-semibold" style={{ color: colors.text }}>{method.bank}</p>
                  <p className="text-xs" style={getMutedText(theme)}>{method.status}</p>
                  <p className="text-xs mt-1" style={getMutedText(theme)}>Mode · {method.payoutMode}</p>
                </div>
              ))}
            </div>
            <button className="w-full rounded-full px-4 py-2 text-sm font-semibold" style={getGoldButton(theme)}>
              Update payout preference
            </button>
          </div>

          <div className="rounded-[32px] border p-6 shadow-2xl space-y-4" style={{ ...getGlassCard(theme), borderColor: colors.border }}>
            <div className="flex items-center gap-3">
              <div className="rounded-2xl p-3" style={getIconWrapper(theme)}>
                <ShieldCheck className="h-5 w-5" style={{ color: colors.gold }} />
              </div>
              <div>
                <p className={`text-xs uppercase tracking-[0.3em] ${inter.className}`} style={getMutedText(theme)}>Compliance Notes</p>
                <h3 className={`text-xl font-semibold ${inter.className}`} style={{ color: colors.text }}>Audit ready</h3>
              </div>
            </div>
            <div className="space-y-3 text-sm" style={getMutedText(theme)}>
              <p>• BOT sync completed {format(new Date(), "dd MMM yyyy · hh:mm a")} · payroll data encrypted.</p>
              <p>• Variable payout variance within ±2% of target slab.</p>
              <p>• Backup account verification pending manager sign-off.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PayslipsComponent;


















