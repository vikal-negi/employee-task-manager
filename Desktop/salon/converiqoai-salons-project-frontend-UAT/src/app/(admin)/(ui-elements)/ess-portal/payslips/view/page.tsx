"use client";

import React from "react";
import { useAuth } from "@/hooks/useAuth";
import { useTheme } from "@/context/ThemeContext";
import DashboardHeader from "@/components/header/DashboardHeader";
import { getBackgroundStyle, getGlamourColors, getGlassCard, getMutedText, playfair, inter } from "@/utils/glamourTheme";
import { FileText } from "lucide-react";

const payslips = [
  { id: "PAY-7801", stylist: "Avni Rao", period: "Jan 2025", net: "₹1.93L" },
  { id: "PAY-7802", stylist: "Neeraj Menon", period: "Jan 2025", net: "₹1.48L" },
  { id: "PAY-7803", stylist: "Ishani Kapoor", period: "Jan 2025", net: "₹2.10L" },
];

export default function PayslipListPage() {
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
          title="Payslip Archive"
          subtitle="View all your payslips and payment history."
          icon={FileText}
          breadcrumbs={[{ label: 'Home', href: '/Home' }, { label: 'ESS Portal' }, { label: 'Payslips' }, { label: 'View' }]}
        />

        <div className="rounded-3xl border p-6 shadow-lg" style={{ ...getGlassCard(theme), borderColor: colors.border }}>
          {payslips.map((ps, idx) => (
            <div 
              key={ps.id} 
              className={`flex items-center justify-between border-b py-4 last:border-b-0 ${inter.className}`}
              style={{ 
                borderColor: idx < payslips.length - 1 ? colors.border : "transparent",
              }}
            >
              <div>
                <p className="font-semibold" style={{ color: colors.text }}>{ps.id}</p>
                <p className={`text-sm ${inter.className}`} style={{ ...getMutedText(theme) }}>{ps.stylist} • {ps.period}</p>
              </div>
              <p className={`text-lg font-semibold ${playfair.className}`} style={{ color: colors.gold }}>{ps.net}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
