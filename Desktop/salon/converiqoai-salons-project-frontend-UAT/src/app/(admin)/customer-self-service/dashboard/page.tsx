"use client";

import React from "react";
import { useRouter } from "next/navigation";
import DashboardHeader from "@/components/header/DashboardHeader";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import Button from "@/components/ui/button/Button";
import {
  CalendarDays,
  BookOpenCheck,
  ScanEye,
  Sparkles,
  UploadCloud,
  MessageCircleWarning,
  Gem,
  CreditCard,
  Users,
  Droplet,
  ClipboardCheck,
  BadgePercent,
  HeartPulse,
} from "lucide-react";

import { useCustomerData } from "@/hooks/useCustomerData";
import { motion } from "framer-motion";

const quickActions = [
  {
    title: "Book Appointment",
    description: "Schedule your next visit in seconds",
    icon: CalendarDays,
    href: "/customer-self-service/appointments",
  },
  {
    title: "My Appointments",
    description: "Track upcoming and past visits",
    icon: BookOpenCheck,
    href: "/customer-self-service/appointments",
  },
  {
    title: "Patch Test",
    description: "Keep your skin-safe profile updated",
    icon: ScanEye,
    href: "/customer-self-service/patch-test",
  },
  {
    title: "AI Style Advisor",
    description: "Let AI curate fresh looks for you",
    icon: Sparkles,
    href: "/customer-self-service/ai-style-advisor",
  },
  {
    title: "Upload Reference",
    description: "Share inspiration images with stylists",
    icon: UploadCloud,
    href: "/customer-self-service/upload-reference",
  },
  {
    title: "Raise Complaint",
    description: "Report any service issue instantly",
    icon: MessageCircleWarning,
    href: "/customer-self-service/complaints",
  },
  {
    title: "Membership",
    description: "Review rewards, perks, and renewal",
    icon: Gem,
    href: "/customer-self-service/membership",
  },
  {
    title: "Payment History",
    description: "Download invoices and track dues",
    icon: CreditCard,
    href: "/customer-self-service/payments",
  },
];

const membershipStatus = {
  tier: "Luxe Diamond",
  points: 12650,
  renewalDate: "15 Jan 2026",
  perks: ["Unlimited blow-dry add-ons", "Priority weekend slots", "Complimentary product hamper"],
};

const recommendations = [
  {
    title: "Holiday Radiance Combo",
    savings: "Save 18%",
    description: "Hair spa + gloss treatment tailored for winter dryness.",
  },
  {
    title: "New Stylist Spotlight",
    savings: "Get 1 add-on free",
    description: "Try senior stylist Alicia for creative color placements.",
  },
  {
    title: "Member Exclusive Retail",
    savings: "Flat 20%",
    description: "Kerastase home-care kits curated for your hair goals.",
  },
];
const heroMetrics = [
  {
    label: "Upcoming visits",
    value: "02",
    meta: "+12% vs last week",
  },
  {
    label: "Active plans",
    value: "01",
    meta: "Memberships in good standing",
  },
  {
    label: "New offers",
    value: "03",
    meta: "Personalized suggestions",
  },
];

const patchProfile = {
  lastTest: "18 Nov 2025",
  approvedFor: ["Balayage vivid", "Keratin+Gloss", "Brow lamination"],
  restrictions: ["No ammonia-heavy lifts", "Avoid latex adhesives"],
  concierge: "Handled by Salon Patch Lab – Bandra",
};

const openRequests = [
  { id: 11, title: "Patch test follow-up", channel: "Salon concierge", eta: "Today · 07:00 PM", status: "Awaiting stylist" },
  { id: 12, title: "Membership perk upgrade", channel: "Manager Aman", eta: "Tomorrow · 11:00 AM", status: "Queued" },
  { id: 13, title: "Product hamper delivery", channel: "Guest services", eta: "Dispatched", status: "Out for delivery" },
];

