"use client";

import React from "react";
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
import { Star, Target, CalendarCheck2, Users, Zap, BadgeCheck } from "lucide-react";

const performanceHighlights = {
  rating: 4.9,
  reviews: 128,
  score: 92,
  targetProgress: 82,
  badges: ["Top Stylist", "High Retail Sales", "Best Conversion"],
};

const personalInfo = [
  { label: "Phone Number", value: "+91 98200 12345" },
  { label: "Email ID", value: "ayesha.k@glamour.com" },
  { label: "Address", value: "34th Linking Road, Bandra West, Mumbai" },
  { label: "Emergency Contact", value: "Rhea Kapoor · +91 99300 22445" },
];

const employmentInfo = [
  { label: "Staff ID", value: "GLM-4589" },
  { label: "Department", value: "Hair & Luxe Rituals" },
  { label: "Shift Type", value: "Premium Day · 09:00–18:30" },
  { label: "Employment Type", value: "Full-Time" },
  { label: "Base Salary", value: "₹82,000 / month" },
];

const skills = [
  { name: "Balayage", level: "Expert" },
  { name: "Keratin Rituals", level: "Expert" },
  { name: "Bridal Makeup", level: "Intermediate" },
  { name: "Hair Sculpting", level: "Advanced" },
  { name: "Retail Styling", level: "Advanced" },
];

const certifications = [
  { name: "Kerastase Signature", status: "Verified" },
  { name: "Dyson Elite Finisher", status: "In Training" },
];

const documents = {
  bankStatus: "Verified",
  idProofs: [
    { name: "Aadhaar", status: "Uploaded" },
    { name: "PAN", status: "Uploaded" },
  ],
  lastVerified: "12 Nov 2025",
};

const activitySnapshot = {
  lastCheckIn: "28 Nov 2025 · 08:52 AM · Bandra Flagship",
  lastAppointment: "Luxury Balayage · Tara Singh · Completed 11:45 AM",
  lastIncentive: "₹6,500 retail bonus · released 24 Nov",
  lastFeedback: {
    text: "“Editorial finish and scalp ritual felt beyond premium.”",
    rating: 5,
  },
};

const badgeColors = ["#D4AF37", "#BF9B63", "#C3A878"];

