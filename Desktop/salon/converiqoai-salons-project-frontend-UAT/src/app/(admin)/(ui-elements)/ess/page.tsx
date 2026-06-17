"use client";
import React, { useEffect, useMemo, useState } from "react";
import PermissionGate from "@/components/auth/PermissionGate";

type GeoFence = {
  id: string;
  location: string;
  status: "active" | "warning" | "offline";
  lastSync: string;
};

const geoFences: GeoFence[] = [
  { id: "BANDRA-FR", location: "Bandra Flagship", status: "active", lastSync: "2m ago" },
  { id: "INDIRANAGAR-EX", location: "Indiranagar Express", status: "warning", lastSync: "7m ago" },
  { id: "POWAI-SPA", location: "Powai Spa Pods", status: "active", lastSync: "Just now" },
  { id: "LOWER-PAREL", location: "Lower Parel Studio", status: "offline", lastSync: "18m ago" },
];

const GeoFenceStatusCard = () => (
  <section className="rounded-3xl border border-slate-200/70 bg-white p-5 shadow-lg">
    <div className="flex items-center justify-between gap-4">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Geo-fence health</p>
        <h3 className="text-lg font-semibold text-slate-900">Salon perimeter coverage</h3>
      </div>
      <span className="rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-500">
        {geoFences.length} sites
      </span>
    </div>

    <div className="mt-4 grid gap-3 md:grid-cols-2">
      {geoFences.map((fence) => (
        <div key={fence.id} className="rounded-2xl border border-slate-100 bg-slate-50/50 px-4 py-3">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-slate-900">{fence.location}</p>
              <p className="text-xs text-slate-500">#{fence.id}</p>
            </div>
            <div className="text-right">
              <div className="flex items-center justify-end gap-2 text-xs font-semibold text-slate-600">
                <span
                  className={`h-2 w-2 rounded-full ${
                    fence.status === "active"
                      ? "bg-emerald-500"
                      : fence.status === "warning"
                      ? "bg-amber-500"
                      : "bg-rose-500"
                  }`}
                />
                <span
                  className={
                    fence.status === "active"
                      ? "text-emerald-600/80"
                      : fence.status === "warning"
                      ? "text-amber-600/80"
                      : "text-rose-600/80"
                  }
                >
                  {fence.status === "active" ? "Secure" : fence.status === "warning" ? "Unstable" : "Offline"}
                </span>
              </div>
              <p className="text-[11px] text-slate-400">Sync {fence.lastSync}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  </section>
);

const ClockCard = () => {
  const [now, setNow] = useState(() => new Date());
  const [isClockedIn, setIsClockedIn] = useState(false);
  const [lastClockIn, setLastClockIn] = useState<string | null>(null);
  const [lastClockOut, setLastClockOut] = useState<string | null>(null);

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const timestamp = useMemo(
    () =>
      `${now.toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" })} ${now.toLocaleTimeString(
        undefined,
        { hour: "2-digit", minute: "2-digit", second: "2-digit" }
      )}`,
    [now]
  );

  const handleToggle = () => {
    if (isClockedIn) {
      setLastClockOut(timestamp);
    } else {
      setLastClockIn(timestamp);
    }
    setIsClockedIn((prev) => !prev);
  };

  return (
    <section className="rounded-3xl border border-slate-200/70 bg-white p-5 shadow-lg">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Presence tracker</p>
          <h3 className="text-lg font-semibold text-slate-900">Clock status</h3>
        </div>
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            isClockedIn ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-600"
          }`}
        >
          {isClockedIn ? "On shift" : "Off shift"}
        </span>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-6">
        <div>
          <p className="text-3xl font-bold text-slate-900">{now.toLocaleTimeString()}</p>
          <p className="text-sm text-slate-500">{now.toLocaleDateString()}</p>
        </div>

        <div className="flex-1 space-y-2 text-sm text-slate-500">
          <p>
            <span className="font-semibold text-slate-900">Clock in:</span> {lastClockIn ?? "—"}
          </p>
          <p>
            <span className="font-semibold text-slate-900">Clock out:</span> {lastClockOut ?? "—"}
          </p>
        </div>

        <button
          onClick={handleToggle}
          className={`rounded-2xl px-4 py-2 text-sm font-semibold transition-colors ${
            isClockedIn ? "bg-rose-600 text-white hover:bg-rose-700" : "bg-[#D4AF37] text-white hover:bg-[#BF9B63]"
          }`}
        >
          {isClockedIn ? "Clock out" : "Clock in"}
        </button>
      </div>
    </section>
  );
};

export default function EssDashboardPage() {
  return (
    <PermissionGate resource="ess" action="view" fallback={<div>Access denied</div>}>
      <div className="grid gap-4">
        <h1 className="text-xl font-semibold">Employee Self-Service</h1>
        <GeoFenceStatusCard />
        <ClockCard />
      </div>
    </PermissionGate>
  );
}
