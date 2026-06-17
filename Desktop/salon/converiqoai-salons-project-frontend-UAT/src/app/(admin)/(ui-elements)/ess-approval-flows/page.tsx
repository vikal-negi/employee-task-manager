"use client";

import React from "react";
import Link from "next/link";
import { useTheme } from "@/context/ThemeContext";
import { getBackgroundStyle, getGlassCard, getGlamourColors, GLAMOUR_COLORS } from "@/utils/glamourTheme";
import { Layers, Users, ShieldCheck, Clock, ArrowUpRight, Server } from "lucide-react";

const quickStats = [
  { label: "Branch requests", value: "87", delta: "+9% vs yesterday", tone: "text-emerald-500" },
  { label: "Retail escalations", value: "6", delta: "2 product holds", tone: "text-rose-500" },
  { label: "Avg approval time", value: "2.8h", delta: "-30 min vs last wk", tone: "text-sky-500" },
];

const getApprovalStreamGradient = (theme: "light" | "dark", index: number) => {
  const gradients = {
    light: [
      `linear-gradient(135deg, ${GLAMOUR_COLORS.gold}20, ${GLAMOUR_COLORS.warmGold}30)`,
      `linear-gradient(135deg, ${GLAMOUR_COLORS.goldAccent}20, ${GLAMOUR_COLORS.softGold}30)`,
      `linear-gradient(135deg, ${GLAMOUR_COLORS.warmGold}20, ${GLAMOUR_COLORS.gold}30)`,
      `linear-gradient(135deg, ${GLAMOUR_COLORS.softGold}20, ${GLAMOUR_COLORS.goldAccent}30)`,
    ],
    dark: [
      `linear-gradient(135deg, ${GLAMOUR_COLORS.gold}15, ${GLAMOUR_COLORS.warmGold}25)`,
      `linear-gradient(135deg, ${GLAMOUR_COLORS.goldAccent}15, ${GLAMOUR_COLORS.softGold}25)`,
      `linear-gradient(135deg, ${GLAMOUR_COLORS.warmGold}15, ${GLAMOUR_COLORS.gold}25)`,
      `linear-gradient(135deg, ${GLAMOUR_COLORS.softGold}15, ${GLAMOUR_COLORS.goldAccent}25)`,
    ],
  };
  return gradients[theme][index % gradients[theme].length];
};

const approvalStreams = [
  {
    title: "Manager Approvals",
    description: "Salon floor & spa leadership packs",
    href: "/ess-approval-flows/manager-approvals",
    pending: 11,
    icon: Users,
  },
  {
    title: "Finance & Inventory",
    description: "Retail buys, membership payouts, CAPEX",
    href: "/ess-approval-flows/finance",
    pending: 9,
    icon: Layers,
  },
  {
    title: "Attendance (Stylists)",
    description: "Shift swaps, therapists, field artists",
    href: "/ess-approval-flows/attendance-details",
    pending: 7,
    icon: Clock,
  },
  {
    title: "Leave & Rota",
    description: "Salon roster policies & blackout windows",
    href: "/ess-approval-flows/leave-settings",
    pending: 4,
    icon: Server,
  },
];

const navigationLinks = [
  { title: "Manager Hub", description: "Multi-branch decision center", href: "/ess-approval-flows/manager-approvals" },
  { title: "Leave & Rota Builder", description: "Stylists, therapists, nail artists", href: "/ess-approval-flows/leave-settings" },
  { title: "Experience Analytics", description: "Bottlenecks, SLA heatmaps", href: "/ess-analytics" },
];

