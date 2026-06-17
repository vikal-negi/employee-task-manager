"use client";

import React from "react";
import { CalendarDays, TrendingDown, UserCheck, Users } from "lucide-react";

const attendanceSummary = [
  { label: "Total Workforce", value: "5,482", trend: "+3.1%", icon: Users, tone: "text-indigo-500" },
  { label: "Present Today", value: "5,112", trend: "+1.4%", icon: UserCheck, tone: "text-emerald-500" },
  { label: "Remote", value: "274", trend: "+0.8%", icon: CalendarDays, tone: "text-sky-500" },
  { label: "Exceptions", value: "96", trend: "-0.5%", icon: TrendingDown, tone: "text-rose-500" },
];

const anomalyAlerts = [
  {
    type: "Early exits spike",
    detail: "Bangalore Tech Center · 12% above baseline",
    pill: "Investigate",
    tone: "bg-amber-50 text-amber-600 border border-amber-200",
  },
  {
    type: "Missed punch pattern",
    detail: "Retail – North · 31 employees impacted",
    pill: "Auto-correct",
    tone: "bg-indigo-50 text-indigo-600 border border-indigo-200",
  },
];

const shiftHealth = [
  { name: "APAC Support", fulfillment: 97, color: "bg-emerald-500" },
  { name: "EU Engineering", fulfillment: 92, color: "bg-sky-500" },
  { name: "US Retail", fulfillment: 88, color: "bg-orange-500" },
];

const timeline = [
  { time: "09:30", title: "Auto shift re-balance", detail: "Deployed 32 seat swap recommendations" },
  { time: "11:10", title: "Geo compliance audit", detail: "Brazil retail unit cleared" },
  { time: "13:45", title: "Attendance feed sync", detail: "Success · SAP HR → ESS Cloud" },
];

const AttendanceDetailsComponent = () => {
  return (
    <div className="space-y-8">
      <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {attendanceSummary.map((card) => (
          <div key={card.label} className="rounded-3xl border border-slate-200/70 bg-white p-6 shadow-lg">
            <div className="flex items-center justify-between">
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">{card.label}</p>
              <card.icon className={`h-5 w-5 ${card.tone}`} />
            </div>
            <p className="mt-4 text-3xl font-semibold text-slate-900">{card.value}</p>
            <p className="text-sm font-medium text-emerald-600">{card.trend}</p>
          </div>
        ))}
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-slate-200/70 bg-white p-6 shadow-lg">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-slate-900">Shift Fulfillment</h2>
            <span className="text-sm text-slate-500">Live 24h window</span>
          </div>
          <div className="mt-6 space-y-5">
            {shiftHealth.map((shift) => (
              <div key={shift.name}>
                <div className="flex items-center justify-between text-sm text-slate-500">
                  <p className="font-medium text-slate-900">{shift.name}</p>
                  <p>{shift.fulfillment}%</p>
                </div>
                <div className="mt-2 h-2 rounded-full bg-slate-100">
                  <div className={`h-full rounded-full ${shift.color}`} style={{ width: `${shift.fulfillment}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200/70 bg-white p-6 shadow-lg">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-slate-900">Live Exceptions</h2>
            <span className="text-sm text-slate-500">AI triaged</span>
          </div>
          <div className="mt-6 space-y-4">
            {anomalyAlerts.map((alert) => (
              <div key={alert.type} className={`rounded-2xl px-4 py-3 ${alert.tone}`}>
                <p className="text-sm font-semibold">{alert.type}</p>
                <p className="text-xs leading-relaxed">{alert.detail}</p>
                <button className="mt-2 text-sm font-semibold text-indigo-600 hover:underline">{alert.pill}</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="rounded-3xl border border-slate-200/70 bg-white p-6 shadow-lg">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-slate-900">Automation Timeline</h2>
          <span className="text-sm text-slate-500">Today</span>
        </div>
        <div className="mt-6 space-y-5">
          {timeline.map((entry) => (
            <div key={entry.title} className="flex items-start gap-4">
              <div className="text-sm font-semibold text-slate-400">{entry.time}</div>
              <div>
                <p className="font-semibold text-slate-900">{entry.title}</p>
                <p className="text-sm text-slate-500">{entry.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default AttendanceDetailsComponent;

