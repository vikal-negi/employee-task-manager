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
  CalendarDays,
  Clock8,
  AlarmClock,
  BadgeCheck,
  CalendarClock,
  AlertTriangle,
} from "lucide-react";

const attendanceKpis = [
  { label: "Present Days", value: "22 / 26", meta: "+1 vs last cycle" },
  { label: "Late Arrivals", value: "02", meta: "Flagged this week" },
  { label: "Early Checkouts", value: "01", meta: "Auto-alert triggered" },
  { label: "Approved Leaves", value: "03", meta: "Balanced coverage" },
];

const calendarMatrix = [
  { day: "Mon", date: 3, status: "present" },
  { day: "Tue", date: 4, status: "present" },
  { day: "Wed", date: 5, status: "late" },
  { day: "Thu", date: 6, status: "present" },
  { day: "Fri", date: 7, status: "present" },
  { day: "Sat", date: 8, status: "leave" },
  { day: "Sun", date: 9, status: "off" },
  { day: "Mon", date: 10, status: "present" },
  { day: "Tue", date: 11, status: "present" },
  { day: "Wed", date: 12, status: "present" },
  { day: "Thu", date: 13, status: "present" },
  { day: "Fri", date: 14, status: "late" },
  { day: "Sat", date: 15, status: "present" },
  { day: "Sun", date: 16, status: "off" },
];

const shiftDetails = {
  today: {
    shift: "Luxury Pod · 09:00 AM – 06:30 PM",
    break: "30 min · between 01:00 – 02:00 PM",
  },
  upcoming: [
    { label: "Tomorrow", detail: "Wedding pod coverage · 11:00 AM – 08:00 PM" },
    { label: "Friday", detail: "Retail ritual bay · 08:30 AM – 06:00 PM" },
  ],
};

