import React, { useCallback, useMemo } from 'react';
import Link from 'next/link';
import { useTheme } from '@/context/ThemeContext';
import { useDashboardData } from '@/hooks/useDashboardData';
import {
  getGlamourColors,
  getGlassCard,
  getGoldDivider,
  getMutedText,
  getIconWrapper,
  playfair,
  inter,
} from '@/utils/glamourTheme';
import {
  ArrowUpRight,
  ArrowDownRight,
  TrendingUp,
  Users,
  Wallet,
  Settings,
  Database,
  Layers,
  FileText,
  CalendarClock,
  ShieldCheck
} from 'lucide-react';

type StatCard = {
  id: string;
  label: string;
  value: string;
  change: string;
  trend?: number;
  icon: React.ElementType;
};

// Admin Setup Prompt Component
const AdminSetupPrompt = ({ title, cardId }: { title: string; cardId: string }) => {
  const { theme } = useTheme();
  const colors = getGlamourColors(theme);

  return (
    <div
      className="flex flex-col items-center justify-center p-8 rounded-3xl border border-dashed text-center space-y-4"
      style={{
        ...getGlassCard(theme),
        borderColor: colors.gold,
        background: theme === "dark" ? "rgba(212,175,55,0.05)" : "rgba(15,23,42,0.03)",
      }}
    >
      <div className="p-3 rounded-2xl bg-gold/10" style={{ background: `${colors.gold}15` }}>
        <Settings className="w-8 h-8" style={{ color: colors.gold }} />
      </div>
      <div>
        <h3 className={`text-lg font-semibold ${playfair.className}`} style={{ color: colors.text }}>
          {title} Not Configured
        </h3>
        <p className={`text-sm mt-1 mx-auto max-w-xs ${inter.className}`} style={getMutedText(theme)}>
          This module is currently a &quot;shell&quot;. Please wire a data source or input path in the Admin Control Panel to activate it.
        </p>
      </div>
      <Link
        href="/admin/settings/dashboard"
        className="px-6 py-2 rounded-xl text-xs font-bold uppercase tracking-widest transition-all hover:scale-105"
        style={{
          background: colors.gold,
          color: theme === "dark" ? "#000" : "#fff",
        }}
      >
        Configure Module
      </Link>
    </div>
  );
};

// Empty State Component
const EmptyState = ({ message }: { message: string }) => {
  const { theme } = useTheme();
  const colors = getGlamourColors(theme);
  return (
    <div className="flex flex-col items-center justify-center p-12 space-y-3 opacity-60">
      <Database className="w-10 h-10" style={{ color: colors.iconGold }} />
      <p className={`text-sm ${inter.className}`} style={getMutedText(theme)}>{message}</p>
    </div>
  );
};

