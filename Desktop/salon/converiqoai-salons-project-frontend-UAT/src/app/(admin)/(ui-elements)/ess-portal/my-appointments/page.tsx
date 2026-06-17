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
  getPillStyle,
  playfair,
  inter,
} from "@/utils/glamourTheme";
import { CalendarRange, Clock, MapPin, Scissors, Sparkles, UserRound } from "lucide-react";

type AppointmentStatus = "Upcoming" | "In Progress" | "Completed" | "Delayed";

type Appointment = {
  id: string;
  time: string;
  duration: string;
  client: string;
  tag: "New" | "Repeat" | "VIP";
  services: string[];
  chair: string;
  status: AppointmentStatus;
  notes: string;
};

const appointmentData: Appointment[] = [
  {
    id: "APT-1201",
    time: "09:15 AM",
    duration: "60 min",
    client: "Rhea Oberoi",
    tag: "Repeat",
    services: ["Luxury Blowout", "Scalp Therapy"],
    chair: "Chair 03 · Glow Suite",
    status: "In Progress",
    notes: "Prefers mint tea · Add gloss spray.",
  },
  {
    id: "APT-1202",
    time: "10:30 AM",
    duration: "75 min",
    client: "Tara Singh",
    tag: "VIP",
    services: ["Balayage Refresh", "Infrared Treatment"],
    chair: "Color Pod B",
    status: "Upcoming",
    notes: "Jazz playlist + warm towels.",
  },
  {
    id: "APT-1203",
    time: "12:15 PM",
    duration: "45 min",
    client: "Vikram Shah",
    tag: "New",
    services: ["Express Grooming"],
    chair: "Barber 01",
    status: "Upcoming",
    notes: "First visit · share retail ritual.",
  },
  {
    id: "APT-1204",
    time: "02:00 PM",
    duration: "120 min",
    client: "Aarna Patel",
    tag: "VIP",
    services: ["Bridal Trial", "Hydra Mist"],
    chair: "Bridal Suite",
    status: "Delayed",
    notes: "Stylist synced with concierge.",
  },
  {
    id: "APT-1205",
    time: "04:45 PM",
    duration: "50 min",
    client: "Meera Khurana",
    tag: "Repeat",
    services: ["Keratin Top-up"],
    chair: "Chair 05",
    status: "Upcoming",
    notes: "Allergic to lavender oils.",
  },
];

const statusThemes: Record<AppointmentStatus, { label: string; tone: string }> = {
  "Upcoming": { label: "Upcoming", tone: "#C3A878" },
  "In Progress": { label: "In Progress", tone: "#D4AF37" },
  "Completed": { label: "Completed", tone: "#4ade80" },
  "Delayed": { label: "Delayed", tone: "#f97316" },
};