export default function CustomerDashboardPage() {
  const router = useRouter();
  const { appointments, loading } = useCustomerData();

  // Process appointments for display
  const now = new Date();

  // Find next upcoming appointment
  const upcoming = appointments.find(apt => {
    const aptDate = new Date(`${apt.date}T${apt.time}`);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return aptDate > now && (apt.status === 'confirmed' || apt.status === 'pending');
  });

  // Recent visits (past appointments)
  const salonVisits = appointments
    .filter(apt => {
      const aptDate = new Date(`${apt.date}T${apt.time}`);
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      return aptDate < now;
    })
    .slice(0, 3)
    .map(apt => ({
      id: apt.id,
      service: apt.service_name,
      stylist: "Salon Stylist", // Backend doesn't return stylist yet
      status: apt.status === 'confirmed' ? "Completed" : apt.status, // Treat past confirmed as completed for now
      slot: `${apt.date} · ${apt.time}`
    }));

  // Update metrics with real data
  const realHeroMetrics = [
    {
      label: "Upcoming visits",
      value: appointments.filter(a => new Date(`${a.date}T${a.time}`) > now).length.toString().padStart(2, '0'),
      meta: "Scheduled appointments",
    },
    ...heroMetrics.slice(1)
  ];

  return (
    <div className="space-y-8">
      <DashboardHeader
        title="Customer Workspace"
        subtitle="Manage appointments, memberships, and your AI styling journey in a premium minimalist environment."
        icon={Users}
        size="md"
        breadcrumbs={[
          { label: "Home", href: "/Home" },
          { label: "Customer Dashboard" },
        ]}
        actions={
          <Button
            variant="outline"
            className="rounded-full border-brand-200 px-5 py-2.5 text-sm font-bold text-brand-700 hover:border-brand-500 hover:text-brand-600"
            onClick={() => router.push("/customer-self-service/appointments")}
            startIcon={<CalendarDays className="h-4 w-4" />}
          >
            Manage visits
          </Button>
        }
      />

      <section className="grid gap-4 sm:grid-cols-3">
        {realHeroMetrics.map((metric, idx) => (
          <motion.div
            key={metric.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
          >
            <Card className="border border-brand-100 shadow-[0_20px_50px_-20px_rgba(201,169,98,0.15)]">
              <CardContent className="p-6 space-y-1">
                <p className="text-[10px] uppercase tracking-[0.4em] text-brand-500 font-bold">{metric.label}</p>
                <p className="text-4xl font-bold text-brand-900">{metric.value}</p>
                <p className="text-xs text-brand-600 font-medium">{metric.meta}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </section>

      <section className="grid gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
        <Card className="border border-slate-100 shadow-[0_40px_120px_-70px_rgba(15,23,42,0.5)]">
          <CardContent className="space-y-6 p-6">
            <div className="flex items-center justify-between flex-wrap gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">Salon Patch Lab Snapshot</p>
                <h2 className="text-xl font-semibold text-slate-900">Skin Safety Profile</h2>
              </div>
              <Button
                size="sm"
                variant="outline"
                className="rounded-full border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 hover:border-blue-300 hover:text-blue-600"
                onClick={() => router.push("/customer-self-service/patch-test")}
              >
                Manage patch tests
              </Button>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              <div className="rounded-2xl border border-brand-50 bg-brand-50/20 p-4">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-brand-100 text-brand-600">
                    <Droplet className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs text-brand-500 font-bold">Latest patch test</p>
                    <p className="text-base font-bold text-brand-900">{patchProfile.lastTest}</p>
                  </div>
                </div>
                <p className="mt-3 text-xs text-brand-600 font-medium">Logged by concierge</p>
              </div>
              <div className="rounded-2xl border border-slate-100 bg-slate-50/60 p-4">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
                    <ClipboardCheck className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs text-slate-500">Approved services</p>
                    <p className="text-base font-semibold text-slate-900">{patchProfile.approvedFor.length} salon looks</p>
                  </div>
                </div>
                <ul className="mt-3 space-y-1 text-xs text-slate-600 list-disc list-inside">
                  {patchProfile.approvedFor.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-slate-100 bg-slate-50/60 p-4">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-rose-50 text-rose-600">
                    <HeartPulse className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs text-slate-500">Restrictions</p>
                    <p className="text-base font-semibold text-slate-900">{patchProfile.restrictions.length} safety flags</p>
                  </div>
                </div>
                <ul className="mt-3 space-y-1 text-xs text-slate-600 list-disc list-inside">
                  {patchProfile.restrictions.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="rounded-2xl border border-slate-100 bg-white/70 p-4 text-sm text-slate-600">
              <div className="flex items-center gap-3">
                <BadgePercent className="h-5 w-5 text-indigo-500" />
                <span>{patchProfile.concierge}</span>
              </div>
              <p className="mt-2 text-xs text-slate-500">Records refresh automatically.</p>
            </div>
          </CardContent>
        </Card>

        <Card className="border border-slate-100 shadow-[0_35px_110px_-70px_rgba(15,23,42,0.45)]">
          <CardContent className="space-y-5 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">Concierge requests</p>
                <h2 className="text-xl font-semibold text-slate-900">Requests Queue</h2>
              </div>
              <Button
                size="sm"
                className="rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
                onClick={() => router.push("/customer-self-service/complaints")}
              >
                Open complaint desk
              </Button>
            </div>
            <div className="space-y-4">
              {openRequests.map((req) => (
                <div key={req.id} className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm font-semibold text-slate-900">{req.title}</p>
                      <p className="text-xs text-slate-500">{req.channel}</p>
                    </div>
                    <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-500">{req.status}</span>
                  </div>
                  <p className="mt-3 text-xs text-slate-500">ETA: {req.eta}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>

      <section className="rounded-[28px] border border-slate-100 bg-white p-6 shadow-[0_45px_110px_-70px_rgba(15,23,42,0.5)] md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">Quick actions</p>
            <h2 className="text-xl font-semibold text-slate-900">Self-service shortcuts</h2>
          </div>
          <Button
            variant="outline"
            className="rounded-full border-brand-100 px-5 py-2.5 text-sm font-bold text-brand-600 hover:border-brand-500 hover:text-brand-700"
            onClick={() => router.push('/customer-self-service/appointments')}
          >
            View all journeys
          </Button>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {quickActions.map((action) => (
            <Card
              key={action.title}
              className="border border-slate-100 bg-white shadow-[0_30px_70px_-60px_rgba(15,23,42,0.55)] transition hover:-translate-y-0.5 hover:shadow-[0_40px_90px_-60px_rgba(37,99,235,0.45)]"
            >
              <CardContent className="space-y-4 p-5">
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
                    <action.icon className="h-5 w-5" />
                  </span>
                  <Button
                    size="sm"
                    variant="outline"
                    className="rounded-full border-brand-100 px-4 py-1.5 text-xs font-bold text-brand-600 hover:border-brand-500 hover:text-brand-700"
                    onClick={() => router.push(action.href)}
                  >
                    Open
                  </Button>
                </div>
                <div className="space-y-1">
                  <p className="text-base font-semibold text-slate-900">{action.title}</p>
                  <p className="text-sm text-slate-500">{action.description}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <Card className="border border-brand-100 shadow-[0_40px_120px_-70px_rgba(201,169,98,0.2)]">
          <CardContent className="space-y-5 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[10px] uppercase tracking-[0.4em] text-brand-500 font-bold">Salon visit history</p>
                <h2 className="text-xl font-bold text-brand-900">Recent Appointments</h2>
              </div>
              <Button
                variant="outline"
                size="sm"
                className="rounded-full border-brand-100 px-4 py-2 text-xs font-bold text-brand-600 hover:border-brand-500 hover:text-brand-700"
                onClick={() => router.push("/customer-self-service/appointments")}
              >
                View all
              </Button>
            </div>
            <div className="space-y-3">
              {loading ? (
                <p className="text-sm text-slate-500">Loading history...</p>
              ) : salonVisits.length > 0 ? (
                salonVisits.map((visit) => (
                  <div key={visit.id} className="rounded-2xl border border-slate-100 p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-semibold text-slate-900">{visit.service}</p>
                        <p className="text-xs text-slate-500">Stylist: {visit.stylist}</p>
                      </div>
                      <span className={`rounded-full px-3 py-1 text-xs font-bold ${visit.status === "Scheduled" ? "bg-brand-50 text-brand-600" : "bg-emerald-50 text-emerald-600"
                        }`}>
                        {visit.status}
                      </span>
                    </div>
                    <p className="mt-2 text-xs text-slate-500">{visit.slot}</p>
                  </div>
                ))
              ) : (
                <p className="text-sm text-slate-500">No past visits found.</p>
              )}
            </div>
          </CardContent>
        </Card>

        <Card className="border border-brand-100 shadow-[0_40px_120px_-70px_rgba(201,169,98,0.2)]">
          <CardContent className="space-y-5 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[10px] uppercase tracking-[0.4em] text-brand-500 font-bold">Salon perks tracker</p>
                <h2 className="text-xl font-bold text-brand-900">Perk consumption</h2>
              </div>
              <Button
                variant="outline"
                size="sm"
                className="rounded-full border-brand-100 px-4 py-2 text-xs font-bold text-brand-600 hover:border-brand-500 hover:text-brand-700"
                onClick={() => router.push("/customer-self-service/membership")}
              >
                Manage perks
              </Button>
            </div>
            <div className="space-y-3 text-sm text-slate-600">
              <div className="rounded-2xl border border-slate-100 p-4">
                <p className="font-semibold text-slate-900">Complimentary blow-dry add-ons</p>
                <p className="text-xs text-slate-500">2 used · 3 remaining · Dummy counter</p>
              </div>
              <div className="rounded-2xl border border-slate-100 p-4">
                <p className="font-semibold text-slate-900">Kerastase retail credits</p>
                <p className="text-xs text-slate-500">₹4,500 used · ₹5,500 balance · Refreshes monthly</p>
              </div>
              <div className="rounded-2xl border border-slate-100 p-4">
                <p className="font-semibold text-slate-900">Weekend priority slots</p>
                <p className="text-xs text-slate-500">Next preference unlocked · Concierge will confirm by SMS</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <Card className="border-none shadow-none">
          <CardContent className="rounded-[28px] border border-brand-100 p-6 shadow-[0_35px_90px_-65px_rgba(201,169,98,0.25)]">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[10px] uppercase tracking-[0.4em] text-brand-500 font-bold">Next visit</p>
                <CardTitle className="text-brand-950 font-bold">Upcoming appointment</CardTitle>
              </div>
              {upcoming && (
                <span className="inline-flex items-center rounded-full bg-brand-50 border border-brand-100 px-3 py-1 text-xs font-bold text-brand-600">
                  APT {upcoming.date}
                </span>
              )}
            </div>
            {loading ? (
              <div className="mt-6 py-10 text-center text-slate-500">Checking schedule...</div>
            ) : upcoming ? (
              <>
                <div className="mt-6 grid gap-5 sm:grid-cols-3 text-sm text-slate-600">
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Service</p>
                    <p className="mt-1 text-base font-semibold text-slate-900">{upcoming.service_name}</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Stylist</p>
                    <p className="mt-1 text-base font-semibold text-slate-900">Salon Stylist</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Date & Time</p>
                    <p className="mt-1 text-base font-semibold text-slate-900">
                      {upcoming.date} · {upcoming.time}
                    </p>
                  </div>
                </div>
                <div className="mt-6 rounded-[24px] border border-dashed border-slate-200 bg-slate-50 p-4">
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Studio</p>
                  <p className="text-base font-semibold text-slate-900">Main Salon</p>
                  <p className="mt-2 text-sm text-slate-500">Status: {upcoming.status}</p>
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Button className="rounded-full bg-brand-500 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-brand-500/20 hover:bg-brand-600">
                    Check-in options
                  </Button>
                  <Button
                    variant="outline"
                    className="rounded-full border-brand-200 px-5 py-2.5 text-sm font-bold text-brand-700 hover:border-brand-500 hover:text-brand-600"
                  >
                    Add to calendar
                  </Button>
                </div>
              </>
            ) : (
              <div className="mt-6 py-10 text-center">
                <p className="text-slate-500">No upcoming appointments.</p>
                <Button
                  variant="outline"
                  className="mt-4"
                  onClick={() => router.push("/customer-self-service/appointments")}
                >
                  Book Now
                </Button>
              </div>
            )}
          </CardContent>
        </Card>


        <Card className="border-none shadow-none">
          <CardContent className="rounded-[28px] border border-slate-100 p-6 shadow-[0_35px_90px_-65px_rgba(15,23,42,0.55)]">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">Membership</p>
                <CardTitle className="text-slate-900">Current plan overview</CardTitle>
              </div>
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 text-amber-500">
                <Gem className="h-5 w-5" />
              </span>
            </div>
            <div className="mt-6 flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Tier</p>
                <p className="mt-1 text-2xl font-semibold text-slate-900">{membershipStatus.tier}</p>
              </div>
              <div className="text-right">
                <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Loyalty points</p>
                <p className="mt-1 text-3xl font-semibold text-slate-900">{membershipStatus.points.toLocaleString()}</p>
              </div>
            </div>
            <div className="mt-4 rounded-[20px] bg-brand-50 p-4 text-sm text-brand-700 font-medium">
              Renewal on <span className="font-bold">{membershipStatus.renewalDate}</span>
            </div>
            <ul className="mt-6 space-y-3 text-sm text-brand-900 font-medium">
              {membershipStatus.perks.map((perk) => (
                <li key={perk} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
                  {perk}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button className="rounded-full bg-brand-500 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-brand-500/20 hover:bg-brand-600">
                Upgrade plan
              </Button>
              <Button
                variant="outline"
                className="rounded-full border-brand-200 px-5 py-2.5 text-sm font-bold text-brand-600 hover:border-brand-500 hover:text-brand-700"
              >
                Download contract
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>

      <section className="rounded-[28px] border border-slate-100 bg-white p-6 shadow-[0_40px_110px_-70px_rgba(15,23,42,0.5)] md:p-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[10px] uppercase tracking-[0.4em] text-brand-500 font-bold">Personalized</p>
            <h2 className="text-xl font-bold text-brand-900">Offers & recommendations</h2>
          </div>
          <Button
            variant="outline"
            className="rounded-full border-brand-100 px-5 py-2.5 text-sm font-bold text-brand-600 hover:border-brand-500 hover:text-brand-700"
          >
            View all
          </Button>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {recommendations.map((offer) => (
            <Card key={offer.title} className="border border-brand-100 shadow-[0_20px_60px_-30px_rgba(201,169,98,0.15)] bg-white/50 backdrop-blur-sm">
              <CardContent className="space-y-3 p-5">
                <div className="flex items-center justify-between">
                  <p className="text-base font-bold text-brand-900">{offer.title}</p>
                  <span className="inline-flex items-center rounded-full bg-emerald-50 border border-emerald-100 px-3 py-1 text-xs font-bold text-emerald-600">
                    {offer.savings}
                  </span>
                </div>
                <p className="text-sm text-brand-600 font-medium">{offer.description}</p>
                <Button
                  size="sm"
                  className="rounded-full bg-brand-500 px-4 py-2 text-xs font-bold text-white shadow-lg shadow-brand-500/20 hover:bg-brand-600"
                >
                  Apply offer
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
