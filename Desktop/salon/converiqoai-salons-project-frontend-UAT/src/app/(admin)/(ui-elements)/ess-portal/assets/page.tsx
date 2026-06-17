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
  getIconWrapper,
  getMutedText,
  playfair,
  inter,
} from "@/utils/glamourTheme";
import { Package, Truck, Layers, Download } from "lucide-react";
import { exportService } from "@/utils/exportService";

const assetSummary = [
  { label: "Active assets", value: 312 },
  { label: "Salon kits dispatched", value: 28 },
  { label: "Maintenance alerts", value: 5 },
  { label: "Pending requests", value: 9 },
];

const assetRequests = [
  {
    id: "AS-9045",
    salon: "Bandra Flagship",
    kit: "Colour Bar Luxe Kit",
    status: "In Transit",
    owner: "Retail Ops",
    eta: "2 days",
  },
  {
    id: "AS-9046",
    salon: "Powai Waterside",
    kit: "Spa Hydro Chair",
    status: "Awaiting Approval",
    owner: "GM Powai",
    eta: "—",
  },
  {
    id: "AS-9047",
    salon: "Punjabi Bagh Atelier",
    kit: "Bridal Light Rig",
    status: "Ready for Dispatch",
    owner: "Wedding Concierge",
    eta: "Today",
  },
];

const inventoryBreakdown = [
  { label: "Colour bar", value: 48, capacity: 60 },
  { label: "Spa & wellness", value: 36, capacity: 45 },
  { label: "Nail + express", value: 22, capacity: 30 },
  { label: "Men's grooming", value: 18, capacity: 24 },
];

