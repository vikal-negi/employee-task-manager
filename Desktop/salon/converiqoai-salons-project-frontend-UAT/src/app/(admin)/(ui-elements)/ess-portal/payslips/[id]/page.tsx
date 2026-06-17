"use client";

import React from "react";
import { useAuth } from "@/hooks/useAuth";
import { useTheme } from "@/context/ThemeContext";
import DashboardHeader from "@/components/header/DashboardHeader";
import { getBackgroundStyle, getGlamourColors, getGlassCard, getMutedText, playfair, inter } from "@/utils/glamourTheme";
import { FileText } from "lucide-react";

const samplePayslip = {
  id: "PAY-7801",
  stylist: "Avni Rao",
  period: "Jan 2025",
  gross: "₹1,80,000",
  bonus: "₹22,000",
  deductions: "₹8,500",
  net: "₹1,93,500",
};

export default function PayslipDetailPage() {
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
          title={`Payslip ${samplePayslip.id}`}
          subtitle={`${samplePayslip.period} • ${samplePayslip.stylist}`}
          icon={FileText}
          breadcrumbs={[{ label: 'Home', href: '/Home' }, { label: 'ESS Portal' }, { label: 'Payslips' }, { label: samplePayslip.id }]}
        />

        <div className="rounded-3xl border p-8 shadow-2xl" style={{ ...getGlassCard(theme), borderColor: colors.border }}>
          <div className={`mt-6 space-y-3 text-sm ${inter.className}`} style={{ ...getMutedText(theme) }}>
            <p>Gross earnings: <span className="font-semibold" style={{ color: colors.text }}>{samplePayslip.gross}</span></p>
            <p>Bonus: <span className="font-semibold" style={{ color: colors.text }}>{samplePayslip.bonus}</span></p>
            <p>Deductions: <span className="font-semibold" style={{ color: colors.text }}>{samplePayslip.deductions}</span></p>
            <p className={`text-lg font-semibold ${playfair.className}`} style={{ color: colors.gold }}>Net payable: {samplePayslip.net}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