export default function ProfilePerformancePage() {
  const { isLoading } = useAuth();
  const { theme } = useTheme();
  const colors = getGlamourColors(theme);

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center" style={getBackgroundStyle(theme)}>
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-t-transparent" style={{ borderColor: colors.iconGold }} />
      </div>
    );
  }

  return (
    <div className="relative min-h-screen overflow-hidden" style={getBackgroundStyle(theme)}>
      <div className="relative z-10 w-full p-4 sm:p-6 lg:p-8 space-y-8">
        <DashboardHeader
          title="My Profile & Performance"
          subtitle="Luxury-grade identity merged with performance intelligence."
          icon={Users}
          breadcrumbs={[{ label: "Home", href: "/Home" }, { label: "ESS Portal" }, { label: "Profile & Performance" }]}
        />

        {/* Identity Header */}
        <section className="rounded-[32px] border p-6 shadow-2xl" style={{ ...getGlassCard(theme), borderColor: colors.border }}>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-4">
              <div
                className="flex h-28 w-28 items-center justify-center rounded-full text-3xl font-semibold"
                style={{
                  border: `2px solid ${colors.gold}`,
                  background: theme === "dark" ? "rgba(18,18,20,0.9)" : "rgba(255,255,255,0.95)",
                  color: colors.text,
                }}
              >
                AK
              </div>
              <div>
                <h2 className={`text-3xl font-semibold ${playfair.className}`} style={{ color: colors.text }}>Ayesha Kapoor</h2>
                <p className={`text-sm ${inter.className}`} style={getMutedText(theme)}>Senior Hair Stylist · Glamour Bandra Flagship</p>
                <p className={`text-xs ${inter.className}`} style={getMutedText(theme)}>
                  Joined 12 Apr 2020 · Reporting to Devika Rao
                </p>
              </div>
            </div>
            <button className="rounded-full px-6 py-3 text-sm font-semibold" style={getGoldButton(theme)}>
              Edit Profile
            </button>
          </div>
        </section>

        {/* Performance Strip */}
        <section className="rounded-[32px] border p-6 shadow-2xl space-y-6" style={{ ...getGlassCard(theme), borderColor: colors.border }}>
          <div className="flex flex-wrap items-center gap-6">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl p-3" style={getIconWrapper(theme)}>
                <Star className="h-5 w-5" style={{ color: colors.gold }} />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.3em]" style={getMutedText(theme)}>Avg Rating</p>
                <p className={`text-2xl font-semibold ${playfair.className}`} style={{ color: colors.text }}>
                  {performanceHighlights.rating.toFixed(1)} / 5
                </p>
                <p className="text-xs" style={getMutedText(theme)}>
                  {performanceHighlights.reviews} verified reviews
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="rounded-2xl p-3" style={getIconWrapper(theme)}>
                <Target className="h-5 w-5" style={{ color: colors.gold }} />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.3em]" style={getMutedText(theme)}>Monthly Score</p>
                <p className={`text-2xl font-semibold ${inter.className}`} style={{ color: colors.text }}>
                  {performanceHighlights.score} / 100
                </p>
              </div>
            </div>
          </div>
          <div>
            <div className="flex items-center justify-between text-xs" style={{ color: colors.text }}>
              <span>Target vs Achievement</span>
              <span>{performanceHighlights.targetProgress}%</span>
            </div>
            <div className="mt-2 h-2 rounded-full" style={{ background: theme === "dark" ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.05)" }}>
              <div
                className="h-full rounded-full"
                style={{
                  width: `${performanceHighlights.targetProgress}%`,
                  background: `linear-gradient(90deg, ${colors.gold}, ${colors.iconGold})`,
                }}
              />
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            {performanceHighlights.badges.map((badge, idx) => (
              <span
                key={badge}
                className="rounded-full px-4 py-2 text-xs font-semibold"
                style={{
                  background: `${badgeColors[idx % badgeColors.length]}25`,
                  color: badgeColors[idx % badgeColors.length],
                  border: `1px solid ${badgeColors[idx % badgeColors.length]}55`,
                }}
              >
                {badge}
              </span>
            ))}
          </div>
        </section>

        {/* Profile Information */}
        <section className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-[32px] border p-6 shadow-2xl space-y-4" style={{ ...getGlassCard(theme), borderColor: colors.border }}>
            <p className={`text-xs uppercase tracking-[0.3em] ${inter.className}`} style={getMutedText(theme)}>Personal Information</p>
            {personalInfo.map((item) => (
              <div key={item.label}>
                <p className="text-xs uppercase tracking-[0.3em]" style={getMutedText(theme)}>
                  {item.label}
                </p>
                <p className="text-sm font-semibold" style={{ color: colors.text }}>
                  {item.value}
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-[32px] border p-6 shadow-2xl space-y-4" style={{ ...getGlassCard(theme), borderColor: colors.border }}>
            <p className={`text-xs uppercase tracking-[0.3em] ${inter.className}`} style={getMutedText(theme)}>Employment Details</p>
            {employmentInfo.map((item) => (
              <div key={item.label}>
                <p className="text-xs uppercase tracking-[0.3em]" style={getMutedText(theme)}>
                  {item.label}
                </p>
                <p className="text-sm font-semibold" style={{ color: colors.text }}>
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Skills & Certifications */}
        <section className="rounded-[32px] border p-6 shadow-2xl space-y-4" style={{ ...getGlassCard(theme), borderColor: colors.border }}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className={`text-xs uppercase tracking-[0.3em] ${inter.className}`} style={getMutedText(theme)}>Skills & Certifications</p>
              <p className={`text-lg font-semibold ${inter.className}`} style={{ color: colors.text }}>
                Performance-aligned competencies
              </p>
            </div>
            <button
              className="rounded-full px-4 py-2 text-xs font-semibold"
              style={{
                border: `1px solid ${colors.gold}`,
                color: colors.gold,
              }}
            >
              Request Skill Update
            </button>
          </div>
          <div className="flex flex-wrap gap-3">
            {skills.map((skill) => (
              <span key={skill.name} className="rounded-full border px-4 py-2 text-xs font-semibold" style={{ borderColor: colors.border, color: colors.text }}>
                {skill.name} · {skill.level}
              </span>
            ))}
          </div>
          <div className="flex flex-wrap gap-3 text-sm">
            {certifications.map((cert) => (
              <div key={cert.name} className="flex items-center gap-2 rounded-2xl border px-4 py-2" style={{ borderColor: colors.border }}>
                <BadgeCheck className="h-4 w-4" style={{ color: colors.gold }} />
                <span style={{ color: colors.text }}>{cert.name}</span>
                <span className="text-xs" style={getMutedText(theme)}>
                  {cert.status}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Documents & Bank Verification */}
        <section className="rounded-[32px] border p-6 shadow-2xl space-y-4" style={{ ...getGlassCard(theme), borderColor: colors.border }}>
          <p className={`text-xs uppercase tracking-[0.3em] ${inter.className}`} style={getMutedText(theme)}>Documents & Bank Verification</p>
          <div className="flex flex-wrap gap-4">
            <div className="rounded-2xl border p-4 flex-1 min-w-[220px]" style={{ borderColor: colors.border }}>
              <p className="text-xs uppercase tracking-[0.3em]" style={getMutedText(theme)}>Bank Status</p>
              <p className="text-sm font-semibold" style={{ color: colors.text }}>{documents.bankStatus}</p>
              <p className="text-xs" style={getMutedText(theme)}>Last verified {documents.lastVerified}</p>
            </div>
            {documents.idProofs.map((doc) => (
              <div key={doc.name} className="rounded-2xl border p-4 flex-1 min-w-[220px]" style={{ borderColor: colors.border }}>
                <p className="text-xs uppercase tracking-[0.3em]" style={getMutedText(theme)}>{doc.name}</p>
                <p className="text-sm font-semibold" style={{ color: colors.text }}>{doc.status}</p>
                <span className="text-xs" style={getMutedText(theme)}>Download · View</span>
              </div>
            ))}
          </div>
        </section>

        {/* Activity & Performance Snapshot */}
        <section className="rounded-[32px] border p-6 shadow-2xl space-y-4" style={{ ...getGlassCard(theme), borderColor: colors.border }}>
          <p className={`text-xs uppercase tracking-[0.3em] ${inter.className}`} style={getMutedText(theme)}>Activity & Performance Snapshot</p>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="flex items-center gap-3 rounded-2xl border p-4" style={{ borderColor: colors.border }}>
              <div className="rounded-2xl p-3" style={getIconWrapper(theme)}>
                <CalendarCheck2 className="h-5 w-5" style={{ color: colors.gold }} />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.3em]" style={getMutedText(theme)}>Last Check-In</p>
                <p className="text-sm font-semibold" style={{ color: colors.text }}>{activitySnapshot.lastCheckIn}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-2xl border p-4" style={{ borderColor: colors.border }}>
              <div className="rounded-2xl p-3" style={getIconWrapper(theme)}>
                <Users className="h-5 w-5" style={{ color: colors.gold }} />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.3em]" style={getMutedText(theme)}>Last Appointment</p>
                <p className="text-sm font-semibold" style={{ color: colors.text }}>{activitySnapshot.lastAppointment}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-2xl border p-4" style={{ borderColor: colors.border }}>
              <div className="rounded-2xl p-3" style={getIconWrapper(theme)}>
                <Zap className="h-5 w-5" style={{ color: colors.gold }} />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.3em]" style={getMutedText(theme)}>Last Incentive</p>
                <p className="text-sm font-semibold" style={{ color: colors.text }}>{activitySnapshot.lastIncentive}</p>
              </div>
            </div>
            <div className="rounded-2xl border p-4" style={{ borderColor: colors.border }}>
              <p className="text-xs uppercase tracking-[0.3em]" style={getMutedText(theme)}>Client Feedback</p>
              <p className="text-sm font-semibold" style={{ color: colors.text }}>
                {activitySnapshot.lastFeedback.text}
              </p>
              <div className="mt-2 flex items-center gap-1 text-xs" style={{ color: colors.gold }}>
                {Array.from({ length: activitySnapshot.lastFeedback.rating }).map((_, idx) => (
                  <Star key={idx} className="h-4 w-4 fill-current" />
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

