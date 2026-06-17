"use client";

import React, { useState } from "react";
import DashboardHeader from "@/components/header/DashboardHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Button from "@/components/ui/button/Button";
import Select from "@/components/form/Select";
import Input from "@/components/form/input/InputField";
import TextArea from "@/components/form/input/TextArea";
import {
  BadgePercent,
  ClipboardCheck,
  Droplet,
  HeartPulse,
  Home,
  ShieldCheck,
  Sparkles,
  TimerReset,
  UserRound,
} from "lucide-react";

const patchServices = [
  { value: "balayage", label: "Balayage Lightening" },
  { value: "vivid", label: "Vivid Fashion Color" },
  { value: "keratin", label: "Keratin+Gloss Combo" },
  { value: "brow-lam", label: "Brow Lamination" },
];

const stylists = [
  { value: "kaya", label: "Kaya Arora · Senior Colorist" },
  { value: "noor", label: "Noor Sheikh · Texture Lead" },
  { value: "zuri", label: "Zuri Menon · Creative Pod" },
];

const safetyGuidelines = [
  {
    title: "Salon chemical guardrails",
    description: "Bookings close 48 hours prior so stylists can approve premium color or texture upgrades.",
    icon: ShieldCheck,
  },
  {
    title: "Express lounge flow",
    description: "Drop in under 10 minutes—concierge logs the sample and you resume errands instantly.",
    icon: TimerReset,
  },
  {
    title: "Manager-led HR coverage",
    description: "Ops manager maintains all records—no separate HR / IT hand-off required.",
    icon: HeartPulse,
  },
];

const salonNavItems = [
  { label: "Salon Overview", caption: "Floors & lounges", icon: Home },
  { label: "Patch Tests", caption: "Allergy matrix", icon: Droplet, active: true },
  { label: "VIP Memberships", caption: "Rewards & perks", icon: BadgePercent },
  { label: "Stylist Pods", caption: "Schedules & payroll", icon: UserRound },
];

const salonHighlights = [
  { label: "Patch tests today", value: "18 guests", change: "+5 walk-ins", icon: Droplet, accent: "text-rose-600 bg-rose-50 border-rose-100" },
  { label: "Managed by ops", value: "1 lead · 4 pods", change: "HR escalations handled in-salon", icon: UserRound, accent: "text-indigo-600 bg-indigo-50 border-indigo-100" },
  { label: "VIP color plans", value: "32 active", change: "Renewals closing this week", icon: Sparkles, accent: "text-amber-600 bg-amber-50 border-amber-100" },
];

const upcomingPatchTests = [
  { client: "Riya Sharma", service: "Balayage sensitivity", stylist: "Kaya · Pod A", slot: "Today · 3:30 PM", status: "Confirmed" },
  { client: "Mila Kapoor", service: "Keratin + gloss", stylist: "Noor · Pod C", slot: "Today · 5:15 PM", status: "Awaiting client" },
  { client: "Zaid Rahman", service: "Vivid fashion color", stylist: "Zuri · Pod B", slot: "Tomorrow · 11:00 AM", status: "Scheduled" },
];

const managerChecklist = [
  { task: "Review sensitivity notes before toning bars open", due: "09:30 AM" },
  { task: "Sync brow lamination patch queue with membership perks", due: "01:00 PM" },
  { task: "Close walk-in approvals in POS & CRM", due: "06:00 PM" },
];