const ESSApprovalFlowsPage = () => {
  const { theme } = useTheme();
  const colors = getGlamourColors(theme);
  
  return (
    <div className="min-h-screen py-10 px-4 sm:px-6 lg:px-10" style={getBackgroundStyle(theme)}>
      <div className="mx-auto max-w-7xl space-y-10">
        <section
          className="overflow-hidden rounded-3xl border shadow-2xl"
          style={{
            background: theme === "dark"
              ? colors.headerPanel
              : `linear-gradient(135deg, ${colors.gold}, ${GLAMOUR_COLORS.warmGold}, ${GLAMOUR_COLORS.goldAccent})`,
            borderWidth: "1px",
            borderStyle: "solid",
            borderColor: colors.borderGold,
            color: colors.text,
          }}
        >
          <div className="relative p-10">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.35em]" style={{ color: colors.textLabel }}>Salon Network Workstreams</p>
                <h1 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl" style={{ color: colors.text }}>
                  ESS Approval Control Tower
                </h1>
                <p className="mt-4 max-w-2xl text-lg" style={{ color: colors.textMuted }}>
                  Unified approvals for stylists, spa therapists, finance controllers, and inventory teams with predictive nudges and salon-grade compliance.
                </p>
              </div>
              <div className="grid w-full gap-4 sm:grid-cols-3 lg:w-auto">
                {quickStats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border px-5 py-4 backdrop-blur"
                    style={{
                      borderColor: theme === "dark" ? "rgba(255,255,255,0.1)" : colors.border,
                      backgroundColor: theme === "dark" ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.8)",
                    }}
                  >
                    <p className="text-xs uppercase tracking-[0.3em]" style={{ color: colors.textLabel }}>{stat.label}</p>
                    <p className="mt-2 text-2xl font-semibold" style={{ color: colors.text }}>{stat.value}</p>
                    <p
                      className="text-xs font-semibold"
                      style={{
                        color: stat.tone.includes("emerald") ? GLAMOUR_COLORS.gold :
                               stat.tone.includes("rose") ? (theme === "dark" ? "#ff6b6b" : "#dc2626") :
                               stat.tone.includes("sky") ? GLAMOUR_COLORS.warmGold : colors.text
                      }}
                    >
                      {stat.delta}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div
            className="flex flex-wrap gap-4 border-t px-6 py-4 text-sm backdrop-blur"
            style={{
              borderTopColor: theme === "dark" ? "rgba(255,255,255,0.1)" : colors.border,
              backgroundColor: theme === "dark" ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.8)",
              color: colors.text,
            }}
          >
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4" style={{ color: GLAMOUR_COLORS.gold }} />
              ISO 27001 aligned audit trail
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4" style={{ color: GLAMOUR_COLORS.warmGold }} />
              Predictive SLA nudges
            </div>
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4" style={{ color: GLAMOUR_COLORS.goldAccent }} />
              34 global markets live
            </div>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          {approvalStreams.map((stream, index) => {
            const streamGradient = getApprovalStreamGradient(theme, index);
            return (
              <Link
                key={stream.title}
                href={stream.href}
                className="group relative overflow-hidden rounded-3xl transition hover:-translate-y-1"
                style={getGlassCard(theme)}
              >
                <div
                  className="absolute inset-0 opacity-10 blur-3xl"
                  style={{ background: streamGradient }}
                />
                <div className="relative flex items-start gap-4">
                  <div
                    className="rounded-2xl p-4 shadow-lg"
                    style={{
                      background: theme === "dark"
                        ? `linear-gradient(135deg, ${GLAMOUR_COLORS.gold}40, ${GLAMOUR_COLORS.warmGold}50)`
                        : `linear-gradient(135deg, ${GLAMOUR_COLORS.gold}, ${GLAMOUR_COLORS.warmGold})`,
                      color: colors.text,
                    }}
                  >
                    <stream.icon className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs uppercase tracking-[0.3em]" style={{ color: colors.textLabel }}>{stream.description}</p>
                        <h3 className="text-2xl font-semibold" style={{ color: colors.text }}>{stream.title}</h3>
                      </div>
                      <ArrowUpRight className="h-5 w-5" style={{ color: colors.icon }} />
                    </div>
                    <div className="mt-4 flex items-center gap-2 text-sm" style={{ color: colors.textMuted }}>
                      <span style={{ color: colors.text }}>
                        <strong>{stream.pending}</strong> pending
                      </span>
                      •
                      <span>live SLA guardrails</span>
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </section>

        <section className="grid gap-6 lg:grid-cols-3">
          {navigationLinks.map((link) => (
            <Link
              key={link.title}
              href={link.href}
              className="group rounded-3xl p-6 transition hover:-translate-y-1"
              style={getGlassCard(theme, "soft")}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em]" style={{ color: colors.textLabel }}>Navigate</p>
                  <h3 className="text-lg font-semibold" style={{ color: colors.text }}>{link.title}</h3>
                </div>
                <ArrowUpRight className="h-5 w-5" style={{ color: colors.icon }} />
              </div>
              <p className="mt-3 text-sm" style={{ color: colors.textMuted }}>{link.description}</p>
            </Link>
          ))}
        </section>
      </div>
    </div>
  );
};

export default ESSApprovalFlowsPage;