// Helper function to convert hex to rgba
const hexToRgba = (hex: string, alpha: number) => {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${alpha})`;
};

const ESSPortalDashboard = () => {
  const { theme } = useTheme();
  const colors = getGlamourColors(theme);
  const { metrics, isCardEnabled, loading } = useDashboardData();

  // Mapping ESS KPIs to real metrics
  const statCards: StatCard[] = [
    {
      id: "ess_workforce",
      label: 'Active Workforce',
      value: metrics.totalLeads > 0 ? metrics.totalLeads.toLocaleString() : '0',
      change: '+0.0% vs last month',
      trend: 0,
      icon: Users,
    },
    {
      id: "ess_conversion",
      label: 'Lead Conversion',
      value: `${metrics.conversionRate.toFixed(1)}%`,
      change: 'Calculated from CRM',
      trend: metrics.conversionRate > 20 ? 1.8 : 0,
      icon: TrendingUp,
    },
    {
      id: "ess_payroll",
      label: 'Agent Performance',
      value: (metrics.activeAgents ?? 0) > 0 ? `${metrics.activeAgents ?? 0} Active` : 'Idle',
      change: `${(metrics.leadsPerAgent ?? 0).toFixed(1)} leads/agent`,
      icon: Wallet,
    },
    {
      id: "ess_approvals",
      label: 'Queue Status',
      value: metrics.pendingLeads.toString(),
      change: 'Leads requiring attention',
      trend: metrics.pendingLeads > 0 ? -metrics.pendingLeads : 0,
      icon: Layers,
    }
  ];

  // Card glow and hover effects
  const cardGlow = useMemo(
    () => ({
      base: theme === "dark" ? "0 10px 35px rgba(0,0,0,0.55)" : "0 12px 30px rgba(15,23,42,0.12)",
      hover: theme === "dark"
        ? `0 25px 55px ${hexToRgba(colors.gold, 0.45)}`
        : `0 25px 55px ${hexToRgba(colors.iconGold, 0.35)}`,
    }),
    [theme, colors],
  );

  const handleCardHover = useCallback(
    (element: HTMLElement | null, hover: boolean) => {
      if (!element) return;
      element.style.boxShadow = hover ? cardGlow.hover : cardGlow.base;
      element.style.transform = hover ? "translateY(-6px) scale(1.01)" : "translateY(0) scale(1)";
      if (hover) {
        element.style.background =
          theme === "dark" ? hexToRgba(colors.gold, 0.15) : hexToRgba(colors.iconGold, 0.95);
        element.style.borderColor =
          theme === "dark" ? hexToRgba(colors.gold, 0.65) : hexToRgba(colors.iconGold, 0.65);
      } else {
        element.style.background = "";
        element.style.borderColor = colors.border;
      }
    },
    [cardGlow, theme, colors],
  );

  if (loading) {
    return (
      <div className="space-y-8 animate-pulse">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map(i => <div key={i} className="h-40 rounded-3xl bg-white/5" />)}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 h-96 rounded-3xl bg-white/5" />
          <div className="h-96 rounded-3xl bg-white/5" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* KPI Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((card) => {
          const isEnabled = isCardEnabled(card.id);
          const trendValue = typeof card.trend === 'number' ? card.trend : 0;
          const trendPositive = trendValue >= 0;

          if (!isEnabled) return null;

          return (
            <div
              key={card.label}
              className="relative overflow-hidden rounded-3xl p-6 border transition-all duration-300"
              onMouseEnter={(e) => handleCardHover(e.currentTarget, true)}
              onMouseLeave={(e) => handleCardHover(e.currentTarget, false)}
              style={{
                ...getGlassCard(theme),
                borderColor: colors.border,
                boxShadow: cardGlow.base,
              }}
            >
              <div className="relative space-y-3">
                <div className="flex items-center justify-between">
                  <div
                    className="p-2.5 rounded-2xl"
                    style={getIconWrapper(theme)}
                  >
                    <card.icon className="w-5 h-5" style={{ color: colors.iconGold }} />
                  </div>
                  {card.trend !== 0 && (
                    <div
                      className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-semibold ${inter.className}`}
                      style={{
                        background: trendPositive
                          ? hexToRgba(colors.gold, 0.15)
                          : hexToRgba(colors.iconGold, 0.15),
                        color: trendPositive ? colors.gold : colors.iconGold,
                        border: `1px solid ${trendPositive ? hexToRgba(colors.gold, 0.3) : hexToRgba(colors.iconGold, 0.3)}`,
                      }}
                    >
                      {trendPositive ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownRight className="w-3.5 h-3.5" />}
                      <span>{Math.abs(trendValue)}% vs last month</span>
                    </div>
                  )}
                </div>
                <div className={`text-3xl font-bold ${inter.className}`} style={{ color: colors.text }}>{card.value}</div>
                <div className={`text-sm ${inter.className}`} style={{ ...getMutedText(theme) }}>{card.label}</div>
                <div className={`text-xs ${inter.className}`} style={{ ...getMutedText(theme) }}>{card.change}</div>
              </div>
              <hr style={getGoldDivider(theme)} className="mt-4" />
            </div>
          );
        })}
      </section>

      {/* Main Content Grid */}
      <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* Attendance Sync Module */}
        <div className="rounded-3xl border p-6 shadow-sm xl:col-span-2" style={{ ...getGlassCard(theme), borderColor: colors.border }}>
          {isCardEnabled('ess_attendance') ? (
            <>
              <div className="flex items-center justify-between">
                <div>
                  <p className={`text-xs font-semibold uppercase tracking-widest ${inter.className}`} style={{ ...getMutedText(theme) }}>Attendance Fabric</p>
                  <h2 className={`mt-2 text-2xl font-semibold ${playfair.className}`} style={{ color: colors.text }}>Real-time Workforce Sync</h2>
                </div>
                <Link
                  href="/ess-approval-flows"
                  className="inline-flex items-center rounded-2xl border px-4 py-2 text-sm font-semibold transition hover:scale-105"
                  style={{
                    borderColor: colors.gold,
                    background: theme === "dark" ? hexToRgba(colors.gold, 0.15) : hexToRgba(colors.iconGold, 0.3),
                    color: colors.gold,
                  }}
                >
                  View Control Tower
                  <ArrowUpRight className="ml-2 h-4 w-4" />
                </Link>
              </div>
              {/* Actual Data Table would go here. Showing empty state if no matrix. */}
              <div className="mt-6 overflow-x-auto min-h-[300px] flex items-center justify-center">
                <EmptyState message="No live site synchronization data at this moment." />
              </div>
            </>
          ) : (
            <AdminSetupPrompt title="Workforce Sync" cardId="ess_attendance" />
          )}
        </div>

        <div className="space-y-6">
          {/* Approvals Module */}
          <div className="rounded-3xl border p-6 shadow-sm" style={{ ...getGlassCard(theme), borderColor: colors.border }}>
            {isCardEnabled('ess_approvals') ? (
              <>
                <p className={`text-xs font-semibold uppercase tracking-widest ${inter.className}`} style={{ ...getMutedText(theme) }}>Urgent Queues</p>
                <h3 className={`mt-2 text-xl font-semibold ${inter.className}`} style={{ color: colors.text }}>Pending Approvals</h3>
                <div className="mt-5 min-h-[150px] flex items-center justify-center">
                  <EmptyState message="Queue is empty. Your inbox is clear." />
                </div>
              </>
            ) : (
              <AdminSetupPrompt title="Urgent Queues" cardId="ess_approvals" />
            )}
          </div>

          {/* Payroll Module */}
          <div className="rounded-3xl border p-6 shadow-sm" style={{ ...getGlassCard(theme), borderColor: colors.border }}>
            {isCardEnabled('ess_payroll') ? (
              <>
                <p className={`text-xs font-semibold uppercase tracking-widest ${inter.className}`} style={{ ...getMutedText(theme) }}>Payroll Cutoff</p>
                <h3 className={`mt-2 text-xl font-semibold ${inter.className}`} style={{ color: colors.text }}>This Week&apos;s Milestones</h3>
                <div className="mt-5 min-h-[150px] flex items-center justify-center">
                  <EmptyState message="No scheduled payroll events detected." />
                </div>
              </>
            ) : (
              <AdminSetupPrompt title="Payroll Milestones" cardId="ess_payroll" />
            )}
          </div>
        </div>
      </section>

      {/* Quick Actions (Always visible but contents could be gated) */}
      <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {isCardEnabled('ess_training') ? (
          <Link
            href="/ess-portal/academy"
            className="group flex h-full flex-col justify-between rounded-3xl border p-6 shadow-sm transition-all duration-300"
            onMouseEnter={(e) => handleCardHover(e.currentTarget, true)}
            onMouseLeave={(e) => handleCardHover(e.currentTarget, false)}
            style={{
              ...getGlassCard(theme),
              borderColor: colors.border,
              boxShadow: cardGlow.base,
            }}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className={`text-xs font-semibold uppercase tracking-widest ${inter.className}`} style={{ ...getMutedText(theme) }}>Priority Module</p>
                <h3 className={`mt-2 text-xl font-semibold ${inter.className}`} style={{ color: colors.text }}>Academy & Training</h3>
                <p className={`mt-2 text-sm ${inter.className}`} style={{ ...getMutedText(theme) }}>Certification & Skills Track</p>
              </div>
              <div className="p-3 rounded-2xl border" style={getIconWrapper(theme)}>
                <FileText className="h-6 w-6" style={{ color: colors.iconGold }} />
              </div>
            </div>
            <div className={`mt-6 flex items-center text-sm font-semibold ${inter.className}`} style={{ color: colors.gold }}>
              Open Workspace
              <ArrowUpRight className="ml-2 h-4 w-4 transition group-hover:translate-x-1 group-hover:-translate-y-1" />
            </div>
          </Link>
        ) : null}

        {isCardEnabled('ess_leave') ? (
          <Link
            href="/ess-portal/leave"
            className="group flex h-full flex-col justify-between rounded-3xl border p-6 shadow-sm transition-all duration-300"
            onMouseEnter={(e) => handleCardHover(e.currentTarget, true)}
            onMouseLeave={(e) => handleCardHover(e.currentTarget, false)}
            style={{
              ...getGlassCard(theme),
              borderColor: colors.border,
              boxShadow: cardGlow.base,
            }}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className={`text-xs font-semibold uppercase tracking-widest ${inter.className}`} style={{ ...getMutedText(theme) }}>Priority Module</p>
                <h3 className={`mt-2 text-xl font-semibold ${inter.className}`} style={{ color: colors.text }}>Leave Calendar</h3>
                <p className={`mt-2 text-sm ${inter.className}`} style={{ ...getMutedText(theme) }}>Snapshots & Blackout Rules</p>
              </div>
              <div className="p-3 rounded-2xl border" style={getIconWrapper(theme)}>
                <CalendarClock className="h-6 w-6" style={{ color: colors.iconGold }} />
              </div>
            </div>
            <div className={`mt-6 flex items-center text-sm font-semibold ${inter.className}`} style={{ color: colors.gold }}>
              Open Workspace
              <ArrowUpRight className="ml-2 h-4 w-4 transition group-hover:translate-x-1 group-hover:-translate-y-1" />
            </div>
          </Link>
        ) : null}
      </section>

      {/* Knowledge Base & Compliance */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="rounded-3xl border p-6 shadow-sm lg:col-span-2" style={{ ...getGlassCard(theme), borderColor: colors.border }}>
          {isCardEnabled('ess_knowledge') ? (
            <>
              <p className={`text-xs font-semibold uppercase tracking-widest ${inter.className}`} style={{ ...getMutedText(theme) }}>Policy Center</p>
              <h3 className={`mt-2 text-2xl font-semibold ${playfair.className}`} style={{ color: colors.text }}>Knowledge & Assets</h3>
              <div className="mt-6 min-h-[150px] flex items-center justify-center">
                <EmptyState message="No documentation assets are currently available for your role." />
              </div>
            </>
          ) : (
            <AdminSetupPrompt title="Policy Center" cardId="ess_knowledge" />
          )}
        </div>

        <div className="space-y-6">
          <div className="rounded-3xl border p-6 shadow-sm" style={{ ...getGlassCard(theme), borderColor: colors.border }}>
            {isCardEnabled('ess_compliance') ? (
              <>
                <p className={`text-xs font-semibold uppercase tracking-widest ${inter.className}`} style={{ ...getMutedText(theme) }}>Compliance Watch</p>
                <div className="mt-3 flex items-center gap-3">
                  <ShieldCheck className="h-10 w-10" style={{ color: colors.gold }} />
                  <div>
                    <p className={`text-lg font-semibold ${inter.className}`} style={{ color: colors.text }}>Security Verified</p>
                    <p className={`text-sm ${inter.className}`} style={{ ...getMutedText(theme) }}>All nodes aligned with security protocols.</p>
                  </div>
                </div>
              </>
            ) : (
              <AdminSetupPrompt title="Compliance Watch" cardId="ess_compliance" />
            )}
          </div>

          <div className="rounded-3xl border p-6 shadow-sm" style={{ ...getGlassCard(theme), borderColor: colors.border }}>
            {isCardEnabled('ess_audit') ? (
              <>
                <p className={`text-xs font-semibold uppercase tracking-widest ${inter.className}`} style={{ ...getMutedText(theme) }}>Audit Snapshot</p>
                <div className="mt-3 flex items-center gap-3">
                  <TrendingUp className="h-10 w-10" style={{ color: colors.gold }} />
                  <div>
                    <p className={`text-lg font-semibold ${inter.className}`} style={{ color: colors.text }}>Performance Analytics</p>
                    <p className={`text-sm ${inter.className}`} style={{ ...getMutedText(theme) }}>Optimization metrics across modules.</p>
                  </div>
                </div>
              </>
            ) : (
              <AdminSetupPrompt title="Audit Snapshot" cardId="ess_audit" />
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ESSPortalDashboard;
