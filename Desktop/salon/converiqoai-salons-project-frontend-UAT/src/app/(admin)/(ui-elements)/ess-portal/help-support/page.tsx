"use client";

import React, { useMemo, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useTheme } from "@/context/ThemeContext";
import DashboardHeader from "@/components/header/DashboardHeader";
import {
  getBackgroundStyle,
  getGlamourColors,
  getGlassCard,
  getGoldButton,
  getPillStyle,
  getMutedText,
  playfair,
  inter,
} from "@/utils/glamourTheme";
import { LifeBuoy, ShieldCheck, MessageSquare, Zap, PhoneCall } from "lucide-react";

const tickets = [
  { id: "TCK-9021", subject: "Salon POS glitch", category: "IT", status: "Open", priority: "High" },
  { id: "TCK-9022", subject: "Product mismatch", category: "Product", status: "In Progress", priority: "Medium" },
  { id: "TCK-9023", subject: "Shift roster update", category: "HR", status: "Resolved", priority: "Low" },
];

const categories = ["All", "HR", "IT", "Equipment", "Product"] as const;

const supportKPIs = [
  { label: "Open tickets", value: "12", meta: "3 escalations", tone: "default" },
  { label: "Avg first response", value: "22m", meta: "Target 30m", tone: "neutral" },
  { label: "SLA compliance", value: "96%", meta: "Goal 95%", tone: "success" },
  { label: "CSAT (7d)", value: "4.8/5", meta: "42 surveys", tone: "success" },
];

const timeline = [
  { time: "09:15", headline: "TCK-9024 escalated", detail: "Thermal printer outage · Bandra flagship" },
  { time: "11:40", headline: "SLA reminder", detail: "Product mismatch pending merchandising approval" },
  { time: "13:05", headline: "Roster ticket closed", detail: "HR schedule shared with Powai stylists" },
];

const conciergeContacts = [
  { label: "Field IT command", number: "+91 98209 44567", window: "06:00 – 00:00 IST" },
  { label: "Retail product desk", number: "+91 98330 12845", window: "09:00 – 21:00 IST" },
];

