"use client";

import React from "react";
import { useAuth } from "@/hooks/useAuth";
import { useTheme } from "@/context/ThemeContext";
import DashboardHeader from "@/components/header/DashboardHeader";
import { getBackgroundStyle, getGlamourColors, getGlassCard, getMutedText, getIconWrapper, inter } from "@/utils/glamourTheme";
import { PlayCircle, BookOpen } from "lucide-react";

const trainingVideos = [
  { title: "Luxury Blowout Ritual", duration: "12 min", status: "Completed" },
  { title: "VIP Retail Storytelling", duration: "18 min", status: "In Progress" },
  { title: "Bridal Calm Protocol", duration: "22 min", status: "Not Started" },
];

const certifications = [
  { title: "Kerastase Signature", validity: "Valid till Jul 2026", status: "Active" },
  { title: "Bridal Concierge Lead", validity: "Valid till Nov 2025", status: "Renewal due" },
];

const skills = [
  { label: "Balayage", level: "Expert" },
  { label: "Luxury Retail", level: "Advanced" },
  { label: "Scalp Therapy", level: "Intermediate" },
  { label: "Concierge Rituals", level: "Advanced" },
];

const assessments = [
  { name: "Colour Theory Assessment", score: "94%", date: "Nov 2025" },
  { name: "Retail Roleplay", score: "88%", date: "Oct 2025" },
];

export default function TrainingPage() {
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
          title="Training & Skills"
          subtitle="Modern, educational, premium — your learning runway."
          icon={BookOpen}
          breadcrumbs={[{ label: 'Home', href: '/Home' }, { label: 'ESS Portal' }, { label: 'Training' }]}
        />

        <section className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-[32px] border p-6 shadow-2xl space-y-4" style={{ ...getGlassCard(theme), borderColor: colors.border }}>
            <p className={`text-xs uppercase tracking-[0.3em] ${inter.className}`} style={getMutedText(theme)}>Training videos</p>
            {trainingVideos.map((video) => (
              <div key={video.title} className="rounded-2xl border p-4 flex items-center justify-between" style={{ borderColor: colors.border }}>
                <div className="flex items-center gap-3">
                  <div className="rounded-2xl p-3" style={{ ...getIconWrapper(theme), background: "transparent" }}>
                    <PlayCircle className="h-5 w-5" style={{ color: colors.gold }} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold" style={{ color: colors.text }}>{video.title}</p>
                    <p className="text-xs" style={getMutedText(theme)}>{video.duration}</p>
                  </div>
                </div>
                <span className="text-xs font-semibold" style={{ color: colors.gold }}>{video.status}</span>
              </div>
            ))}
          </div>

          <div className="rounded-[32px] border p-6 shadow-2xl space-y-4" style={{ ...getGlassCard(theme), borderColor: colors.border }}>
            <p className={`text-xs uppercase tracking-[0.3em] ${inter.className}`} style={getMutedText(theme)}>Certification status</p>
            {certifications.map((cert) => (
              <div key={cert.title} className="rounded-2xl border p-4 flex items-center justify-between" style={{ borderColor: colors.border }}>
                <div>
                  <p className="text-sm font-semibold" style={{ color: colors.text }}>{cert.title}</p>
                  <p className="text-xs" style={getMutedText(theme)}>{cert.validity}</p>
                </div>
                <span className="text-xs font-semibold" style={{ color: colors.gold }}>{cert.status}</span>
              </div>
            ))}
            <div className="rounded-2xl border-dashed border px-4 py-3 text-sm" style={{ borderColor: colors.gold, color: colors.text }}>
              Upcoming certification: Dyson Elite Finisher · Dec 12
            </div>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-[32px] border p-6 shadow-2xl" style={{ ...getGlassCard(theme), borderColor: colors.border }}>
            <p className={`text-xs uppercase tracking-[0.3em] ${inter.className}`} style={getMutedText(theme)}>Skill tags</p>
            <div className="mt-4 flex flex-wrap gap-3">
              {skills.map((skill) => (
                <span key={skill.label} className="rounded-full border px-4 py-2 text-xs font-semibold" style={{ borderColor: colors.border, color: colors.text }}>
                  {skill.label} · {skill.level}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-[32px] border p-6 shadow-2xl space-y-4" style={{ ...getGlassCard(theme), borderColor: colors.border }}>
            <p className={`text-xs uppercase tracking-[0.3em] ${inter.className}`} style={getMutedText(theme)}>Assessment results</p>
            {assessments.map((assessment) => (
              <div key={assessment.name} className="rounded-2xl border p-4 flex items-center justify-between" style={{ borderColor: colors.border }}>
                <div>
                  <p className="text-sm font-semibold" style={{ color: colors.text }}>{assessment.name}</p>
                  <p className="text-xs" style={getMutedText(theme)}>{assessment.date}</p>
                </div>
                <span className="text-sm font-semibold" style={{ color: colors.gold }}>{assessment.score}</span>
              </div>
            ))}
            <div className="rounded-2xl border border-dashed px-4 py-3 text-sm" style={{ borderColor: colors.gold, color: colors.text }}>
              Next assessment unlocks Platinum Mentor badge.
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

