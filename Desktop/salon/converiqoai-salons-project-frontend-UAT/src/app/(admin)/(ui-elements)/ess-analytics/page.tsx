"use client";

import React from "react";
import { TrendingUp, Users, Star } from "lucide-react";

const analyticsCards = [
  { label: "Network CSAT", value: "4.7 / 5", detail: "+0.2 vs last sprint", icon: Star },
  { label: "Same-day rebooks", value: "61%", detail: "Scalp spa add-ons leading", icon: TrendingUp },
  { label: "Stylists active", value: "1,248", detail: "92% rota compliance", icon: Users },
];

export default function ESSAnalyticsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50/30 py-10 px-4 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-6xl space-y-8">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-slate-400">Intelligence</p>
          <h1 className="text-3xl font-bold text-slate-900">ESS analytics</h1>
          <p className="mt-2 text-sm text-slate-500">Pulse across attendance, leave, expenses, and approvals.</p>
        </div>

        <section className="grid gap-6 sm:grid-cols-3">
          {analyticsCards.map((card) => (
            <div key={card.label} className="rounded-3xl border border-slate-200/70 bg-white p-6 shadow-lg">
              <card.icon className="h-5 w-5 text-indigo-500" />
              <p className="mt-3 text-xs uppercase tracking-[0.3em] text-slate-400">{card.label}</p>
              <p className="mt-2 text-3xl font-semibold text-slate-900">{card.value}</p>
              <p className="text-sm text-slate-500">{card.detail}</p>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}