export default function HelpSupportPage() {
  const { isLoading } = useAuth();
  const { theme } = useTheme();
  const colors = getGlamourColors(theme);
  const [selectedCategory, setSelectedCategory] = useState<(typeof categories)[number]>("All");
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ category: "HR", priority: "Low", subject: "", description: "" });
  const [submitted, setSubmitted] = useState(false);

  const filteredTickets = useMemo(() => {
    if (selectedCategory === "All") return tickets;
    return tickets.filter((ticket) => ticket.category === selectedCategory);
  }, [selectedCategory]);

  const handleFormChange = (key: keyof typeof form, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    setShowModal(false);
    setForm({ category: "HR", priority: "Low", subject: "", description: "" });
  };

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
          title="Help & Support"
          subtitle="Reliable, enterprise-grade ticket desk."
          icon={LifeBuoy}
          breadcrumbs={[{ label: 'Home', href: '/Home' }, { label: 'ESS Portal' }, { label: 'Help & Support' }]}
          actions={(
            <button
              className="rounded-full px-4 py-2 text-sm font-semibold shadow-lg transition hover:-translate-y-0.5"
              style={getGoldButton(theme)}
              onClick={() => setShowModal(true)}
            >
              Raise New Ticket
            </button>
          )}
        />

        {submitted && (
          <div
            className="rounded-2xl border px-4 py-3 text-sm"
            style={{
              borderColor: `${colors.gold}80`,
              background: theme === "dark" ? `${colors.gold}12` : `${colors.gold}18`,
              color: colors.gold,
            }}
          >
            Ticket submitted. Concierge desk has the baton.
          </div>
        )}

        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {supportKPIs.map((kpi) => (
            <div
              key={kpi.label}
              className="rounded-3xl border p-5 shadow-xl transition hover:-translate-y-0.5"
              style={{ ...getGlassCard(theme), borderColor: kpi.tone === "success" ? colors.gold : colors.border }}
            >
              <p className={`text-xs uppercase tracking-[0.3em] ${inter.className}`} style={getMutedText(theme)}>
                {kpi.label}
              </p>
              <p className={`mt-2 text-3xl font-semibold ${playfair.className}`} style={{ color: colors.text }}>
                {kpi.value}
              </p>
              <p className={`text-xs ${inter.className}`} style={getMutedText(theme)}>
                {kpi.meta}
              </p>
            </div>
          ))}
        </section>

        <section className="grid gap-6 xl:grid-cols-[minmax(0,0.65fr)_minmax(0,0.35fr)]">
          <div className="rounded-[32px] border p-6 shadow-2xl" style={{ ...getGlassCard(theme), borderColor: colors.border }}>
            <div className="flex flex-wrap items-center gap-3">
              {categories.map((category) => (
                <button
                  key={category}
                  className="text-sm font-semibold"
                  style={getPillStyle(theme, selectedCategory === category)}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
            <div className="mt-6 space-y-3">
              {filteredTickets.map((ticket) => (
                <div
                  key={ticket.id}
                  className="rounded-2xl border p-4 flex flex-wrap items-center justify-between gap-4"
                  style={{ borderColor: colors.border }}
                >
                  <div>
                    <p className="text-sm font-semibold" style={{ color: colors.text }}>{ticket.subject}</p>
                    <p className="text-xs" style={getMutedText(theme)}>{ticket.id} · {ticket.category}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-semibold" style={{ color: colors.gold }}>{ticket.status}</span>
                    <span className="rounded-full border px-3 py-1 text-xs font-semibold" style={{ borderColor: colors.border, color: colors.text }}>
                      {ticket.priority}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-[32px] border p-6 shadow-2xl" style={{ ...getGlassCard(theme), borderColor: colors.border }}>
              <div className="flex items-center gap-3">
                <div className="rounded-2xl p-3" style={{ ...getGlassCard(theme), background: `rgba(212,175,55,0.2)` }}>
                  <ShieldCheck className="h-5 w-5" style={{ color: colors.gold }} />
                </div>
                <div>
                  <p className={`text-xs uppercase tracking-[0.3em] ${inter.className}`} style={getMutedText(theme)}>Service pledge</p>
                  <h3 className={`text-xl font-semibold ${playfair.className}`} style={{ color: colors.text }}>Live SLA timeline</h3>
                </div>
              </div>
              <div className="mt-6 space-y-4">
                {timeline.map((item) => (
                  <div key={item.time} className="flex gap-4">
                    <div>
                      <p className="text-xs font-semibold" style={{ color: colors.gold }}>{item.time}</p>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold" style={{ color: colors.text }}>{item.headline}</p>
                      <p className="text-xs" style={getMutedText(theme)}>{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[32px] border p-6 shadow-2xl space-y-4" style={{ ...getGlassCard(theme), borderColor: colors.border }}>
              <div className="flex items-center gap-3">
                <div className="rounded-2xl p-3" style={{ ...getGlassCard(theme), background: `rgba(212,175,55,0.2)` }}>
                  <PhoneCall className="h-5 w-5" style={{ color: colors.gold }} />
                </div>
                <div>
                  <p className={`text-xs uppercase tracking-[0.3em] ${inter.className}`} style={getMutedText(theme)}>Concierge desk</p>
                  <h3 className={`text-xl font-semibold ${playfair.className}`} style={{ color: colors.text }}>Escalation routes</h3>
                </div>
              </div>
              <div className="space-y-4">
                {conciergeContacts.map((contact) => (
                  <div key={contact.label} className="rounded-2xl border p-4" style={{ borderColor: colors.border }}>
                    <p className="text-sm font-semibold" style={{ color: colors.text }}>{contact.label}</p>
                    <p className="text-lg" style={{ color: colors.gold }}>{contact.number}</p>
                    <p className="text-xs" style={getMutedText(theme)}>{contact.window}</p>
                  </div>
                ))}
              </div>
              <button className="w-full rounded-full px-5 py-3 text-sm font-semibold" style={getGoldButton(theme)} onClick={() => setShowModal(true)}>
                Page support captain
              </button>
            </div>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-[minmax(0,0.6fr)_minmax(0,0.4fr)]">
          <div className="rounded-[32px] border p-6 shadow-2xl space-y-4" style={{ ...getGlassCard(theme), borderColor: colors.border }}>
            <div className="flex items-center gap-3">
              <div className="rounded-2xl p-3" style={{ ...getGlassCard(theme), background: `rgba(212,175,55,0.2)` }}>
                <MessageSquare className="h-5 w-5" style={{ color: colors.gold }} />
              </div>
              <div>
                <p className={`text-xs uppercase tracking-[0.3em] ${inter.className}`} style={getMutedText(theme)}>Quick responses</p>
                <h3 className={`text-xl font-semibold ${playfair.className}`} style={{ color: colors.text }}>Most referenced solutions</h3>
              </div>
            </div>
            <div className="space-y-3 text-sm" style={{ color: colors.text }}>
              <div className="rounded-2xl border p-4" style={{ borderColor: colors.border }}>POS restart macro · 3 guided steps · Avg 7 min</div>
              <div className="rounded-2xl border p-4" style={{ borderColor: colors.border }}>Retail SKU mismatch checklist · attach photos + manager note</div>
              <div className="rounded-2xl border p-4" style={{ borderColor: colors.border }}>Shift roster SOP · HR template + Loom walkthrough</div>
            </div>
          </div>
          <div className="rounded-[32px] border p-6 shadow-2xl space-y-4" style={{ ...getGlassCard(theme), borderColor: colors.border }}>
            <div className="flex items-center gap-3">
              <div className="rounded-2xl p-3" style={{ ...getGlassCard(theme), background: `rgba(212,175,55,0.2)` }}>
                <Zap className="h-5 w-5" style={{ color: colors.gold }} />
              </div>
              <div>
                <p className={`text-xs uppercase tracking-[0.3em] ${inter.className}`} style={getMutedText(theme)}>Automation updates</p>
                <h3 className={`text-xl font-semibold ${playfair.className}`} style={{ color: colors.text }}>Playbooks live in ESS</h3>
              </div>
            </div>
            <ul className="space-y-3 text-sm" style={{ color: colors.text }}>
              <li className="rounded-2xl border p-4" style={{ borderColor: colors.border }}>Auto-assign field IT for printer issues based on GPS radius.</li>
              <li className="rounded-2xl border p-4" style={{ borderColor: colors.border }}>Product mismatch workflow auto-collects inventory audit photos.</li>
              <li className="rounded-2xl border p-4" style={{ borderColor: colors.border }}>HR approvals now ping branch managers via mobile push.</li>
            </ul>
          </div>
        </section>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/60 px-4">
          <div className="w-full max-w-2xl rounded-[32px] border p-6 shadow-2xl space-y-4" style={{ ...getGlassCard(theme), borderColor: colors.gold }}>
            <div className="flex items-center justify-between">
              <div>
                <p className={`text-xs uppercase tracking-[0.3em] ${inter.className}`} style={getMutedText(theme)}>Raise ticket</p>
                <h3 className={`text-2xl font-semibold ${playfair.className}`} style={{ color: colors.text }}>Support concierge</h3>
              </div>
              <button
                className="rounded-full px-3 py-1 text-xs font-semibold"
                style={{ border: `1px solid ${colors.border}`, color: colors.text }}
                onClick={() => setShowModal(false)}
              >
                Close
              </button>
            </div>
            <form className="grid gap-4 md:grid-cols-2" onSubmit={handleSubmit}>
              <div>
                <label className="text-xs uppercase tracking-[0.3em]" style={getMutedText(theme)}>Category</label>
                <select
                  value={form.category}
                  onChange={(event) => handleFormChange("category", event.target.value)}
                  className="mt-2 w-full rounded-2xl px-4 py-3 text-sm outline-none"
                  style={{
                    background: theme === "dark" ? "rgba(18,18,20,0.85)" : "rgba(255,255,255,0.9)",
                    border: `1px solid ${colors.border}`,
                    color: colors.text,
                  }}
                >
                  <option>HR</option>
                  <option>IT</option>
                  <option>Equipment</option>
                  <option>Product</option>
                </select>
              </div>
              <div>
                <label className="text-xs uppercase tracking-[0.3em]" style={getMutedText(theme)}>Priority</label>
                <select
                  value={form.priority}
                  onChange={(event) => handleFormChange("priority", event.target.value)}
                  className="mt-2 w-full rounded-2xl px-4 py-3 text-sm outline-none"
                  style={{
                    background: theme === "dark" ? "rgba(18,18,20,0.85)" : "rgba(255,255,255,0.9)",
                    border: `1px solid ${colors.border}`,
                    color: colors.text,
                  }}
                >
                  <option>Low</option>
                  <option>Medium</option>
                  <option>High</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="text-xs uppercase tracking-[0.3em]" style={getMutedText(theme)}>Subject</label>
                <input
                  type="text"
                  value={form.subject}
                  onChange={(event) => handleFormChange("subject", event.target.value)}
                  className="mt-2 w-full rounded-2xl px-4 py-3 text-sm outline-none"
                  style={{
                    background: theme === "dark" ? "rgba(18,18,20,0.85)" : "rgba(255,255,255,0.9)",
                    border: `1px solid ${colors.border}`,
                    color: colors.text,
                  }}
                />
              </div>
              <div className="md:col-span-2">
                <label className="text-xs uppercase tracking-[0.3em]" style={getMutedText(theme)}>Description</label>
                <textarea
                  rows={4}
                  value={form.description}
                  onChange={(event) => handleFormChange("description", event.target.value)}
                  className="mt-2 w-full rounded-2xl px-4 py-3 text-sm outline-none"
                  style={{
                    background: theme === "dark" ? "rgba(18,18,20,0.85)" : "rgba(255,255,255,0.9)",
                    border: `1px solid ${colors.border}`,
                    color: colors.text,
                  }}
                />
              </div>
              <div className="md:col-span-2">
                <label className="text-xs uppercase tracking-[0.3em]" style={getMutedText(theme)}>Attachment</label>
                <input type="file" className="mt-2 w-full text-sm" />
              </div>
              <div className="md:col-span-2 flex flex-col gap-3 md:flex-row">
                <button
                  type="submit"
                  className="w-full rounded-full px-5 py-3 text-sm font-semibold"
                  style={{ background: colors.gold, color: theme === "dark" ? "#0C0C0E" : "#1F140C" }}
                >
                  Submit Ticket
                </button>
                <button
                  type="button"
                  className="w-full rounded-full px-5 py-3 text-sm font-semibold"
                  style={getGoldButton(theme)}
                  onClick={() => setShowModal(false)}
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

