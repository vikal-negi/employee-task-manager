"use client";

import React from 'react';
import { useTheme } from '@/context/ThemeContext';
import DashboardHeader from '@/components/header/DashboardHeader';
import { getBackgroundStyle } from '@/utils/glamourTheme';
import PayslipsComponent from '@/components/ess-portal/payslips/PayslipsComponent';
import { FileText } from 'lucide-react';

export default function PayslipsPage() {
  const { theme } = useTheme();

  return (
    <div className="relative min-h-screen overflow-hidden" style={getBackgroundStyle(theme)}>
      <div className="relative z-10 w-full p-4 sm:p-6 lg:p-8 space-y-8">
        <DashboardHeader
          title="Salary & Payslips"
          subtitle="Secure, professional payout experience with champagne-gold clarity."
          icon={FileText}
          breadcrumbs={[{ label: 'Home', href: '/Home' }, { label: 'ESS Portal' }, { label: 'Payslips' }]}
        />
        <PayslipsComponent />
      </div>
    </div>
  );
}