export default function MyAppointmentsPage() {
  const { isLoading } = useAuth();
  const { theme } = useTheme();
  const colors = getGlamourColors(theme);
  const [selectedStatus, setSelectedStatus] = useState<"All" | AppointmentStatus>("All");
  const [selectedDate, setSelectedDate] = useState(format(new Date(), "yyyy-MM-dd"));
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(appointmentData[0]);

  const filteredAppointments = useMemo(() => {
    if (selectedStatus === "All") return appointmentData;
    return appointmentData.filter((appt) => appt.status === selectedStatus);
  }, [selectedStatus]);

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
          title="My Appointments"
          subtitle="Precision control tower for daily bookings, VIP rituals, and fast actions."
          icon={CalendarRange}
          breadcrumbs={[
            { label: "Home", href: "/Home" },
            { label: "ESS Portal" },
            { label: "My Appointments" },
          ]}
        />

        <section
          className="rounded-[32px] border p-5 lg:p-6 shadow-2xl space-y-4"
          style={{ ...getGlassCard(theme), borderColor: colors.border }}
        >
          <div className="flex flex-wrap items-center gap-4">
            <label
              className={`text-xs uppercase tracking-[0.3em] ${inter.className}`}
              style={getMutedText(theme)}
            >
              Date
            </label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="rounded-2xl px-4 py-2 text-sm outline-none transition-all"
              style={{
                background:
                  theme === "dark" ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.9)",
                border: `1px solid ${colors.border}`,
                color: colors.text,
              }}
            />
            <div className="flex flex-wrap gap-2 ml-auto">
              {(["All", "Upcoming", "In Progress", "Completed", "Delayed"] as const).map((status) => (
                <button
                  key={status}
                  onClick={() => setSelectedStatus(status)}
                  className="text-sm font-semibold transition-all"
                  style={getPillStyle(theme, selectedStatus === status)}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="grid gap-6 xl:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
          <div
            className="rounded-[32px] border p-6 shadow-2xl space-y-4"
            style={{ ...getGlassCard(theme), borderColor: colors.border }}
          >
            {filteredAppointments.map((appt) => (
              <div
                key={appt.id}
                className="rounded-3xl border p-5 transition-all hover:-translate-y-0.5 hover:border-[rgba(212,175,55,0.4)]"
                style={{
                  borderColor: colors.border,
                  background:
                    theme === "dark"
                      ? "rgba(255,255,255,0.03)"
                      : "rgba(0,0,0,0.02)",
                }}
              >
                <div className="flex flex-wrap items-center gap-4">
                  <div
                    className="rounded-2xl p-3"
                    style={getIconWrapper(theme)}
                  >
                    <Scissors className="h-5 w-5" style={{ color: colors.gold }} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-3">
                      <p className="text-base font-semibold" style={{ color: colors.text }}>
                        {appt.client}
                      </p>
                      <span
                        className="rounded-full px-3 py-1 text-[11px] font-semibold tracking-widest"
                        style={{
                          border: `1px solid ${colors.border}`,
                          color: colors.textMuted,
                        }}
                      >
                        {appt.tag}
                      </span>
                    </div>
                    <p className={`text-sm ${inter.className}`} style={getMutedText(theme)}>
                      {appt.services.join(" · ")}
                    </p>
                  </div>
                  <span
                    className="rounded-full px-3 py-1 text-xs font-semibold"
                    style={{
                      background: `${statusThemes[appt.status].tone}20`,
                      color: statusThemes[appt.status].tone,
                      border: `1px solid ${statusThemes[appt.status].tone}55`,
                    }}
                  >
                    {statusThemes[appt.status].label}
                  </span>
                </div>
                <div className="mt-4 grid gap-4 md:grid-cols-4 text-sm">
                  <div className="flex items-center gap-2" style={{ color: colors.text }}>
                    <Clock className="h-4 w-4" />
                    <div>
                      <p className="font-semibold">{appt.time}</p>
                      <p className="text-xs" style={getMutedText(theme)}>{appt.duration}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" style={{ color: colors.iconGold }} />
                    <p className="text-sm" style={{ color: colors.text }}>{appt.chair}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <UserRound className="h-4 w-4" style={{ color: colors.iconGold }} />
                    <p className="text-sm" style={{ color: colors.text }}>{appt.id}</p>
                  </div>
                  <div className="flex items-center justify-end">
                    <button
                      className="rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] transition-all hover:-translate-y-0.5"
                      style={getGoldButton(theme)}
                      onClick={() => setSelectedAppointment(appt)}
                    >
                      Open Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div
            className="rounded-[32px] border p-6 shadow-2xl transition-all"
            style={{
              ...getGlassCard(theme),
              borderColor: selectedAppointment ? colors.gold : colors.border,
            }}
          >
            {selectedAppointment ? (
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Sparkles className="h-5 w-5" style={{ color: colors.gold }} />
                  <div>
                    <p
                      className={`text-xs uppercase tracking-[0.3em] ${inter.className}`}
                      style={getMutedText(theme)}
                    >
                      Appointment Details
                    </p>
                    <h3
                      className={`text-xl font-semibold ${playfair.className}`}
                      style={{ color: colors.text }}
                    >
                      {selectedAppointment.client}
                    </h3>
                  </div>
                </div>
                <div className="rounded-3xl border p-4 space-y-3" style={{ borderColor: colors.border }}>
                  <div className="flex items-center justify-between text-sm">
                    <span style={{ color: colors.text }}>Time</span>
                    <span style={{ color: colors.gold }}>{selectedAppointment.time} · {selectedAppointment.duration}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span style={{ color: colors.text }}>Chair / Room</span>
                    <span style={getMutedText(theme)}>{selectedAppointment.chair}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span style={{ color: colors.text }}>Status</span>
                    <span style={{ color: statusThemes[selectedAppointment.status].tone }}>
                      {selectedAppointment.status}
                    </span>
                  </div>
                </div>

                <div>
                  <p className={`text-xs uppercase tracking-[0.3em] ${inter.className}`} style={getMutedText(theme)}>
                    Services checklist
                  </p>
                  <div className="mt-3 space-y-2">
                    {selectedAppointment.services.map((service) => (
                      <label
                        key={service}
                        className="flex items-center gap-3 rounded-2xl border px-4 py-3 text-sm"
                        style={{
                          borderColor: colors.border,
                          color: colors.text,
                        }}
                      >
                        <input type="checkbox" className="accent-[#D4AF37]" />
                        {service}
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <p className={`text-xs uppercase tracking-[0.3em] ${inter.className}`} style={getMutedText(theme)}>
                    Notes
                  </p>
                  <textarea
                    defaultValue={selectedAppointment.notes}
                    className="mt-3 w-full rounded-2xl px-4 py-3 text-sm outline-none"
                    rows={3}
                    style={{
                      background:
                        theme === "dark" ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.9)",
                      border: `1px solid ${colors.border}`,
                      color: colors.text,
                    }}
                  />
                </div>

                <div className="flex flex-col gap-3">
                  <button
                    className="w-full rounded-full px-5 py-3 text-sm font-semibold uppercase tracking-[0.3em]"
                    style={{
                      background: colors.gold,
                      color: "#0C0C0E",
                    }}
                  >
                    Mark as Completed
                  </button>
                  <button
                    className="w-full rounded-full px-5 py-3 text-sm font-semibold"
                    style={getGoldButton(theme)}
                  >
                    Share Updates with Client
                  </button>
                </div>
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center space-y-3 text-center">
                <Scissors className="h-10 w-10" style={{ color: colors.textMuted }} />
                <p className="text-sm" style={getMutedText(theme)}>
                  Select an appointment to view fast actions.
                </p>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

