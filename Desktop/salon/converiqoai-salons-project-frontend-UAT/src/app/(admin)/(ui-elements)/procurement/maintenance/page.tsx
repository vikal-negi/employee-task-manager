"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Wrench,
  Upload,
  X,
  CheckCircle2,
  AlertCircle,
  XCircle,
  Plus,
  Search,
  Sparkles,
  ArrowUpRight,
  ArrowDownRight,
  Download,
} from "lucide-react";
import DashboardHeader from "@/components/header/DashboardHeader";
import { useAuth } from "@/hooks/useAuth";
import { exportService } from "@/utils/exportService";
import { StandardTable, Column } from "@/components/common/StandardTable";

import { useTheme } from "@/context/ThemeContext";
import {
  getBackgroundStyle,
  getMutedText,
  getGlassCard,
  getGoldButton,
  getGlamourColors,
  GLAMOUR_COLORS,
  getIconWrapper,
  getGoldDivider,
  playfair,
  inter,
} from "@/utils/glamourTheme";
import { getEquipment, Equipment, addMaintenanceRequest } from "@/lib/procurementStore";
import { Vendor, getVendors } from "@/lib/vendorStore";
import ProcurementRAGBadge from "@/components/procurement/RAGBadge";

export default function MaintenanceRequestPage() {
  const { user } = useAuth();
  const { theme } = useTheme();
  const colors = getGlamourColors(theme);
  const [equipment, setEquipment] = useState<Equipment[]>([]);
  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [selectedEquipment, setSelectedEquipment] = useState<Equipment | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isGeneralModalOpen, setIsGeneralModalOpen] = useState(false);
  const [equipmentSearchQuery, setEquipmentSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [formData, setFormData] = useState({
    equipmentId: "",
    customEquipmentName: "",
    issueDescription: "",
    urgency: "Medium" as "Low" | "Medium" | "High",
    assignedVendor: "",
    photo: null as File | null,
    useCustomEquipment: false,
    requestType: "repair" as "repair" | "new",
  });
  const [showSuccess, setShowSuccess] = useState(false);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);

  useEffect(() => {
    setEquipment(getEquipment());
    setVendors(getVendors());
  }, []);

  const handleExport = async (format: 'csv' | 'xlsx') => {
    if (equipment.length === 0) {
      alert('No data to export');
      return;
    }

    const exportData = equipment.map(item => ({
      'Asset Name': item.name,
      'Status': item.status,
      'Last Service': item.lastServiceDate || 'N/A',
      'Next Service': item.nextServiceDate || 'N/A',
      'Assigned Vendor': item.vendor || 'N/A',
      'Condition': item.classification || 'normal'
    }));

    exportService.exportData({
      data: exportData,
      format,
      meta: {
        tenant: "GlamourSalon",
        module: "Maintenance",
        scope: "all",
        exportedBy: user?.full_name || user?.email || 'Admin',
        environment: process.env.NODE_ENV || 'production'
      }
    });
  };

  const columns: Column<Equipment>[] = [
    {
      key: "name",
      header: "Equipment Name",
      sortable: true,
      render: (row) => (
        <span style={{ color: colors.text }} className="font-medium">
          {row.name}
        </span>
      )
    },
    {
      key: "status",
      header: "Status",
      sortable: true,
      render: (row) => (
        <span
          className="px-3 py-1 rounded-full text-xs font-medium"
          style={{
            background: row.status === "Working"
              ? theme === "dark" ? "rgba(34,197,94,0.2)" : "rgba(34,197,94,0.1)"
              : row.status === "Needs Service"
                ? theme === "dark" ? "rgba(251,191,36,0.2)" : "rgba(251,191,36,0.1)"
                : theme === "dark" ? "rgba(239,68,68,0.2)" : "rgba(239,68,68,0.1)",
            border: `1px solid ${row.status === "Working" ? "rgba(34,197,94,0.4)" : row.status === "Needs Service" ? "rgba(251,191,36,0.4)" : "rgba(239,68,68,0.4)"}`,
            color: row.status === "Working"
              ? theme === "dark" ? "#4ade80" : "#16a34a"
              : row.status === "Needs Service"
                ? theme === "dark" ? "#fbbf24" : "#d97706"
                : theme === "dark" ? "#f87171" : "#dc2626",
          }}
        >
          {row.status}
        </span>
      )
    },
    {
      key: "lastServiceDate",
      header: "Last Service",
      sortable: true,
      render: (row) => row.lastServiceDate || "Never"
    },
    {
      key: "nextServiceDate",
      header: "Next Service",
      sortable: true,
      render: (row) => row.nextServiceDate || "TBD"
    },
    {
      key: "vendor",
      header: "Vendor",
      sortable: true,
      render: (row) => row.vendor || "Not assigned"
    },
    {
      key: "actions",
      header: "Action",
      className: "text-right",
      render: (row) => (
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            setSelectedEquipment(row);
            setIsModalOpen(true);
            setFormData(prev => ({ ...prev, equipmentId: row.id, useCustomEquipment: false }));
          }}
          style={getGoldButton(theme, "primary")}
          className="px-4 py-2 rounded-xl text-sm font-medium"
        >
          Request Service
        </motion.button>
      )
    }
  ];

  const glassCard = () => getGlassCard(theme);

  const hexToRgba = (hex: string, alpha: number) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r},${g},${b},${alpha})`;
  };

  const cardGlow = useMemo(
    () => ({
      base: theme === "dark" ? "0 10px 35px rgba(0,0,0,0.55)" : "0 12px 30px rgba(15,23,42,0.12)",
      hover:
        theme === "dark"
          ? `0 25px 55px ${hexToRgba(colors.gold, 0.45)}`
          : `0 25px 55px ${hexToRgba(colors.iconGold, 0.35)}`,
    }),
    [theme, colors],
  );

  const handleCardHover = useCallback(
    (element: HTMLDivElement | null, hover: boolean) => {
      if (!element) return;
      element.style.boxShadow = hover ? cardGlow.hover : cardGlow.base;
      element.style.transform = hover ? "translateY(-6px) scale(1.01)" : "translateY(0) scale(1)";
      if (!element.dataset.originalBackground) {
        element.dataset.originalBackground = element.style.background || "";
      }
      if (!element.dataset.originalBorderColor) {
        element.dataset.originalBorderColor = element.style.borderColor || "";
      }
      if (hover) {
        element.style.background =
          theme === "dark" ? hexToRgba(colors.gold, 0.15) : hexToRgba(colors.iconGold, 0.95);
        element.style.borderColor =
          theme === "dark" ? hexToRgba(colors.gold, 0.65) : hexToRgba(colors.iconGold, 0.65);
      } else {
        element.style.background = element.dataset.originalBackground || "";
        element.style.borderColor = element.dataset.originalBorderColor || "";
      }
    },
    [cardGlow, theme, colors],
  );

  const maintenanceMetrics = useMemo(() => {
    if (!equipment.length) {
      return {
        total: 0,
        working: 0,
        needsService: 0,
        outOfOrder: 0,
      };
    }
    return {
      total: equipment.length,
      working: equipment.filter((item) => item.status === "Working").length,
      needsService: equipment.filter((item) => item.status === "Needs Service").length,
      outOfOrder: equipment.filter((item) => item.status === "Out of Order").length,
    };
  }, [equipment]);

  const kpiCards = useMemo(
    () => [
      {
        label: "Total Equipment",
        value: maintenanceMetrics.total,
        descriptor: "Assets tracked",
        trend: 5,
      },
      {
        label: "Working",
        value: maintenanceMetrics.working,
        descriptor: "In good condition",
        trend: 3,
      },
      {
        label: "Needs Service",
        value: maintenanceMetrics.needsService,
        descriptor: "Upcoming service",
        trend: maintenanceMetrics.needsService ? -6 : 0,
      },
      {
        label: "Out of Order",
        value: maintenanceMetrics.outOfOrder,
        descriptor: "Critical attention",
        trend: maintenanceMetrics.outOfOrder ? -10 : 0,
      },
    ],
    [maintenanceMetrics],
  );

  const modalCardStyle = useMemo(
    () => ({
      background:
        theme === "dark"
          ? "linear-gradient(145deg, rgba(15,23,42,0.95), rgba(15,23,42,0.85))"
          : "linear-gradient(145deg, #FFFFFF, #FDF9F2)",
      border: theme === "dark" ? "1px solid rgba(255,255,255,0.08)" : "1px solid rgba(212,175,55,0.2)",
      boxShadow:
        theme === "dark"
          ? "0 30px 80px rgba(0,0,0,0.65)"
          : "0 30px 80px rgba(212,175,55,0.25)",
    }),
    [theme],
  );

  const getStatusConfig = (status: Equipment["status"]) => {
    switch (status) {
      case "Working":
        return {
          icon: CheckCircle2,
          color: theme === "dark" ? "#4ade80" : "#16a34a",
          bg: theme === "dark" ? "rgba(34,197,94,0.2)" : "rgba(34,197,94,0.1)",
          border: "rgba(34,197,94,0.4)",
        };
      case "Needs Service":
        return {
          icon: AlertCircle,
          color: theme === "dark" ? "#fbbf24" : "#d97706",
          bg: theme === "dark" ? "rgba(251,191,36,0.2)" : "rgba(251,191,36,0.1)",
          border: "rgba(251,191,36,0.4)",
        };
      case "Out of Order":
        return {
          icon: XCircle,
          color: theme === "dark" ? "#f87171" : "#dc2626",
          bg: theme === "dark" ? "rgba(239,68,68,0.2)" : "rgba(239,68,68,0.1)",
          border: "rgba(239,68,68,0.4)",
        };
    }
  };

  const handleRaiseRequest = (item: Equipment) => {
    setSelectedEquipment(item);
    setFormData({
      equipmentId: item.id,
      customEquipmentName: "",
      issueDescription: "",
      urgency: "Medium" as "Low" | "Medium" | "High",
      assignedVendor: "",
      photo: null as File | null,
      useCustomEquipment: false,
      requestType: "repair" as "repair" | "new",
    });
    setPhotoPreview(null);
    setIsModalOpen(true);
  };


  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData({ ...formData, photo: file });
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedEquipment || !formData.issueDescription) return;

    addMaintenanceRequest({
      equipmentId: selectedEquipment.id,
      equipmentName: selectedEquipment.name,
      issueDescription: formData.issueDescription,
      urgency: formData.urgency,
      assignedVendor: formData.assignedVendor || undefined,
      photoUrl: photoPreview || undefined,
    });

    setShowSuccess(true);
    setIsModalOpen(false);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const handleGeneralSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validate: either equipmentId or customEquipmentName should be filled
    if ((!formData.equipmentId && !formData.customEquipmentName) || !formData.issueDescription) return;

    let equipmentName: string;
    let equipmentId: string;

    if (formData.useCustomEquipment && formData.customEquipmentName) {
      // Use custom equipment
      equipmentName = formData.customEquipmentName;
      equipmentId = `custom-${Date.now()}`;
    } else {
      // Use selected equipment from list
      const equip = equipment.find(item => item.id === formData.equipmentId);
      if (!equip) return;
      equipmentName = equip.name;
      equipmentId = equip.id;
    }

    // Build issue description based on request type
    const issueDesc = formData.requestType === "new"
      ? `Request for new equipment: ${formData.issueDescription}`
      : formData.issueDescription;

    addMaintenanceRequest({
      equipmentId: equipmentId,
      equipmentName: equipmentName,
      issueDescription: issueDesc,
      urgency: formData.urgency,
      assignedVendor: formData.assignedVendor || undefined,
      photoUrl: photoPreview || undefined,
    });

    setShowSuccess(true);
    setIsGeneralModalOpen(false);
    setFormData({
      equipmentId: "",
      customEquipmentName: "",
      issueDescription: "",
      urgency: "Medium",
      assignedVendor: "",
      photo: null,
      useCustomEquipment: false,
      requestType: "repair",
    });
    setEquipmentSearchQuery("");
    setPhotoPreview(null);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const filteredEquipment = equipment.filter(item =>
    item.name.toLowerCase().includes(equipmentSearchQuery.toLowerCase())
  );

  const inputStyle = {
    background: theme === "dark"
      ? colors.panel
      : colors.card,
    border: `1px solid ${theme === "dark" ? "rgba(255,255,255,0.06)" : "rgba(200,180,150,0.18)"}`,
    color: colors.text,
    borderRadius: "12px",
    padding: "12px 16px",
    width: "100%",
  };

  return (
    <div className="relative min-h-screen overflow-hidden" style={getBackgroundStyle(theme)}>
      <div className="relative z-10 max-w-6xl mx-auto p-4 sm:p-6 lg:p-8 space-y-8">
        <DashboardHeader
          title="Equipment Maintenance"
          subtitle="Monitor device health, schedule service, and log requests"
          icon={Wrench}
          breadcrumbs={[
            { label: "Home", href: "/Home" },
            { label: "Procurement Hub", href: "/procurement" },
            { label: "Maintenance" },
          ]}
          badges={["Assets", "Service", "Vendors"]}
          meta={`${maintenanceMetrics.total} tracked • ${maintenanceMetrics.needsService} needs service • ${maintenanceMetrics.outOfOrder} out of order`}
          actions={
            <div className="flex gap-4">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => handleExport('csv')}
                className="px-6 py-3 rounded-2xl font-semibold flex items-center gap-2 shadow-lg"
                style={getGoldButton(theme, "ghost")}
              >
                <Download size={18} />
                CSV
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => handleExport('xlsx')}
                className="px-6 py-3 rounded-2xl font-semibold flex items-center gap-2 shadow-lg"
                style={getGoldButton(theme, "ghost")}
              >
                <Download size={18} />
                XLSX
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => {
                  setIsGeneralModalOpen(true);
                  setFormData({
                    equipmentId: "",
                    customEquipmentName: "",
                    issueDescription: "",
                    urgency: "Medium",
                    assignedVendor: "",
                    photo: null,
                    useCustomEquipment: false,
                    requestType: "repair",
                  });
                  setEquipmentSearchQuery("");
                  setPhotoPreview(null);
                }}
                className="px-6 py-3 rounded-2xl font-semibold flex items-center gap-2 shadow-lg"
                style={getGoldButton(theme, "primary")}
              >
                <Plus size={18} />
                Request Maintenance
              </motion.button>
            </div>
          }
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {kpiCards.map((card) => {
            const trendValue = typeof card.trend === "number" ? card.trend : 0;
            const trendPositive = trendValue >= 0;
            return (
              <div
                key={card.label}
                className="relative overflow-hidden rounded-3xl p-6 border transition-all duration-300"
                onMouseEnter={(e) => handleCardHover(e.currentTarget, true)}
                onMouseLeave={(e) => handleCardHover(e.currentTarget, false)}
                style={{
                  ...glassCard(),
                  borderColor: colors.border,
                  boxShadow: cardGlow.base,
                }}
              >
                <div className="relative space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="p-2.5 rounded-2xl" style={getIconWrapper(theme)}>
                      <Sparkles className="w-5 h-5" style={{ color: colors.iconGold }} />
                    </div>
                    <div
                      className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-semibold ${inter.className}`}
                      style={{
                        background: trendPositive
                          ? hexToRgba(colors.gold, 0.15)
                          : hexToRgba(colors.iconGold, 0.15),
                        color: trendPositive ? colors.gold : colors.iconGold,
                        border: `1px solid ${trendPositive ? hexToRgba(colors.gold, 0.3) : hexToRgba(colors.iconGold, 0.3)
                          }`,
                      }}
                    >
                      {trendPositive ? (
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      ) : (
                        <ArrowDownRight className="w-3.5 h-3.5" />
                      )}
                      <span>{Math.abs(trendValue)}% vs last cycle</span>
                    </div>
                  </div>
                  <div
                    className={`text-3xl font-bold ${playfair.className}`}
                    style={{ color: colors.text }}
                  >
                    {card.value}
                  </div>
                  <div className={`text-sm ${inter.className}`} style={{ ...getMutedText(theme) }}>
                    {card.descriptor}
                  </div>
                </div>
                <hr style={getGoldDivider(theme)} className="mt-4" />
              </div>
            );
          })}
        </div>

        {/* KPI Strip */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.08 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          <div style={getGlassCard(theme)} className="p-4 rounded-2xl border border-gray-200/40 dark:border-gray-700/60">
            <p style={getMutedText(theme)} className="text-xs font-medium mb-1">
              Total Equipment
            </p>
            <p className="text-2xl font-bold" style={{ color: colors.text }}>
              {maintenanceMetrics.total}
            </p>
            <p style={getMutedText(theme)} className="text-xs mt-1">
              Tracked assets
            </p>
          </div>
          <div style={getGlassCard(theme)} className="p-4 rounded-2xl border border-gray-200/40 dark:border-gray-700/60">
            <p style={getMutedText(theme)} className="text-xs font-medium mb-1">
              Working
            </p>
            <p className="text-2xl font-bold" style={{ color: colors.text }}>
              {maintenanceMetrics.working}
            </p>
            <p style={getMutedText(theme)} className="text-xs mt-1">
              In good condition
            </p>
          </div>
          <div style={getGlassCard(theme)} className="p-4 rounded-2xl border border-gray-200/40 dark:border-gray-700/60">
            <p style={getMutedText(theme)} className="text-xs font-medium mb-1">
              Needs Service
            </p>
            <p className="text-2xl font-bold" style={{ color: colors.text }}>
              {maintenanceMetrics.needsService}
            </p>
            <p style={getMutedText(theme)} className="text-xs mt-1">
              Upcoming maintenance
            </p>
          </div>
          <div style={getGlassCard(theme)} className="p-4 rounded-2xl border border-gray-200/40 dark:border-gray-700/60">
            <p style={getMutedText(theme)} className="text-xs font-medium mb-1">
              Out of Order
            </p>
            <p className="text-2xl font-bold" style={{ color: colors.text }}>
              {maintenanceMetrics.outOfOrder}
            </p>
            <p style={getMutedText(theme)} className="text-xs mt-1">
              Requires urgent action
            </p>
          </div>
        </motion.div>

        {/* Success Toast */}
        <AnimatePresence>
          {showSuccess && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              style={getGlassCard(theme)}
              className="p-4 flex items-center gap-3 bg-green-500/20 border-green-500/40"
            >
              <div className="w-2 h-2 rounded-full bg-green-500" />
              <p style={{ color: theme === "dark" ? "#4ade80" : "#16a34a" }} className="font-medium">
                Maintenance request submitted successfully!
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <StandardTable
            data={equipment}
            columns={columns}
            loading={false}
            totalItems={equipment.length}
            currentPage={currentPage}
            pageSize={pageSize}
            onPageChange={setCurrentPage}
            onPageSizeChange={(size: number) => {
              setPageSize(size);
              setCurrentPage(1);
            }}
            label="equipment assets"
            emptyState={{
              title: "No equipment found",
              description: "Wait for assets to be added to the registry.",
            }}
          />
        </motion.div>

        {/* Request Modal */}
        <AnimatePresence>
          {isModalOpen && selectedEquipment && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsModalOpen(false)}
                className="fixed inset-0 bg-black/35 backdrop-blur-sm z-40"
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.92, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92, y: 20 }}
                style={modalCardStyle}
                className="fixed inset-4 sm:inset-auto sm:left-1/2 sm:top-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 w-[95%] max-w-[640px] z-50 max-h-[90vh] overflow-y-auto rounded-[32px] p-6 sm:p-8"
              >
                <div className="flex items-center justify-between mb-6">
                  <h2 style={{ color: colors.text }} className="text-2xl font-semibold">
                    Maintenance Request
                  </h2>
                  <button
                    onClick={() => setIsModalOpen(false)}
                    className="p-2 rounded-lg hover:bg-opacity-50"
                    style={{
                      background: theme === "dark" ? colors.panel : colors.card,
                    }}
                  >
                    <X size={20} style={{ color: colors.text }} />
                  </button>
                </div>

                <div className="mb-4 p-4 rounded-xl" style={{
                  background: theme === "dark" ? colors.panel : colors.card,
                  border: `1px solid ${theme === "dark" ? "rgba(255,255,255,0.06)" : "rgba(200,180,150,0.18)"}`,
                }}>
                  <p style={getMutedText(theme)} className="text-sm mb-1">Equipment</p>
                  <p style={{ color: colors.text }} className="font-semibold">
                    {selectedEquipment.name}
                  </p>
                  <p style={getMutedText(theme)} className="text-sm mt-1">
                    Status: {selectedEquipment.status}
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label style={{ color: colors.text }} className="block mb-2 font-medium">
                      Issue Description <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      value={formData.issueDescription}
                      onChange={(e) => setFormData({ ...formData, issueDescription: e.target.value })}
                      rows={4}
                      style={inputStyle}
                      required
                      placeholder="Describe the issue or maintenance needed..."
                    />
                  </div>

                  <div>
                    <label style={{ color: colors.text }} className="block mb-2 font-medium">
                      Urgency <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={formData.urgency}
                      onChange={(e) => setFormData({ ...formData, urgency: e.target.value as "Low" | "Medium" | "High" })}
                      style={inputStyle}
                      required
                    >
                      <option value="Low">Low</option>
                      <option value="Medium">Medium</option>
                      <option value="High">High</option>
                    </select>
                  </div>

                  <div>
                    <label style={{ color: colors.text }} className="block mb-2 font-medium">
                      Assign Vendor (Optional)
                    </label>
                    <select
                      value={formData.assignedVendor}
                      onChange={(e) => setFormData({ ...formData, assignedVendor: e.target.value })}
                      style={inputStyle}
                    >
                      <option value="">Select a vendor...</option>
                      {vendors.map((vendor) => (
                        <option key={vendor.id} value={vendor.name}>
                          {vendor.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label style={{ color: colors.text }} className="block mb-2 font-medium">
                      Attach Photo (Optional)
                    </label>
                    <div className="space-y-2">
                      <label
                        className="flex items-center justify-center gap-2 p-4 border-2 border-dashed rounded-xl cursor-pointer transition-all hover:border-opacity-50"
                        style={{
                          borderColor: theme === "dark" ? "rgba(255,255,255,0.2)" : "rgba(200,180,150,0.3)",
                        }}
                      >
                        <Upload size={20} style={{ color: colors.textMuted }} />
                        <span style={getMutedText(theme)} className="text-sm">
                          Click to upload or drag and drop
                        </span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handlePhotoChange}
                          className="hidden"
                        />
                      </label>
                      {photoPreview && (
                        <div className="relative h-48">
                          <Image
                            src={photoPreview}
                            alt="Preview"
                            fill
                            className="object-cover rounded-xl"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              setPhotoPreview(null);
                              setFormData({ ...formData, photo: null });
                            }}
                            className="absolute top-2 right-2 p-2 rounded-full bg-black/50 hover:bg-black/70"
                          >
                            <X size={16} className="text-white" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex gap-3 pt-4">
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setIsModalOpen(false)}
                      style={getGoldButton(theme, "ghost")}
                      className="flex-1 py-3 rounded-xl font-medium"
                    >
                      Cancel
                    </motion.button>
                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      style={getGoldButton(theme, "primary")}
                      className="flex-1 py-3 rounded-xl font-medium"
                    >
                      Submit Request
                    </motion.button>
                  </div>
                </form>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* General Maintenance Request Modal */}
        <AnimatePresence>
          {isGeneralModalOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => {
                  setIsGeneralModalOpen(false);
                  setFormData({
                    equipmentId: "",
                    customEquipmentName: "",
                    issueDescription: "",
                    urgency: "Medium",
                    assignedVendor: "",
                    photo: null,
                    useCustomEquipment: false,
                    requestType: "repair",
                  });
                  setEquipmentSearchQuery("");
                  setPhotoPreview(null);
                }}
                className="fixed inset-0 bg-black/60 backdrop-blur-md z-40"
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                style={getGlassCard(theme)}
                className="fixed inset-4 sm:inset-auto sm:left-1/2 sm:top-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 sm:max-w-2xl w-full z-50 max-h-[90vh] overflow-hidden flex flex-col"
              >
                {/* Header */}
                <div className="relative p-6 border-b" style={{
                  borderColor: theme === "dark" ? "rgba(255,255,255,0.08)" : "rgba(200,180,150,0.2)",
                  background: theme === "dark"
                    ? "linear-gradient(135deg, rgba(212,175,55,0.1) 0%, colors.panel 100%)"
                    : "linear-gradient(135deg, rgba(212,175,55,0.05) 0%, colors.card 100%)",
                }}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl flex items-center justify-center"
                        style={{
                          background: theme === "dark"
                            ? "linear-gradient(135deg, rgba(212,175,55,0.2), rgba(200,164,90,0.1))"
                            : "linear-gradient(135deg, rgba(212,175,55,0.15), rgba(255,255,255,0.9))",
                          border: `2px solid ${theme === "dark" ? "rgba(212,175,55,0.3)" : "rgba(212,175,55,0.4)"}`,
                        }}
                      >
                        <Wrench size={24} style={{ color: GLAMOUR_COLORS.gold }} />
                      </div>
                      <div>
                        <h2 style={{ color: colors.text }} className="text-xl font-bold">
                          Request Maintenance
                        </h2>
                        <p style={getMutedText(theme)} className="text-sm">
                          Request repair or new equipment
                        </p>
                      </div>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.1, rotate: 90 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => {
                        setIsGeneralModalOpen(false);
                        setFormData({
                          equipmentId: "",
                          customEquipmentName: "",
                          issueDescription: "",
                          urgency: "Medium",
                          assignedVendor: "",
                          photo: null,
                          useCustomEquipment: false,
                          requestType: "repair",
                        });
                        setEquipmentSearchQuery("");
                        setPhotoPreview(null);
                      }}
                      className="p-2 rounded-xl transition-all"
                      style={{
                        background: theme === "dark" ? colors.panel : colors.card,
                        border: `1px solid ${theme === "dark" ? "rgba(255,255,255,0.06)" : "rgba(200,180,150,0.18)"}`,
                      }}
                    >
                      <X size={20} style={{ color: colors.textMuted }} />
                    </motion.button>
                  </div>
                </div>

                {/* Form Content */}
                <div className="flex-1 overflow-y-auto p-6">
                  <form onSubmit={handleGeneralSubmit} className="space-y-5">
                    {/* Request Type Toggle */}
                    <div className="flex items-center gap-3 p-3 rounded-xl" style={{
                      background: theme === "dark" ? colors.panel : colors.card,
                      border: `1px solid ${theme === "dark" ? "rgba(255,255,255,0.08)" : "rgba(200,180,150,0.25)"}`,
                    }}>
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, requestType: "repair" })}
                        className={`flex-1 py-2 px-4 rounded-lg font-medium text-sm transition-all ${formData.requestType === "repair"
                          ? "font-semibold"
                          : "opacity-60"
                          }`}
                        style={{
                          background: formData.requestType === "repair"
                            ? theme === "dark" ? "rgba(212,175,55,0.2)" : "rgba(212,175,55,0.15)"
                            : "transparent",
                          color: colors.text,
                          border: `1px solid ${formData.requestType === "repair"
                            ? theme === "dark" ? "rgba(212,175,55,0.4)" : "rgba(212,175,55,0.3)"
                            : theme === "dark" ? "rgba(255,255,255,0.08)" : "rgba(200,180,150,0.25)"}`,
                        }}
                      >
                        Repair Request
                      </button>
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, requestType: "new" })}
                        className={`flex-1 py-2 px-4 rounded-lg font-medium text-sm transition-all ${formData.requestType === "new"
                          ? "font-semibold"
                          : "opacity-60"
                          }`}
                        style={{
                          background: formData.requestType === "new"
                            ? theme === "dark" ? "rgba(212,175,55,0.2)" : "rgba(212,175,55,0.15)"
                            : "transparent",
                          color: colors.text,
                          border: `1px solid ${formData.requestType === "new"
                            ? theme === "dark" ? "rgba(212,175,55,0.4)" : "rgba(212,175,55,0.3)"
                            : theme === "dark" ? "rgba(255,255,255,0.08)" : "rgba(200,180,150,0.25)"}`,
                        }}
                      >
                        New Equipment
                      </button>
                    </div>

                    {/* Equipment Selection Mode Toggle */}
                    <div className="flex items-center gap-3 p-3 rounded-xl" style={{
                      background: theme === "dark" ? colors.panel : colors.card,
                      border: `1px solid ${theme === "dark" ? "rgba(255,255,255,0.08)" : "rgba(200,180,150,0.25)"}`,
                    }}>
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, useCustomEquipment: false, customEquipmentName: "", equipmentId: "" })}
                        className={`flex-1 py-2 px-4 rounded-lg font-medium text-sm transition-all ${!formData.useCustomEquipment
                          ? "font-semibold"
                          : "opacity-60"
                          }`}
                        style={{
                          background: !formData.useCustomEquipment
                            ? theme === "dark" ? "rgba(212,175,55,0.2)" : "rgba(212,175,55,0.15)"
                            : "transparent",
                          color: colors.text,
                          border: `1px solid ${!formData.useCustomEquipment
                            ? theme === "dark" ? "rgba(212,175,55,0.4)" : "rgba(212,175,55,0.3)"
                            : theme === "dark" ? "rgba(255,255,255,0.08)" : "rgba(200,180,150,0.25)"}`,
                        }}
                      >
                        From List
                      </button>
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, useCustomEquipment: true, equipmentId: "", customEquipmentName: "" })}
                        className={`flex-1 py-2 px-4 rounded-lg font-medium text-sm transition-all ${formData.useCustomEquipment
                          ? "font-semibold"
                          : "opacity-60"
                          }`}
                        style={{
                          background: formData.useCustomEquipment
                            ? theme === "dark" ? "rgba(212,175,55,0.2)" : "rgba(212,175,55,0.15)"
                            : "transparent",
                          color: colors.text,
                          border: `1px solid ${formData.useCustomEquipment
                            ? theme === "dark" ? "rgba(212,175,55,0.4)" : "rgba(212,175,55,0.3)"
                            : theme === "dark" ? "rgba(255,255,255,0.08)" : "rgba(200,180,150,0.25)"}`,
                        }}
                      >
                        Custom Equipment
                      </button>
                    </div>

                    {/* Equipment Selection */}
                    <div>
                      <label style={{ color: colors.text }} className="flex items-center gap-2 mb-2.5 font-medium text-sm">
                        <Wrench size={16} style={{ color: GLAMOUR_COLORS.gold }} />
                        {formData.useCustomEquipment ? "Equipment Name" : "Select Equipment"} <span className="text-red-500">*</span>
                      </label>

                      {formData.useCustomEquipment ? (
                        /* Custom Equipment Input */
                        <div className="relative">
                          <input
                            type="text"
                            value={formData.customEquipmentName}
                            onChange={(e) => setFormData({ ...formData, customEquipmentName: e.target.value })}
                            required={formData.useCustomEquipment}
                            placeholder="Enter equipment name..."
                            className="w-full pl-12 pr-4 py-3.5 rounded-xl border transition-all focus:outline-none focus:ring-2 focus:ring-offset-2"
                            style={{
                              background: theme === "dark"
                                ? colors.panel
                                : colors.panel,
                              border: `2px solid ${!formData.customEquipmentName && formData.useCustomEquipment ? "#ef4444" : theme === "dark" ? "rgba(255,255,255,0.08)" : "rgba(200,180,150,0.25)"}`,
                              color: colors.text,
                            }}
                          />
                          <Wrench
                            size={18}
                            className="absolute left-4 top-1/2 -translate-y-1/2"
                            style={{ color: colors.textMuted }}
                          />
                        </div>
                      ) : (
                        <>
                          {/* Search Input */}
                          <div className="relative mb-3">
                            <Search
                              size={18}
                              className="absolute left-4 top-1/2 -translate-y-1/2"
                              style={{ color: colors.textMuted }}
                            />
                            <input
                              type="text"
                              value={equipmentSearchQuery}
                              onChange={(e) => setEquipmentSearchQuery(e.target.value)}
                              placeholder="Search equipment..."
                              className="w-full pl-12 pr-4 py-3 rounded-xl border transition-all focus:outline-none focus:ring-2 focus:ring-offset-2"
                              style={{
                                background: theme === "dark"
                                  ? colors.panel
                                  : colors.panel,
                                border: `2px solid ${theme === "dark" ? "rgba(255,255,255,0.08)" : "rgba(200,180,150,0.25)"}`,
                                color: colors.text,
                              }}
                            />
                          </div>

                          {/* Equipment Dropdown */}
                          <div className="relative">
                            <select
                              value={formData.equipmentId}
                              onChange={(e) => {
                                const equipId = e.target.value;
                                setFormData({ ...formData, equipmentId: equipId });
                                const equip = equipment.find(item => item.id === equipId);
                                setSelectedEquipment(equip || null);
                              }}
                              required={!formData.useCustomEquipment}
                              className="w-full pl-12 pr-4 py-3.5 rounded-xl border appearance-none transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 cursor-pointer"
                              style={{
                                background: theme === "dark"
                                  ? colors.panel
                                  : colors.panel,
                                border: `2px solid ${!formData.equipmentId && !formData.useCustomEquipment ? "#ef4444" : theme === "dark" ? "rgba(255,255,255,0.08)" : "rgba(200,180,150,0.25)"}`,
                                color: colors.text,
                              }}
                            >
                              <option value="">Choose equipment...</option>
                              {filteredEquipment.map((item) => (
                                <option key={item.id} value={item.id}>
                                  {item.name} - {item.status}
                                </option>
                              ))}
                            </select>
                            <Wrench
                              size={18}
                              className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                              style={{ color: colors.textMuted }}
                            />
                            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" style={{ color: colors.textMuted }}>
                                <path d="M2 4L6 8L10 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                              </svg>
                            </div>
                          </div>
                        </>
                      )}
                    </div>

                    {/* Issue Description */}
                    <div>
                      <label style={{ color: colors.text }} className="block mb-2.5 font-medium text-sm">
                        {formData.requestType === "new" ? "Equipment Details / Requirements" : "Issue Description"} <span className="text-red-500">*</span>
                      </label>
                      <textarea
                        value={formData.issueDescription}
                        onChange={(e) => setFormData({ ...formData, issueDescription: e.target.value })}
                        rows={4}
                        required
                        className="w-full px-4 py-3.5 rounded-xl border transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 resize-none"
                        style={{
                          background: theme === "dark"
                            ? colors.panel
                            : colors.panel,
                          border: `2px solid ${!formData.issueDescription ? "#ef4444" : theme === "dark" ? "rgba(255,255,255,0.08)" : "rgba(200,180,150,0.25)"}`,
                          color: colors.text,
                        }}
                        placeholder={formData.requestType === "new"
                          ? "Describe the equipment you need, specifications, quantity, etc..."
                          : "Describe the issue or maintenance needed..."}
                      />
                    </div>

                    {/* Urgency */}
                    <div>
                      <label style={{ color: colors.text }} className="block mb-2.5 font-medium text-sm">
                        Urgency <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={formData.urgency}
                        onChange={(e) => setFormData({ ...formData, urgency: e.target.value as "Low" | "Medium" | "High" })}
                        required
                        className="w-full px-4 py-3.5 rounded-xl border appearance-none transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 cursor-pointer"
                        style={{
                          background: theme === "dark"
                            ? colors.panel
                            : colors.panel,
                          border: `2px solid ${theme === "dark" ? "rgba(255,255,255,0.08)" : "rgba(200,180,150,0.25)"}`,
                          color: colors.text,
                        }}
                      >
                        <option value="Low">Low</option>
                        <option value="Medium">Medium</option>
                        <option value="High">High</option>
                      </select>
                    </div>

                    {/* Assign Vendor */}
                    <div>
                      <label style={{ color: colors.text }} className="block mb-2.5 font-medium text-sm">
                        Assign Vendor (Optional)
                      </label>
                      <select
                        value={formData.assignedVendor}
                        onChange={(e) => setFormData({ ...formData, assignedVendor: e.target.value })}
                        className="w-full px-4 py-3.5 rounded-xl border appearance-none transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 cursor-pointer"
                        style={{
                          background: theme === "dark"
                            ? colors.panel
                            : colors.panel,
                          border: `2px solid ${theme === "dark" ? "rgba(255,255,255,0.08)" : "rgba(200,180,150,0.25)"}`,
                          color: colors.text,
                        }}
                      >
                        <option value="">Select a vendor...</option>
                        {vendors.map((vendor) => (
                          <option key={vendor.id} value={vendor.name}>
                            {vendor.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Photo Upload */}
                    <div>
                      <label style={{ color: colors.text }} className="block mb-2.5 font-medium text-sm">
                        Attach Photo (Optional)
                      </label>
                      <div className="space-y-2">
                        <label
                          className="flex items-center justify-center gap-2 p-4 border-2 border-dashed rounded-xl cursor-pointer transition-all hover:border-opacity-50"
                          style={{
                            borderColor: theme === "dark" ? "rgba(255,255,255,0.2)" : "rgba(200,180,150,0.3)",
                          }}
                        >
                          <Upload size={20} style={{ color: colors.textMuted }} />
                          <span style={getMutedText(theme)} className="text-sm">
                            Click to upload or drag and drop
                          </span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handlePhotoChange}
                            className="hidden"
                          />
                        </label>
                        {photoPreview && (
                          <div className="relative h-48">
                            <Image
                              src={photoPreview}
                              alt="Preview"
                              fill
                              className="object-cover rounded-xl"
                            />
                            <button
                              type="button"
                              onClick={() => {
                                setPhotoPreview(null);
                                setFormData({ ...formData, photo: null });
                              }}
                              className="absolute top-2 right-2 p-2 rounded-full bg-black/50 hover:bg-black/70"
                            >
                              <X size={16} className="text-white" />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Submit Buttons */}
                    <div className="flex gap-3 pt-4">
                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => {
                          setIsGeneralModalOpen(false);
                          setFormData({
                            equipmentId: "",
                            customEquipmentName: "",
                            issueDescription: "",
                            urgency: "Medium",
                            assignedVendor: "",
                            photo: null,
                            useCustomEquipment: false,
                            requestType: "repair",
                          });
                          setEquipmentSearchQuery("");
                          setPhotoPreview(null);
                        }}
                        style={getGoldButton(theme, "ghost")}
                        className="flex-1 py-3 rounded-xl font-medium"
                      >
                        Cancel
                      </motion.button>
                      <motion.button
                        type="submit"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        style={getGoldButton(theme, "primary")}
                        className="flex-1 py-3 rounded-xl font-medium flex items-center justify-center gap-2"
                      >
                        <Plus size={18} />
                        Submit Request
                      </motion.button>
                    </div>
                  </form>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </div >
  );
}