export default function PatchTestBookingPage() {
  const [form, setForm] = useState({
    service: "",
    stylist: "",
    date: "",
    time: "",
    notes: "",
  });

  const timeSlots = ["10:15 AM", "12:00 PM", "02:45 PM", "04:30 PM", "06:15 PM"];

  return (
    <div className="space-y-8">
      <DashboardHeader
        title="Salon Patch Lab"
        subtitle="Salon-first patch testing with concierge logging, mock CRM sync, and manager-led approval routing."
        icon={ShieldCheck}
        size="md"
        breadcrumbs={[
          { label: "Customer Self-Service", href: "/customer-self-service" },
          { label: "Salon Patch Lab" },
        ]}
      />

      <div className="grid gap-6 lg:grid-cols-[260px_minmax(0,1fr)]">
        <aside className="space-y-6">
          <Card className="border-none shadow-none">
            <CardContent className="rounded-[26px] border border-slate-100 p-5 shadow-[0_35px_90px_-65px_rgba(15,23,42,0.55)]">
              <p className="text-xs font-semibold uppercase text-slate-500">Salon Cluster</p>
              <h3 className="mt-2 text-lg font-semibold text-slate-900">Luxe Labs · Bandra</h3>
              <p className="text-sm text-slate-500">Manager Aman Gill routes all HR style approvals directly—no IT or HR queues involved.</p>
              <div className="mt-4 flex items-center gap-3 rounded-2xl bg-slate-50 p-3">
                <div className="rounded-xl bg-slate-900 px-3 py-2 text-xs font-semibold text-white">Manager on duty</div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">Aman Gill</p>
                  <p className="text-xs text-slate-500">Ops + HR coverage</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-none">
            <CardContent className="rounded-[26px] border border-slate-100 p-4 shadow-[0_30px_90px_-70px_rgba(15,23,42,0.55)] space-y-2">
              {salonNavItems.map((item) => (
                <button
                  key={item.label}
                  className={`flex w-full items-center gap-3 rounded-2xl px-3 py-2 text-left transition ${
                    item.active
                      ? "bg-slate-900 text-white shadow-lg shadow-slate-900/20"
                      : "text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  <span className={`inline-flex h-9 w-9 items-center justify-center rounded-xl ${item.active ? "bg-white/15" : "bg-slate-100 text-slate-600"}`}>
                    <item.icon className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold">{item.label}</p>
                    <p className="text-xs text-slate-400">{item.caption}</p>
                  </div>
                </button>
              ))}
            </CardContent>
          </Card>

          <Card className="border-none shadow-none">
            <CardContent className="rounded-[26px] border border-slate-100 p-5 shadow-[0_35px_90px_-70px_rgba(15,23,42,0.55)] space-y-4">
              <div className="flex items-center gap-3">
                <ClipboardCheck className="h-5 w-5 text-blue-600" />
                <div>
                  <p className="text-sm font-semibold text-slate-900">Manager checklist</p>
                  <p className="text-xs text-slate-500">Mock tasks auto-reset daily</p>
                </div>
              </div>
              <div className="space-y-3">
                {managerChecklist.map((item) => (
                  <div key={item.task} className="rounded-2xl bg-slate-50 p-3">
                    <p className="text-sm font-semibold text-slate-900">{item.task}</p>
                    <p className="text-xs text-slate-500">Due by {item.due}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </aside>

        <div className="space-y-6">
          <div className="grid gap-4 md:grid-cols-3">
            {salonHighlights.map((card) => (
              <Card key={card.label} className="border-none shadow-none">
                <CardContent className="rounded-[24px] border border-slate-100 p-5 shadow-[0_35px_90px_-65px_rgba(15,23,42,0.5)]">
                  <div className={`inline-flex h-10 w-10 items-center justify-center rounded-2xl border ${card.accent}`}>
                    <card.icon className="h-5 w-5" />
                  </div>
                  <p className="mt-4 text-xs font-semibold uppercase text-slate-500">{card.label}</p>
                  <p className="text-2xl font-semibold text-slate-900">{card.value}</p>
                  <p className="text-sm text-slate-500">{card.change}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <section className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
            <Card className="border-none shadow-none">
              <CardHeader>
                <CardTitle className="text-slate-900">Book salon patch test</CardTitle>
                <p className="text-sm text-slate-500">
                  Capture salon-safe approvals with mock CRM sync. Manager signs off instantly—no IT or HR flow required.
                </p>
              </CardHeader>
              <CardContent className="space-y-4 rounded-[28px] border border-slate-100 p-6 shadow-[0_35px_90px_-65px_rgba(15,23,42,0.55)]">
                <div>
                  <label className="text-sm font-medium text-slate-700">Service</label>
                  <Select options={patchServices} placeholder="Select service" onChange={(value) => setForm((prev) => ({ ...prev, service: value }))} />
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-700">Preferred stylist pod</label>
                  <Select options={stylists} placeholder="Select stylist" onChange={(value) => setForm((prev) => ({ ...prev, stylist: value }))} />
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <label className="text-sm font-medium text-slate-700">Date</label>
                    <Input type="date" onChange={(e) => setForm((prev) => ({ ...prev, date: e.target.value }))} />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-slate-700">Time</label>
                    <Select
                      options={timeSlots.map((slot) => ({ value: slot, label: slot }))}
                      placeholder="Select slot"
                      onChange={(value) => setForm((prev) => ({ ...prev, time: value }))}
                    />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-700">Notes</label>
                  <TextArea
                    rows={3}
                    placeholder="Mention current sensitivity, medication, or VIP preferences"
                    onChange={(value) => setForm((prev) => ({ ...prev, notes: value }))}
                  />
                </div>
                <div className="flex flex-wrap justify-end gap-3 pt-2">
                  <Button
                    variant="outline"
                    className="rounded-full border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-600 hover:border-blue-300 hover:text-blue-600"
                  >
                    Save lounge draft
                  </Button>
                  <Button
                    disabled={!form.service || !form.stylist || !form.date || !form.time}
                    className="rounded-full bg-[#2563eb] px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-200/80 disabled:opacity-60"
                  >
                    Submit patch test
                  </Button>
                </div>
              </CardContent>
            </Card>

            <div className="space-y-4">
              {safetyGuidelines.map((item) => (
                <Card key={item.title} className="border-none shadow-none">
                  <CardContent className="flex gap-4 rounded-[24px] border border-slate-100 p-5 shadow-[0_35px_90px_-65px_rgba(15,23,42,0.5)]">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                      <item.icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-semibold text-slate-900">{item.title}</p>
                      <p className="text-sm text-slate-500">{item.description}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          <section className="grid gap-6 lg:grid-cols-2">
            <Card className="border-none shadow-none">
              <CardHeader>
                <CardTitle className="text-slate-900">Upcoming patch tests (mock data)</CardTitle>
                <p className="text-sm text-slate-500">Auto-refreshes with CRM integrations later—currently populated with sample guests.</p>
              </CardHeader>
              <CardContent className="space-y-4 rounded-[28px] border border-slate-100 p-6 shadow-[0_35px_90px_-65px_rgba(15,23,42,0.55)]">
                {upcomingPatchTests.map((item) => (
                  <div key={item.client} className="flex items-center justify-between rounded-2xl bg-slate-50 p-4">
                    <div>
                      <p className="text-sm font-semibold text-slate-900">{item.client}</p>
                      <p className="text-xs text-slate-500">{item.service}</p>
                      <p className="text-xs text-slate-400">{item.stylist}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-slate-900">{item.slot}</p>
                      <p className="text-xs text-slate-500">{item.status}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="border-none shadow-none">
              <CardHeader>
                <CardTitle className="text-slate-900">Concierge playbook</CardTitle>
                <p className="text-sm text-slate-500">Use this quick script when guests walk in for checks.</p>
              </CardHeader>
              <CardContent className="space-y-4 rounded-[28px] border border-slate-100 p-6 shadow-[0_35px_90px_-65px_rgba(15,23,42,0.55)]">
                <div className="rounded-2xl bg-slate-50 p-4">
                  <p className="text-sm font-semibold text-slate-900">1. Welcome & lounge</p>
                  <p className="text-sm text-slate-500">Confirm membership tier, offer infused water, and set expectations for under 10 minutes.</p>
                </div>
                <div className="rounded-2xl bg-slate-50 p-4">
                  <p className="text-sm font-semibold text-slate-900">2. Capture notes</p>
                  <p className="text-sm text-slate-500">Record sensitivity notes + products used last week so stylists tailor their formula.</p>
                </div>
                <div className="rounded-2xl bg-slate-50 p-4">
                  <p className="text-sm font-semibold text-slate-900">3. Manager approval</p>
                  <p className="text-sm text-slate-500">Ops manager signs digitally. Keep HR/IT out of the flow unless there’s an escalation.</p>
                </div>
              </CardContent>
            </Card>
          </section>
        </div>
      </div>
    </div>
  );
}
