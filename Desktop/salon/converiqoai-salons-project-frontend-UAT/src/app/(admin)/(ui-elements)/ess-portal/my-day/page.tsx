"use client";

import React, { useMemo, useState } from "react";
import { format } from "date-fns";
import { useAuth } from "@/hooks/useAuth";
import { useTheme } from "@/context/ThemeContext";
import DashboardHeader from "@/components/header/DashboardHeader";
import {
  getBackgroundStyle,
  getGlamourColors,
  getGlassCard,
  getGoldButton,
  getMutedText,
  getIconWrapper,
  playfair,
  inter,
} from "@/utils/glamourTheme";
import {
  CalendarClock,
  Clock8,
  Crown,
  Sparkles,
  Star,
  ChevronRight,
  Users,
  HeartHandshake,
} from "lucide-react";

const kpis = [
  {
    label: "Today's Shift Time",
    value: "9h 30m",
    meta: "09:00 AM – 06:30 PM",
    icon: Clock8,
  },
  {
    label: "Appointments",
    value: "12",
    meta: "4 VIP · 3 new guests",
    icon: CalendarClock,
  },
  {
    label: "Today's Earnings",
    value: "₹18,760",
    meta: "62% of shift target",
    icon: Crown,
  },
  {
    label: "Current Rating",
    value: "4.9",
    meta: "Last 30 feedbacks",
    icon: Star,
  },
];

const appointments = [
  {
    time: "09:15 AM",
    duration: "60 min",
    service: "Luxury Blowout",
    client: "Rhea Oberoi",
    status: "In Progress",
  },
  {
    time: "10:30 AM",
    duration: "75 min",
    service: "Balayage Refresh",
    client: "VIP · Tara Singh",
    status: "Upcoming",
  },
  {
    time: "12:15 PM",
    duration: "45 min",
    service: "Express Grooming",
    client: "New · Vikram Shah",
    status: "Upcoming",
  },
  {
    time: "02:00 PM",
    duration: "120 min",
    service: "Bridal Trial",
    client: "VIP · Aarna Patel",
    status: "Prep",
  },
];

const earningsTrend = [62, 78, 55, 88, 72, 94, 80];
const feedback = [
  {
    client: "Nikhil R",
    note: "Perfect fade + scalp massage. Salon smells divine.",
    score: "5.0",
  },
  {
    client: "Laila A",
    note: "Balayage looks editorial. Loved chair service.",
    score: "4.8",
  },
];

const announcements = [
  {
    title: "New express ritual",
    message: "Launches today · Add-on eligible on every blowout.",
  },
  {
    title: "VIP reminder",
    message: "Tara Singh prefers soft jazz + matcha between services.",
  },
  {
    title: "Product drop",
    message: "Kerastase Chronologiste restocked · upsell incentive +12%.",
  },
];