export default function AttendancePage() {
  const { isLoading } = useAuth();
  const { theme } = useTheme();
  const colors = getGlamourColors(theme);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const todayLabel = useMemo(() => format(new Date(), "EEEE, dd MMMM"), []);
  const fieldBackground = theme === "dark" ? "rgba(18,18,20,0.85)" : "rgba(255,255,255,0.9)";
  const fieldBorder = theme === "dark" ? "rgba(255,255,255,0.12)" : colors.border;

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
          title="Attendance Fabric"
          subtitle="Glassmorphic command hub for rota integrity, geofenced shifts, and field-ready accuracy."
          icon={Clock8}
          breadcrumbs={[{ label: 'Home', href: '/Home' }, { label: 'ESS Portal' }, { label: 'Attendance' }]}
        />

        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {attendanceKpis.map((stat) => (
            <div
              key={stat.label}
              className="rounded-3xl border p-5 shadow-2xl transition-all hover:-translate-y-1"
              style={{ ...getGlassCard(theme), borderColor: colors.border }}
            >
              <p className={`text-xs uppercase tracking-[0.3em] ${inter.className}`} style={getMutedText(theme)}>{stat.label}</p>
              <p className={`mt-2 text-3xl font-semibold ${playfair.className}`} style={{ color: colors.text }}>{stat.value}</p>
              <p className={`text-xs ${inter.className}`} style={getMutedText(theme)}>{stat.meta}</p>
            </div>
          ))}
        </section>

        <section className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 rounded-[32px] border p-6 shadow-2xl" style={{ ...getGlassCard(theme), borderColor: colors.border }}>
            <div className="flex items-center justify-between flex-wrap gap-3">
              <div className="flex items-center gap-3">
                <div className="rounded-2xl p-3" style={getIconWrapper(theme)}>
                  <CalendarDays className="h-5 w-5" style={{ color: colors.gold }} />
                </div>
                <div>
                  <p className={`text-xs uppercase tracking-[0.3em] ${inter.className}`} style={getMutedText(theme)}>Calendar View</p>
                  <h3 className={`text-2xl font-semibold ${playfair.className}`} style={{ color: colors.text }}>Attendance consistency</h3>
                </div>
              </div>
              <span className={`text-sm ${inter.className}`} style={getMutedText(theme)}>{todayLabel}</span>
            </div>
            <div className="mt-6 grid grid-cols-7 gap-3">
              {calendarMatrix.map((slot) => (
                <div
                  key={`${slot.day}-${slot.date}`}
                  className="rounded-2xl border p-3 text-center text-sm transition-all hover:-translate-y-0.5"
                  style={{
                    borderColor: colors.border,
                    background: theme === "dark" ? "rgba(255,255,255,0.02)" : "rgba(0,0,0,0.02)",
                  }}
                >
                  <p className="text-xs" style={getMutedText(theme)}>{slot.day}</p>
                  <p className="text-lg font-semibold" style={{ color: colors.text }}>{slot.date}</p>
                  <span
                    className="mx-auto mt-2 block h-2 w-2 rounded-full"
                    style={{
                      background:
                        slot.status === "present"
                          ? colors.gold
                          : slot.status === "late"
                            ? "#f97316"
                            : slot.status === "leave"
                              ? "#38bdf8"
                              : colors.border,
                    }}
                  />
                </div>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-4 text-xs">
              <span className="flex items-center gap-2" style={{ color: colors.text }}>
                <span className="h-2 w-2 rounded-full" style={{ background: colors.gold }} />
                Present
              </span>
              <span className="flex items-center gap-2" style={{ color: colors.text }}>
                <span className="h-2 w-2 rounded-full" style={{ background: "#f97316" }} />
                Late
              </span>
              <span className="flex items-center gap-2" style={{ color: colors.text }}>
                <span className="h-2 w-2 rounded-full" style={{ background: "#38bdf8" }} />
                Leave
              </span>
              <span className="flex items-center gap-2" style={{ color: colors.text }}>
                <span className="h-2 w-2 rounded-full" style={{ background: colors.border }} />
                Weekly Off
              </span>
            </div>
          </div>

          <div className="rounded-[32px] border p-6 shadow-2xl space-y-4" style={{ ...getGlassCard(theme), borderColor: colors.border }}>
            <div className="flex items-center gap-3">
              <div className="rounded-2xl p-3" style={getIconWrapper(theme)}>
                <AlarmClock className="h-5 w-5" style={{ color: colors.gold }} />
              </div>
              <div>
                <p className={`text-xs uppercase tracking-[0.3em] ${inter.className}`} style={getMutedText(theme)}>Shift detail</p>
                <h3 className={`text-xl font-semibold ${playfair.className}`} style={{ color: colors.text }}>Today&apos;s coverage</h3>
              </div>
            </div>
            <div className="rounded-3xl border p-4" style={{ borderColor: colors.border }}>
              <p className="text-xs uppercase tracking-[0.3em]" style={getMutedText(theme)}>Active shift</p>
              <p className="mt-2 text-sm" style={{ color: colors.text }}>{shiftDetails.today.shift}</p>
              <p className="text-xs mt-1" style={getMutedText(theme)}>{shiftDetails.today.break}</p>
            </div>
            <div className="space-y-3">
              {shiftDetails.upcoming.map((item) => (
                <div key={item.label} className="rounded-2xl border p-4" style={{ borderColor: colors.border }}>
                  <p className="text-xs uppercase tracking-[0.3em]" style={getMutedText(theme)}>{item.label}</p>
                  <p className="mt-1 text-sm" style={{ color: colors.text }}>{item.detail}</p>
                </div>
              ))}
            </div>
            <button
              className="w-full rounded-full px-5 py-3 text-sm font-semibold"
              style={getGoldButton(theme)}
              onClick={() => setIsModalOpen(true)}
            >
              Request Attendance Correction
            </button>
          </div>
        </section>

        <section className="rounded-[32px] border p-6 shadow-2xl space-y-4" style={{ ...getGlassCard(theme), borderColor: colors.border }}>
          <div className="flex items-center gap-3">
            <div className="rounded-2xl p-3" style={getIconWrapper(theme)}>
              <BadgeCheck className="h-5 w-5" style={{ color: colors.gold }} />
            </div>
            <div>
              <p className={`text-xs uppercase tracking-[0.3em] ${inter.className}`} style={getMutedText(theme)}>Automation feed</p>
              <h3 className={`text-xl font-semibold ${playfair.className}`} style={{ color: colors.text }}>Live updates</h3>
            </div>
          </div>
          <div className="grid gap-4 lg:grid-cols-3">
            <div className="rounded-2xl border p-4" style={{ borderColor: colors.border }}>
              <CalendarClock className="h-5 w-5" style={{ color: colors.gold }} />
              <p className="mt-3 text-sm" style={{ color: colors.text }}>Geo-fence sync clean · attendance BOT verified face-ID match at 09:03 AM.</p>
            </div>
            <div className="rounded-2xl border p-4" style={{ borderColor: colors.border }}>
              <AlertTriangle className="h-5 w-5" style={{ color: colors.iconGold }} />
              <p className="mt-3 text-sm" style={{ color: colors.text }}>Late arrival auto-explained with Uber receipt—manager notification closed.</p>
            </div>
            <div className="rounded-2xl border p-4" style={{ borderColor: colors.border }}>
              <BadgeCheck className="h-5 w-5" style={{ color: colors.gold }} />
              <p className="mt-3 text-sm" style={{ color: colors.text }}>Weekly off swap approved · roster heat-map stays above 94% coverage.</p>
            </div>
          </div>
        </section>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/60 px-4">
          <div className="max-w-lg w-full rounded-[32px] border p-6 shadow-2xl" style={{ ...getGlassCard(theme), borderColor: colors.gold }}>
            <div className="flex items-center justify-between">
              <div>
                <p className={`text-xs uppercase tracking-[0.3em] ${inter.className}`} style={getMutedText(theme)}>Correction request</p>
                <h3 className={`text-2xl font-semibold ${playfair.className}`} style={{ color: colors.text }}>Align attendance record</h3>
              </div>
              <button
                className="text-sm font-semibold"
                style={{ color: colors.text }}
                onClick={() => setIsModalOpen(false)}
              >
                Close
              </button>
            </div>
            <form className="mt-6 space-y-4">
              <div>
                <label className="text-xs uppercase tracking-[0.3em]" style={getMutedText(theme)}>Date</label>
                <input
                  type="date"
                  className="mt-2 w-full rounded-2xl px-4 py-3 text-sm outline-none"
                  style={{ background: fieldBackground, border: `1px solid ${fieldBorder}`, color: colors.text }}
                />
              </div>
              <div>
                <label className="text-xs uppercase tracking-[0.3em]" style={getMutedText(theme)}>Issue Type</label>
                <select
                  className="mt-2 w-full rounded-2xl px-4 py-3 text-sm outline-none"
                  style={{ background: fieldBackground, border: `1px solid ${fieldBorder}`, color: colors.text }}
                >
                  <option>Missed Check-in</option>
                  <option>Missed Check-out</option>
                  <option>Wrong shift</option>
                </select>
              </div>
              <div>
                <label className="text-xs uppercase tracking-[0.3em]" style={getMutedText(theme)}>Correct Time</label>
                <input
                  type="time"
                  className="mt-2 w-full rounded-2xl px-4 py-3 text-sm outline-none"
                  style={{ background: fieldBackground, border: `1px solid ${fieldBorder}`, color: colors.text }}
                />
              </div>
              <div>
                <label className="text-xs uppercase tracking-[0.3em]" style={getMutedText(theme)}>Reason</label>
                <textarea
                  className="mt-2 w-full rounded-2xl px-4 py-3 text-sm outline-none"
                  rows={3}
                  placeholder="Explain what needs correction..."
                  style={{ background: fieldBackground, border: `1px solid ${fieldBorder}`, color: colors.text }}
                />
              </div>
              <div className="flex gap-3">
                <button
                  type="button"
                  className="w-full rounded-full px-4 py-3 text-sm font-semibold"
                  style={getGoldButton(theme)}
                  onClick={() => setIsModalOpen(false)}
                >
                  Submit Request
                </button>
                <button
                  type="button"
                  className="w-full rounded-full px-4 py-3 text-sm font-semibold"
                  style={{ border: `1px solid ${colors.border}`, color: colors.text }}
                  onClick={() => setIsModalOpen(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