export default function AssetManagementPage() {
  const { user, isLoading } = useAuth();
  const { theme } = useTheme();
  const colors = getGlamourColors(theme);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const initialFormState = useMemo(
    () => ({
      salon: "",
      toolType: "",
      urgency: "Standard (5 days)",
      preferredBrand: "",
      eta: "",
      reason: "",
    }),
    [],
  );
  const [form, setForm] = useState(initialFormState);

  const handleChange = (key: keyof typeof form, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    setForm(initialFormState);
    closeModal();
  };

  const handleExport = async (format: 'csv' | 'xlsx') => {
    // Collect all asset data from the different sections
    // Note: In a real app these would likely come from a single state/API source
    // For now we export the combined data we have available to display
    const dataToExport = [
      ...inventoryBreakdown.map(item => ({
        Type: 'Inventory',
        Label: item.label,
        Value: item.value,
        Capacity: item.capacity,
        Status: 'Stocked',
        Details: `${Math.round((item.value / item.capacity) * 100)}% Utilization`
      })),
      ...assetRequests.map(req => ({
        Type: 'Request',
        Label: req.kit,
        Value: 1,
        Capacity: 1,
        Status: req.status,
        Details: `To: ${req.salon}, ETA: ${req.eta}`
      }))
    ];

    exportService.exportData({
      data: dataToExport,
      format,
      meta: {
        tenant: "GlamourSalon",
        module: "Assets",
        scope: "all",
        exportedBy: user?.full_name || user?.email || 'Admin',
        environment: process.env.NODE_ENV || 'production'
      }
    });
  };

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
          title="Tools & Asset Requests"
          subtitle="Operational, clean, fast — keep Glamour stations stocked with glassy control."
          icon={Package}
          breadcrumbs={[{ label: 'Home', href: '/Home' }, { label: 'ESS Portal' }, { label: 'Tools & Assets' }]}
          actions={(
            <div className="flex gap-2">
              <button
                onClick={() => handleExport('csv')}
                className="rounded-xl px-4 py-2 text-sm font-semibold transition hover:-translate-y-0.5 flex items-center gap-2"
                style={getGoldButton(theme, "ghost")}
              >
                <Download size={16} />
                Export
              </button>
              <button
                onClick={() => setIsModalOpen(true)}
                className="rounded-xl px-4 py-2 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-0.5"
                style={getGoldButton(theme)}
              >
                Request New Tool
              </button>
            </div>
          )}
        />

        {submitted && (
          <div
            className="rounded-2xl border px-4 py-3 text-sm"
            style={{
              borderColor: `${colors.gold}80`,
              background: theme === "dark" ? `${colors.gold}20` : `${colors.gold}15`,
              color: colors.gold,
            }}
          >
            Asset request logged. Procurement will review within SLA.
          </div>
        )}

        <section className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border p-6 shadow-2xl" style={{ ...getGlassCard(theme), borderColor: colors.border }}>
            <div className="flex items-center gap-3">
              <div className="rounded-2xl p-3" style={getIconWrapper(theme)}>
                <Package className="h-5 w-5" style={{ color: colors.gold }} />
              </div>
              <div>
                <p className={`text-xs uppercase tracking-[0.3em] ${inter.className}`} style={getMutedText(theme)}>Inventory snapshot</p>
                <h2 className={`text-2xl font-semibold ${inter.className}`} style={{ color: colors.text }}>Salon asset kits</h2>
              </div>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {assetSummary.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border p-4"
                  style={{
                    borderColor: colors.border,
                    background: theme === "dark" ? "rgba(255,255,255,0.02)" : "rgba(0,0,0,0.02)",
                  }}
                >
                  <p className={`text-xs uppercase tracking-[0.3em] ${inter.className}`} style={getMutedText(theme)}>{stat.label}</p>
                  <p className={`mt-2 text-3xl font-semibold ${inter.className}`} style={{ color: colors.gold }}>{stat.value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border p-6 shadow-2xl" style={{ ...getGlassCard(theme), borderColor: colors.border }}>
            <div className="flex items-center gap-3">
              <div className="rounded-2xl p-3" style={getIconWrapper(theme)}>
                <Truck className="h-5 w-5" style={{ color: colors.gold }} />
              </div>
              <div>
                <p className={`text-xs uppercase tracking-[0.3em] ${inter.className}`} style={getMutedText(theme)}>Request board</p>
                <h2 className={`text-2xl font-semibold ${inter.className}`} style={{ color: colors.text }}>In-flight movements</h2>
              </div>
            </div>
            <div className="mt-6 space-y-4">
              {assetRequests.map((request) => (
                <div
                  key={request.id}
                  className="rounded-2xl border p-4 transition-all hover:-translate-y-0.5"
                  style={{
                    borderColor: colors.border,
                    background: theme === "dark" ? "rgba(255,255,255,0.02)" : "rgba(0,0,0,0.02)",
                  }}
                >
                  <div className="flex items-center justify-between text-sm" style={{ color: colors.text }}>
                    <p className="font-semibold">{request.id}</p>
                    <span style={{ color: colors.gold }}>{request.status}</span>
                  </div>
                  <p className="text-sm" style={{ color: colors.text }}>{request.kit}</p>
                  <p className="text-xs uppercase tracking-[0.2em]" style={getMutedText(theme)}>{request.salon}</p>
                  <div className="mt-2 flex items-center justify-between text-xs" style={getMutedText(theme)}>
                    <span>Owner: {request.owner}</span>
                    <span>ETA: {request.eta}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="rounded-3xl border p-6 shadow-2xl" style={{ ...getGlassCard(theme), borderColor: colors.border }}>
          <div className="flex items-center gap-3">
            <div className="rounded-2xl p-3" style={getIconWrapper(theme)}>
              <Layers className="h-5 w-5" style={{ color: colors.gold }} />
            </div>
            <div>
              <p className={`text-xs uppercase tracking-[0.3em] ${inter.className}`} style={getMutedText(theme)}>Capacity planning</p>
              <h2 className={`text-2xl font-semibold ${inter.className}`} style={{ color: colors.text }}>Zone utilisation</h2>
            </div>
          </div>
          <div className="mt-6 space-y-4">
            {inventoryBreakdown.map((line) => {
              const percent = Math.round((line.value / line.capacity) * 100);
              return (
                <div key={line.label}>
                  <div className="flex items-center justify-between text-sm" style={getMutedText(theme)}>
                    <span className="font-semibold" style={{ color: colors.text }}>{line.label}</span>
                    <span>{line.value}/{line.capacity} kits</span>
                  </div>
                  <div className="mt-2 h-2 rounded-full" style={{ background: theme === "dark" ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.05)" }}>
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${percent}%`,
                        background: `linear-gradient(to right, ${colors.gold}, ${colors.iconGold})`,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
          <div
            className="mt-6 rounded-2xl border border-dashed p-4 text-sm"
            style={{
              borderColor: colors.gold,
              background: theme === "dark" ? `rgba(212,175,55,0.1)` : `rgba(212,175,55,0.15)`,
              color: colors.text,
            }}
          >
            Auto-rebalancing suggests shifting two spa kits from Versova to Powai this week based on bookings + CSAT trends.
          </div>
        </section>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/60 px-4">
          <div className="w-full max-w-xl rounded-[32px] border p-6 shadow-2xl space-y-4" style={{ ...getGlassCard(theme), borderColor: colors.gold }}>
            <div className="flex items-center justify-between">
              <div>
                <p className={`text-xs uppercase tracking-[0.3em] ${inter.className}`} style={getMutedText(theme)}>Request New Tool</p>
                <h3 className={`text-2xl font-semibold ${inter.className}`} style={{ color: colors.text }}>Operational quick form</h3>
              </div>
              <button
                type="button"
                className="rounded-full px-3 py-1 text-xs font-semibold"
                style={{ border: `1px solid ${colors.border}`, color: colors.text }}
                onClick={closeModal}
              >
                Close
              </button>
            </div>
            <form className="space-y-3" onSubmit={handleSubmit}>
              <div>
                <label className="text-xs uppercase tracking-[0.3em]" style={getMutedText(theme)}>Salon / Branch</label>
                <input
                  type="text"
                  value={form.salon}
                  onChange={(event) => handleChange("salon", event.target.value)}
                  placeholder="Bandra Flagship"
                  className="mt-2 w-full rounded-2xl px-4 py-3 text-sm outline-none"
                  style={{
                    background: theme === "dark" ? "rgba(18,18,20,0.85)" : "rgba(255,255,255,0.9)",
                    border: `1px solid ${colors.border}`,
                    color: colors.text,
                  }}
                />
              </div>
              <div>
                <label className="text-xs uppercase tracking-[0.3em]" style={getMutedText(theme)}>Tool Type</label>
                <input
                  type="text"
                  value={form.toolType}
                  onChange={(event) => handleChange("toolType", event.target.value)}
                  placeholder="e.g. Dyson Supersonic dryer"
                  className="mt-2 w-full rounded-2xl px-4 py-3 text-sm outline-none"
                  style={{
                    background: theme === "dark" ? "rgba(18,18,20,0.85)" : "rgba(255,255,255,0.9)",
                    border: `1px solid ${colors.border}`,
                    color: colors.text,
                  }}
                />
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="text-xs uppercase tracking-[0.3em]" style={getMutedText(theme)}>Urgency</label>
                  <select
                    value={form.urgency}
                    onChange={(event) => handleChange("urgency", event.target.value)}
                    className="mt-2 w-full rounded-2xl px-4 py-3 text-sm outline-none"
                    style={{
                      background: theme === "dark" ? "rgba(18,18,20,0.85)" : "rgba(255,255,255,0.9)",
                      border: `1px solid ${colors.border}`,
                      color: colors.text,
                    }}
                  >
                    <option>Standard (5 days)</option>
                    <option>Priority (48 hrs)</option>
                    <option>Critical (24 hrs)</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs uppercase tracking-[0.3em]" style={getMutedText(theme)}>Desired arrival date</label>
                  <input
                    type="date"
                    value={form.eta}
                    onChange={(event) => handleChange("eta", event.target.value)}
                    className="mt-2 w-full rounded-2xl px-4 py-3 text-sm outline-none"
                    style={{
                      background: theme === "dark" ? "rgba(18,18,20,0.85)" : "rgba(255,255,255,0.9)",
                      border: `1px solid ${colors.border}`,
                      color: colors.text,
                    }}
                  />
                </div>
              </div>
              <div>
                <label className="text-xs uppercase tracking-[0.3em]" style={getMutedText(theme)}>Preferred Brand</label>
                <input
                  type="text"
                  value={form.preferredBrand}
                  onChange={(event) => handleChange("preferredBrand", event.target.value)}
                  placeholder="Optional"
                  className="mt-2 w-full rounded-2xl px-4 py-3 text-sm outline-none"
                  style={{
                    background: theme === "dark" ? "rgba(18,18,20,0.85)" : "rgba(255,255,255,0.9)",
                    border: `1px solid ${colors.border}`,
                    color: colors.text,
                  }}
                />
              </div>
              <div>
                <label className="text-xs uppercase tracking-[0.3em]" style={getMutedText(theme)}>Reason</label>
                <textarea
                  rows={3}
                  value={form.reason}
                  onChange={(event) => handleChange("reason", event.target.value)}
                  placeholder="Explain the operational requirement..."
                  className="mt-2 w-full rounded-2xl px-4 py-3 text-sm outline-none"
                  style={{
                    background: theme === "dark" ? "rgba(18,18,20,0.85)" : "rgba(255,255,255,0.9)",
                    border: `1px solid ${colors.border}`,
                    color: colors.text,
                  }}
                />
              </div>
              <div className="flex flex-col gap-3 md:flex-row">
                <button
                  type="submit"
                  className="w-full rounded-full px-5 py-3 text-sm font-semibold"
                  style={{ background: colors.gold, color: theme === "dark" ? "#0C0C0E" : "#1F140C" }}
                >
                  Submit Request
                </button>
                <button
                  type="button"
                  className="w-full rounded-full px-5 py-3 text-sm font-semibold"
                  style={getGoldButton(theme)}
                  onClick={closeModal}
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