export default function MyDayPage() {
  const { isLoading } = useAuth();
  const { theme } = useTheme();
  const colors = getGlamourColors(theme);
  const [isCheckedIn, setIsCheckedIn] = useState(false);
  const today = useMemo(() => format(new Date(), "EEEE, dd MMMM yyyy"), []);

  if (isLoading) {
    return (
      <div
        className="flex min-h-screen items-center justify-center"
        style={getBackgroundStyle(theme)}
      >
        <div
          className="h-8 w-8 animate-spin rounded-full border-2 border-t-transparent"
          style={{ borderColor: colors.iconGold }}
        />
      </div>
    );
  }

  return (
    <div
      className="relative min-h-screen overflow-hidden"
      style={getBackgroundStyle(theme)}
    >
      <div className="relative z-10 w-full p-4 sm:p-6 lg:p-8 space-y-8">
        <DashboardHeader
          title="My Day · Staff Workspace"
          subtitle="Performance-ready command surface for Glamour Unisex Salon stylists."
          icon={Sparkles}
          breadcrumbs={[
            { label: "Home", href: "/Home" },
            { label: "ESS Portal" },
            { label: "My Day" },
          ]}
        />

        <section
          className="rounded-[32px] border p-6 lg:p-8 shadow-2xl transition-all"
          style={{ ...getGlassCard(theme), borderColor: colors.border }}
        >
          <div className="flex flex-wrap items-center justify-between gap-5">
            <div>
              <p
                className={`text-xs uppercase tracking-[0.35em] ${inter.className}`}
                style={getMutedText(theme)}
              >
                Hi, Ayesha
              </p>
              <h1
                className={`text-3xl font-semibold ${playfair.className}`}
                style={{ color: colors.text }}
              >
                Ready for a high-performance day
              </h1>
              <p
                className={`text-sm mt-1 ${inter.className}`}
                style={getMutedText(theme)}
              >
                {today}
              </p>
            </div>
            <button
              className="rounded-full px-6 py-3 text-sm font-semibold shadow-lg transition-all hover:-translate-y-1"
              style={{
                ...getGoldButton(theme),
                background: isCheckedIn
                  ? "transparent"
                  : theme === "dark"
                    ? "rgba(212,175,55,0.25)"
                    : "rgba(212,175,55,0.2)",
                color: isCheckedIn ? colors.text : "#1F140C",
              }}
              onClick={() => setIsCheckedIn((prev) => !prev)}
            >
              {isCheckedIn ? "Check Out" : "Check In"}
            </button>
          </div>
        </section>

        <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {kpis.map((item) => (
            <div
              key={item.label}
              className="rounded-3xl border p-5 shadow-xl transition-all hover:-translate-y-1 hover:shadow-[0_25px_60px_rgba(0,0,0,0.25)]"
              style={{ ...getGlassCard(theme), borderColor: colors.border }}
            >
              <div className="flex items-center justify-between">
                <div
                  className="rounded-2xl p-3"
                  style={getIconWrapper(theme)}
                >
                  <item.icon className="h-5 w-5" style={{ color: colors.gold }} />
                </div>
                <ChevronRight className="h-4 w-4" style={{ color: colors.textMuted }} />
              </div>
              <p
                className={`mt-4 text-sm uppercase tracking-[0.3em] ${inter.className}`}
                style={getMutedText(theme)}
              >
                {item.label}
              </p>
              <p
                className={`text-3xl font-semibold ${playfair.className}`}
                style={{ color: colors.text }}
              >
                {item.value}
              </p>
              <p
                className={`text-xs ${inter.className}`}
                style={{ ...getMutedText(theme) }}
              >
                {item.meta}
              </p>
            </div>
          ))}
        </section>

        <section className="grid gap-6 xl:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
          <div
            className="rounded-[32px] border p-6 shadow-2xl space-y-4"
            style={{ ...getGlassCard(theme), borderColor: colors.border }}
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p
                  className={`text-xs uppercase tracking-[0.3em] ${inter.className}`}
                  style={getMutedText(theme)}
                >
                  Today&apos;s Appointments
                </p>
                <h3
                  className={`text-2xl font-semibold ${playfair.className}`}
                  style={{ color: colors.text }}
                >
                  Concierge-ready lineup
                </h3>
              </div>
              <button
                className="rounded-full px-4 py-2 text-xs font-semibold transition-all hover:-translate-y-0.5"
                style={getGoldButton(theme)}
              >
                View Full Schedule
              </button>
            </div>

            <div className="space-y-4">
              {appointments.map((appt) => (
                <div
                  key={`${appt.time}-${appt.client}`}
                  className="rounded-2xl border p-4 lg:p-5 transition-all hover:-translate-y-0.5 hover:border-[rgba(212,175,55,0.5)]"
                  style={{
                    borderColor: colors.border,
                    background:
                      theme === "dark"
                        ? "rgba(255,255,255,0.03)"
                        : "rgba(0,0,0,0.02)",
                  }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p
                        className={`text-sm font-semibold ${inter.className}`}
                        style={{ color: colors.text }}
                      >
                        {appt.service}
                      </p>
                      <p
                        className={`text-xs ${inter.className}`}
                        style={getMutedText(theme)}
                      >
                        {appt.client}
                      </p>
                    </div>
                    <span
                      className="rounded-full px-3 py-1 text-xs font-semibold"
                      style={{
                        background:
                          theme === "dark"
                            ? "rgba(212,175,55,0.15)"
                            : "rgba(212,175,55,0.25)",
                        color: colors.gold,
                      }}
                    >
                      {appt.status}
                    </span>
                  </div>
                  <div
                    className="mt-3 flex flex-wrap items-center gap-4 text-sm"
                    style={{ color: colors.text }}
                  >
                    <span>{appt.time}</span>
                    <span
                      className="rounded-full px-3 py-1 text-xs"
                      style={{
                        border: `1px dashed ${colors.border}`,
                        color: colors.textMuted,
                      }}
                    >
                      {appt.duration}
                    </span>
                    <button
                      className="ml-auto text-xs font-semibold uppercase tracking-[0.2em]"
                      style={{ color: colors.gold }}
                    >
                      Open Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div
              className="rounded-[32px] border p-6 shadow-2xl"
              style={{ ...getGlassCard(theme), borderColor: colors.border }}
            >
              <div className="flex items-center gap-3">
                <Users className="h-5 w-5" style={{ color: colors.gold }} />
                <div>
                  <p
                    className={`text-xs uppercase tracking-[0.3em] ${inter.className}`}
                    style={getMutedText(theme)}
                  >
                    Earnings Snapshot
                  </p>
                  <h3
                    className={`text-xl font-semibold ${playfair.className}`}
                    style={{ color: colors.text }}
                  >
                    Monthly target pacing
                  </h3>
                </div>
              </div>
              <div className="mt-6 space-y-4">
                <div>
                  <div className="flex items-center justify-between text-sm">
                    <span style={{ color: colors.text }}>₹2,30,000 / ₹3,00,000</span>
                    <span style={{ color: colors.gold }}>76%</span>
                  </div>
                  <div
                    className="mt-2 h-2 rounded-full"
                    style={{
                      background:
                        theme === "dark"
                          ? "rgba(255,255,255,0.1)"
                          : "rgba(0,0,0,0.08)",
                    }}
                  >
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: "76%",
                        background: `linear-gradient(90deg, ${colors.gold}, ${colors.iconGold})`,
                      }}
                    />
                  </div>
                </div>
                <div className="flex items-center gap-4 text-sm">
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em]" style={getMutedText(theme)}>
                      Commission
                    </p>
                    <p className="text-lg font-semibold" style={{ color: colors.text }}>
                      ₹68,400
                    </p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em]" style={getMutedText(theme)}>
                      Retail
                    </p>
                    <p className="text-lg font-semibold" style={{ color: colors.text }}>
                      ₹21,600
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex items-end gap-2 h-28">
                  {earningsTrend.map((value, idx) => (
                    <div
                      key={idx}
                      className="flex-1 rounded-full transition-all"
                      style={{
                        height: `${value}%`,
                        background:
                          idx === earningsTrend.length - 1
                            ? colors.gold
                            : "rgba(212,175,55,0.25)",
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div
              className="rounded-[32px] border p-6 shadow-2xl space-y-4"
              style={{ ...getGlassCard(theme), borderColor: colors.border }}
            >
              <div className="flex items-center gap-3">
                <HeartHandshake className="h-5 w-5" style={{ color: colors.gold }} />
                <div>
                  <p
                    className={`text-xs uppercase tracking-[0.3em] ${inter.className}`}
                    style={getMutedText(theme)}
                  >
                    Client Feedback
                  </p>
                  <h3
                    className={`text-xl font-semibold ${playfair.className}`}
                    style={{ color: colors.text }}
                  >
                    Latest sentiments
                  </h3>
                </div>
              </div>
              <div className="space-y-3">
                {feedback.map((item) => (
                  <div
                    key={item.client}
                    className="rounded-2xl border p-4"
                    style={{
                      borderColor: colors.border,
                      background:
                        theme === "dark"
                          ? "rgba(255,255,255,0.02)"
                          : "rgba(0,0,0,0.02)",
                    }}
                  >
                    <div className="flex items-center justify-between text-sm">
                      <p style={{ color: colors.text }}>{item.client}</p>
                      <span style={{ color: colors.gold }}>{item.score}</span>
                    </div>
                    <p
                      className={`mt-2 text-sm ${inter.className}`}
                      style={getMutedText(theme)}
                    >
                      {item.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-6 md:grid-cols-2">
          <div
            className="rounded-[32px] border p-6 shadow-2xl"
            style={{ ...getGlassCard(theme), borderColor: colors.border }}
          >
            <p
              className={`text-xs uppercase tracking-[0.3em] ${inter.className}`}
              style={getMutedText(theme)}
            >
              Recent Feedback
            </p>
            <h3
              className={`text-2xl font-semibold ${playfair.className}`}
              style={{ color: colors.text }}
            >
              Client love wall
            </h3>
            <div className="mt-4 space-y-4">
              {feedback.map((item) => (
                <div
                  key={`${item.client}-recent`}
                  className="rounded-2xl border p-4"
                  style={{
                    borderColor: colors.border,
                    background:
                      theme === "dark"
                        ? "rgba(255,255,255,0.02)"
                        : "rgba(0,0,0,0.02)",
                  }}
                >
                  <div className="flex items-center justify-between text-sm">
                    <span style={{ color: colors.text }}>{item.client}</span>
                    <span style={{ color: colors.gold }}>{item.score}</span>
                  </div>
                  <p
                    className={`mt-2 text-sm ${inter.className}`}
                    style={getMutedText(theme)}
                  >
                    {item.note}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div
            className="rounded-[32px] border p-6 shadow-2xl"
            style={{ ...getGlassCard(theme), borderColor: colors.border }}
          >
            <p
              className={`text-xs uppercase tracking-[0.3em] ${inter.className}`}
              style={getMutedText(theme)}
            >
              Salon Announcements
            </p>
            <h3
              className={`text-2xl font-semibold ${playfair.className}`}
              style={{ color: colors.text }}
            >
              What to know today
            </h3>
            <div className="mt-4 space-y-3">
              {announcements.map((note) => (
                <div
                  key={note.title}
                  className="rounded-2xl border p-4 transition-all hover:-translate-y-0.5"
                  style={{
                    borderColor: colors.border,
                    background:
                      theme === "dark"
                        ? "rgba(255,255,255,0.02)"
                        : "rgba(0,0,0,0.02)",
                  }}
                >
                  <p
                    className="text-sm font-semibold"
                    style={{ color: colors.text }}
                  >
                    {note.title}
                  </p>
                  <p
                    className={`text-sm ${inter.className}`}
                    style={getMutedText(theme)}
                  >
                    {note.message}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

