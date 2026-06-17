'use client';

import React from 'react'; // Explicitly import React
import {
  Users,
  Calendar,
  DollarSign,
  TrendingUp,
  Clock,
  Activity,
  MessageSquare,
  Scissors
} from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import { getGlamourColors, getGlassCard, getLabelText, getMutedText } from '@/utils/glamourTheme';
import { DashboardCardGrid, DashboardCardItem } from '@/components/DashboardCard/DashboardCard';
import BarChartOne from '@/components/charts/bar/BarChartOne';
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow
} from '@/components/ui/table';
import { useAuth } from '@/hooks/useAuth';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';

// Import Role-Based Dashboards
import CustomerDashboardPage from '../customer-self-service/dashboard/page';
import ESSPortalPage from '../(ui-elements)/ess-portal/page';

// Import the hook
import { useDashboardData } from '@/hooks/useDashboardData';

// ----------------------------------------------------------------------
// Admin View Component (The original dashboard content)
// ----------------------------------------------------------------------
const AdminDashboardContent = () => {
  const { theme } = useTheme();
  const colors = getGlamourColors(theme);
  const router = useRouter();
  const [currentDate, setCurrentDate] = React.useState('');

  // Fetch real data from the backend
  const {
    metrics,
    pipelineTrends,
    loading: metricsLoading,
    recentBookings,
    dashboardCards,
    adminSetupCards,
    dashboardConfigLoading,
    isCardEnabled,
  } = useDashboardData();

  React.useEffect(() => {
    setCurrentDate(new Date().toLocaleDateString());
  }, []);

  // Safe value helper: prevents layout shift from null/undefined/malformed
  const safeValue = (val: unknown, fallback: string | number = '—'): string | number => {
    if (val === null || val === undefined || val === '') return fallback;
    if (typeof val === 'string' && val.length > 100) return val.slice(0, 97) + '…';
    return val as string | number;
  };

  // 1. Stats Data (Mapped to Real Backend Data)
  const statsItems: DashboardCardItem[] = [
    {
      label: "Total Leads",
      count: metricsLoading ? 0 : safeValue(metrics.totalLeads, 0) as number,
      icon: <Users />,
      cardClassName: "border-l-4 border-l-brand-400",
      card_id: 'lead_volume'
    },
    {
      label: "Bookings (Converted)",
      count: metricsLoading ? 0 : safeValue(metrics.convertedLeads, 0) as number,
      icon: <Calendar />,
      cardClassName: "border-l-4 border-l-brand-500",
      card_id: 'conversion_funnel'
    },
    {
      label: "Pending Leads",
      count: metricsLoading ? 0 : safeValue(metrics.pendingLeads, 0) as number,
      icon: <Clock />,
      cardClassName: "border-l-4 border-l-brand-300",
      card_id: 'lead_volume'
    },
    {
      label: "Total Revenue",
      count: metricsLoading || !metrics.totalRevenue ? 0 : safeValue(metrics.totalRevenue, 0) as number,
      icon: <DollarSign />,
      cardClassName: "border-l-4 border-l-brand-600",
      card_id: 'conversion_funnel'
    },
  ];
  const showLeadVolumeModule = isCardEnabled('lead_volume');
  const showFunnelModule = isCardEnabled('conversion_funnel');
  const showAnyConfiguredModule = dashboardCards.length > 0;

  // 2. Chart Data (Mapped to Real Trends Backend Data)
  const revenueData = React.useMemo(() => {
    if (metricsLoading || !pipelineTrends || pipelineTrends.length === 0) {
      // Fallback/Loading state (or keep empty/minimal)
      return [
        { label: 'Jan', value: 0, color: '#D4AF37' },
        { label: 'Feb', value: 0, color: '#D4AF37' },
        { label: 'Mar', value: 0, color: '#D4AF37' },
        { label: 'Apr', value: 0, color: '#D4AF37' },
        { label: 'May', value: 0, color: '#D4AF37' },
        { label: 'Jun', value: 0, color: '#D4AF37' }
      ];
    }

    // Map the daily trends to the chart format
    // backend returns [{date: '2025-01-20', value: 5, ...}]
    // We can show the last 7 days or aggregate by month if we had more data.
    // For now, let's show the daily trend as it's what the API returns.
    return pipelineTrends.map(item => ({
      label: new Date(item.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
      value: item.value,
      color: '#D4AF37'
    }));
  }, [pipelineTrends, metricsLoading]);



  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold font-heading" style={{ color: colors.text }}>
            Executive Dashboard
          </h1>
          <p className="text-sm mt-1" style={getMutedText(theme)}>
            Welcome back, here&apos;s a premium overview of your salon.
          </p>
        </div>
        <div className="flex gap-2">
          <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700 border border-green-200">
            Open for Business
          </span>
          <span className="px-3 py-1 rounded-full text-xs font-medium text-gray-600 border border-gray-200" style={{ ...getGlassCard(theme, 'soft') }}>
            {currentDate}
          </span>
        </div>
      </div>

      {/* 1. Key Metrics Cards */}
      {showAnyConfiguredModule && (
        <DashboardCardGrid items={statsItems} gridClassName="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6" />
      )}

      {!dashboardConfigLoading && !showAnyConfiguredModule && (
        <div className="rounded-2xl p-6 border border-amber-300 bg-amber-50">
          <h3 className="text-base font-semibold text-amber-900">Dashboard setup required</h3>
          <p className="text-sm text-amber-800 mt-2">
            No dashboard modules are fully configured. Enable cards with data sources in dashboard configuration.
          </p>
          {adminSetupCards.length > 0 && (
            <ul className="mt-3 text-sm text-amber-900 list-disc list-inside space-y-1">
              {adminSetupCards.map((card) => (
                <li key={card.card_id}>{card.title || card.card_id}</li>
              ))}
            </ul>
          )}
        </div>
      )}

      {/* 2. Charts & Analytics Section */}
      {(showLeadVolumeModule || showFunnelModule) && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Revenue Chart (Span 2) */}
          {showLeadVolumeModule && (
            <div className="lg:col-span-2 rounded-2xl p-6" style={getGlassCard(theme, 'default')}>
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h3 className="text-lg font-semibold font-heading" style={{ color: colors.text }}>Revenue Trends</h3>
                  <p className="text-xs" style={getMutedText(theme)}>Monthly earnings overview</p>
                </div>
                <button className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                  <Activity size={18} style={{ color: colors.iconGold }} />
                </button>
              </div>
              <BarChartOne data={revenueData} />
            </div>
          )}

          {/* Quick Actions / Notices (Span 1) */}
          <div className="rounded-2xl p-6" style={getGlassCard(theme, 'default')}>
            <h3 className="text-lg font-semibold font-heading mb-4" style={{ color: colors.text }}>Quick Actions</h3>
            <div className="space-y-3">
              {[
                { label: "Manage Stylists", icon: <Users size={18} />, color: "text-indigo-600", href: "/manage-stylists" },
                { label: "New Booking", icon: <Calendar size={18} />, color: "text-brand-500", href: "/appointment" },
                { label: "Add Customer", icon: <Users size={18} />, color: "text-brand-400", href: "/crm-leads" },
                { label: "Chat Inbox", icon: <MessageSquare size={18} />, color: "text-blue-500", href: "/inbox" },
                { label: "Service Master", icon: <Scissors size={18} />, color: "text-amber-600", href: "/services/service-master" }
              ].map((action, idx) => (
                <button
                  key={idx}
                  onClick={() => router.push(action.href)}
                  className="w-full flex items-center gap-3 p-3 rounded-xl transition-all duration-200 hover:scale-[1.02]"
                  style={{
                    backgroundColor: theme === 'dark' ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.02)',
                    border: `1px solid ${colors.border}`
                  }}
                >
                  <div className={`p-2 rounded-lg bg-white dark:bg-gray-800 shadow-sm ${action.color}`}>
                    {action.icon}
                  </div>
                  <span className="font-medium text-sm" style={{ color: colors.text }}>{action.label}</span>
                  <TrendingUp size={14} className="ml-auto opacity-50" />
                </button>
              ))}
            </div>

            <div className="mt-6 pt-6 border-t" style={{ borderColor: colors.border }}>
              <h4 className="text-sm font-medium font-heading mb-3" style={getMutedText(theme)}>System Status</h4>
              <div className="flex items-center gap-2 text-xs text-green-500">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                All Systems Operational
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 3. Recent Bookings Table */}
      <div className="rounded-2xl p-6 overflow-hidden" style={getGlassCard(theme, 'default')}>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div>
            <h3 className="text-lg font-semibold font-heading" style={{ color: colors.text }}>Recent Appointments</h3>
            <p className="text-xs" style={getMutedText(theme)}>Latest bookings and statuses</p>
          </div>
          <button
            onClick={() => router.push('/appointment')}
            className="px-4 py-2 rounded-lg text-sm font-bold transition-all hover:bg-brand-500/20 active:scale-95"
            style={{
              backgroundColor: 'rgba(201, 169, 98, 0.1)',
              color: 'var(--color-gold)'
            }}
          >
            View All
          </button>
        </div>

        <div className="overflow-x-auto">
          <Table>
            <TableHeader className="border-b" style={{ borderColor: colors.border }}>
              <TableRow>
                {['Customer', 'Service', 'Stylist', 'Date/Time', 'Status', 'Amount'].map((head) => (
                  <TableCell key={head} className="px-4 py-3 text-left text-sm font-semibold tracking-[0.04em]" style={getLabelText(theme)}>
                    {head}
                  </TableCell>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody className="divide-y" style={{ borderColor: colors.border }}>

              {metricsLoading ? (
                // Loading Skeleton
                [...Array(5)].map((_, i) => (
                  <TableRow key={i} className="border-b" style={{ borderColor: 'transparent' }}>
                    <TableCell className="px-4 py-3"><div className="h-4 w-24 bg-gray-200 dark:bg-gray-700 rounded animate-pulse" /></TableCell>
                    <TableCell className="px-4 py-3"><div className="h-4 w-20 bg-gray-200 dark:bg-gray-700 rounded animate-pulse" /></TableCell>
                    <TableCell className="px-4 py-3"><div className="h-4 w-16 bg-gray-200 dark:bg-gray-700 rounded animate-pulse" /></TableCell>
                    <TableCell className="px-4 py-3"><div className="h-4 w-32 bg-gray-200 dark:bg-gray-700 rounded animate-pulse" /></TableCell>
                    <TableCell className="px-4 py-3"><div className="h-6 w-16 bg-gray-200 dark:bg-gray-700 rounded-full animate-pulse" /></TableCell>
                    <TableCell className="px-4 py-3"><div className="h-4 w-12 bg-gray-200 dark:bg-gray-700 rounded animate-pulse" /></TableCell>
                  </TableRow>
                ))
              ) : recentBookings && recentBookings.length > 0 ? (
                recentBookings.map((booking, idx) => (
                  <TableRow
                    key={booking.id || idx}
                    className="group border-b transition-colors hover:bg-gray-50/50 dark:hover:bg-gray-800/50"
                    style={{ borderColor: theme === 'dark' ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)' }}
                  >
                    <TableCell className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center text-white text-xs font-bold">
                          {booking.customer_name ? booking.customer_name.charAt(0).toUpperCase() : "G"}
                        </div>
                        <span className="font-medium text-sm" style={{ color: colors.text }}>
                          {booking.customer_name || "Guest User"}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="px-4 py-3 text-sm" style={getMutedText(theme)}>{safeValue(booking.service, 'Appointment')}</TableCell>
                    <TableCell className="px-4 py-3 text-sm" style={getMutedText(theme)}>Any Stylist</TableCell>
                    <TableCell className="px-4 py-3 text-sm" style={getMutedText(theme)}>
                      {new Date(booking.start_time).toLocaleDateString()} {new Date(booking.start_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </TableCell>
                    <TableCell className="px-4 py-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium border ${booking.status === 'confirmed' ? 'bg-green-100 text-green-700 border-green-200' :
                        booking.status === 'pending' ? 'bg-amber-100 text-amber-700 border-amber-200' :
                          booking.status === 'cancelled' ? 'bg-red-100 text-red-700 border-red-200' :
                            'bg-gray-100 text-gray-700 border-gray-200'
                        }`}>
                        {(booking.status || 'Scheduled').toUpperCase()}
                      </span>
                    </TableCell>
                    <TableCell className="px-4 py-3 font-medium text-sm" style={{ color: colors.text }}>
                      ${booking.amount || 100}
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={6} className="px-4 py-8 text-center text-sm" style={getMutedText(theme)}>
                    No recent appointments found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </motion.div>
  );
};

// ----------------------------------------------------------------------
// Main Dashboard Controller
// ----------------------------------------------------------------------
export default function AdminDashboard() {
  const { user, isInitialized } = useAuth();

  if (!isInitialized) {
    return <div className="p-8">Loading dashboard...</div>;
  }

  const role = user?.role_id?.toLowerCase() || 'guest';

  // 1. Customer View
  // Added 'user' to this check as per your request
  if (role === 'customer' || role === 'client' || role.includes('customer') || role === 'user') {
    return <CustomerDashboardPage />;
  }

  // 2. Employee View (ESS Portal)
  if (role === 'employee' || role === 'stylist' || role === 'staff' || role === 'barber' || role === 'therapist' || role.includes('employee')) {
    return <ESSPortalPage />;
  }


  // 3. Admin / Manager View (Explicit)
  const adminRoles = ['administrator', 'admin', 'super admin', 'super_admin', 'manager', 'owner', 'receptionist', 'it', 'hr', 'developer'];
  const isAdmin = adminRoles.some(r => role.includes(r));

  if (isAdmin) {
    return <AdminDashboardContent />;
  }

  // 4. Fallback (Default to Admin View without warning)
  // This covers the case where role_id is raw or unrecognized but user is likely admin/demo
  return <AdminDashboardContent />;
}
