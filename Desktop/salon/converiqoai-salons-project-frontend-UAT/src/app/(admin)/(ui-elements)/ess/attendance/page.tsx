"use client";
import React, { useEffect, useMemo, useState } from "react";
import PermissionGate from "@/components/auth/PermissionGate";

type AttendanceRecord = {
  clockInAt: string;
  clockOutAt?: string | null;
  lat: number;
  lng: number;
};

const FALLBACK_RECORDS: AttendanceRecord[] = [
  { clockInAt: "2025-11-21 09:02", clockOutAt: "2025-11-21 18:05", lat: 19.058, lng: 72.8304 },
  { clockInAt: "2025-11-20 10:11", clockOutAt: "2025-11-20 19:02", lat: 12.9716, lng: 77.5946 },
  { clockInAt: "2025-11-19 09:48", clockOutAt: "2025-11-19 17:55", lat: 28.6139, lng: 77.209 },
];

const normalizeRecords = (payload: unknown): AttendanceRecord[] => {
  if (!Array.isArray(payload)) return FALLBACK_RECORDS;
  return payload
    .map((item) => ({
      clockInAt: item?.clockInAt ?? item?.clock_in ?? "-",
      clockOutAt: item?.clockOutAt ?? item?.clock_out ?? null,
      lat: Number(item?.lat ?? 0),
      lng: Number(item?.lng ?? 0),
    }))
    .filter((record) => record.clockInAt !== "-");
};

export default function AttendancePage() {
  const [records, setRecords] = useState<AttendanceRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    const controller = new AbortController();

    const fetchAttendance = async () => {
      const base = process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, "");
      const endpoint = base ? `${base}/api/v1/ess/attendance` : null;

      if (!endpoint) {
        setRecords(FALLBACK_RECORDS);
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);
        const response = await fetch(endpoint, { signal: controller.signal });
        if (!response.ok) throw new Error(`Unexpected status ${response.status}`);
        const data = await response.json();
        if (isMounted) {
          setRecords(normalizeRecords(data?.items ?? data));
        }
      } catch (err) {
        if (!isMounted || controller.signal.aborted) return;
        setError(err instanceof Error ? err.message : "Unable to load attendance history");
        setRecords(FALLBACK_RECORDS);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchAttendance();

    return () => {
      isMounted = false;
      controller.abort();
    };
  }, []);

  const orderedRecords = useMemo(
    () => [...records].sort((a, b) => (a.clockInAt < b.clockInAt ? 1 : -1)),
    [records]
  );

  return (
    <PermissionGate resource="ess" action="view" fallback={<div>Access denied</div>}>
      <div className="grid gap-4">
        <h2 className="text-lg font-semibold">Attendance</h2>

        <section className="rounded-3xl border border-slate-200/70 bg-white p-5 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">History</p>
              <h3 className="text-lg font-semibold text-slate-900">Recent punches</h3>
            </div>
            <span className="text-xs font-semibold text-slate-500">{orderedRecords.length} entries</span>
          </div>

          {loading && <div className="mt-4 text-sm text-slate-500">Loading…</div>}
          {error && <div className="mt-4 text-sm text-rose-500">{error}</div>}

          {!loading && (
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-xs uppercase tracking-[0.2em] text-slate-400">
                    <th className="py-2">Clock In</th>
                    <th className="py-2">Clock Out</th>
                    <th className="py-2">Latitude</th>
                    <th className="py-2">Longitude</th>
                  </tr>
                </thead>
                <tbody>
                  {orderedRecords.map((record, index) => (
                    <tr key={`${record.clockInAt}-${index}`} className="border-t border-slate-100 text-slate-600">
                      <td className="py-2 font-medium text-slate-900">{record.clockInAt}</td>
                      <td className="py-2">{record.clockOutAt ?? "—"}</td>
                      <td className="py-2">{record.lat.toFixed(4)}</td>
                      <td className="py-2">{record.lng.toFixed(4)}</td>
                    </tr>
                  ))}
                  {orderedRecords.length === 0 && (
                    <tr>
                      <td className="py-4 text-center text-slate-500" colSpan={4}>
                        No records
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </PermissionGate>
  );
}
