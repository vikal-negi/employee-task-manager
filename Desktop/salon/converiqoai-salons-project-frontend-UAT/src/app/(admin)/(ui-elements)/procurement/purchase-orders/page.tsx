"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileText,
  Eye,
  X,
  Calendar,
  DollarSign,
  Package,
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
  getIconWrapper,
  getGoldDivider,
  playfair,
  inter,
} from "@/utils/glamourTheme";
import { getPurchaseOrders, PurchaseOrder } from "@/lib/procurementStore";
import ProcurementRAGBadge from "@/components/procurement/RAGBadge";
import { InventoryApprovalService } from '@/services/approvalServices';
import toast from 'react-hot-toast';

export default function PurchaseOrdersPage() {
  const { user } = useAuth();
  const { theme } = useTheme();
  const colors = getGlamourColors(theme);
  const [purchaseOrders, setPurchaseOrders] = useState<PurchaseOrder[]>([]);
  const [selectedPO, setSelectedPO] = useState<PurchaseOrder | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  useEffect(() => {
    setPurchaseOrders(getPurchaseOrders());
  }, []);

  const handleExport = async (format: 'csv' | 'xlsx') => {
    if (purchaseOrders.length === 0) {
      alert('No data to export');
      return;
    }

    const exportData = purchaseOrders.map(po => ({
      'PO Number': po.poNumber,
      'Vendor': po.vendor,
      'Order Date': po.createdDate,
      'Items': po.totalItems,
      'Amount': po.totalAmount,
      'Status': po.status
    }));

    exportService.exportData({
      data: exportData,
      format,
      meta: {
        tenant: "GlamourSalon",
        module: "PurchaseOrders",
        scope: "all",
        exportedBy: user?.full_name || user?.email || "Admin",
        environment: process.env.NODE_ENV || 'production'
      }
    });
  };

  const columns: Column<PurchaseOrder>[] = [
    {
      key: "poNumber",
      header: "PO Number",
      sortable: true,
      render: (row) => (
        <span style={{ color: colors.text }} className="font-semibold">
          {row.poNumber}
        </span>
      )
    },
    {
      key: "vendor",
      header: "Vendor",
      sortable: true,
      render: (row) => (
        <span style={getMutedText(theme)} className="font-medium">
          {row.vendor}
        </span>
      )
    },
    {
      key: "createdDate",
      header: "Order Date",
      sortable: true,
      render: (row) => (
        <div className="flex items-center gap-2">
          <Calendar size={14} style={{ color: colors.iconGold }} />
          <span style={getMutedText(theme)}>{row.createdDate}</span>
        </div>
      )
    },
    {
      key: "totalItems",
      header: "Items",
      sortable: true,
      render: (row) => (
        <div className="flex items-center gap-2">
          <Package size={14} style={getMutedText(theme)} />
          <span style={{ color: colors.text }}>{row.totalItems} Items</span>
        </div>
      )
    },
    {
      key: "totalAmount",
      header: "Total Amount",
      sortable: true,
      render: (row) => (
        <div className="flex items-center gap-1 font-bold" style={{ color: colors.gold }}>
          <DollarSign size={14} />
          {row.totalAmount.toLocaleString()}
        </div>
      )
    },
    {
      key: "status",
      header: "Status",
      render: (row) => (
        <ProcurementRAGBadge
          classification={
            row.status === "Delivered"
              ? "normal"
              : row.status === "Cancelled"
                ? "vendor-updates"
                : row.status === "In Transit"
                  ? "mismatch"
                  : "contamination"
          }
        />
      )
    },
    {
      key: "actions",
      header: "Action",
      className: "text-right",
      render: (row) => (
        <motion.button
          whileHover={{ scale: 1.1, color: colors.gold }}
          whileTap={{ scale: 0.9 }}
          onClick={() => {
            setSelectedPO(row);
            setIsModalOpen(true);
          }}
          style={getMutedText(theme)}
          className="p-2 transition-colors"
        >
          <Eye size={20} />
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

  const poMetrics = useMemo(() => {
    const total = purchaseOrders.length;
    const pending = purchaseOrders.filter((po) => po.status === "Pending").length;
    const inTransit = purchaseOrders.filter((po) => po.status === "In Transit").length;
    const delivered = purchaseOrders.filter((po) => po.status === "Delivered").length;
    const totalAmount = purchaseOrders.reduce((sum, po) => sum + po.totalAmount, 0);

    return {
      total,
      pending,
      inTransit,
      delivered,
      totalAmount: totalAmount.toFixed(2),
    };
  }, [purchaseOrders]);

  const kpiCards = useMemo(
    () => [
      {
        label: "Total POs",
        value: poMetrics.total,
        descriptor: "All purchase orders",
        trend: 4,
      },
      {
        label: "Pending & Transit",
        value: poMetrics.pending + poMetrics.inTransit,
        descriptor: `${poMetrics.pending} pending • ${poMetrics.inTransit} transit`,
        trend: poMetrics.pending + poMetrics.inTransit ? -3 : 0,
      },
      {
        label: "Delivered",
        value: poMetrics.delivered,
        descriptor: "Delivered successfully",
        trend: 12,
      },
      {
        label: "PO Value",
        value: `$${poMetrics.totalAmount}`,
        descriptor: "Sum of all POs",
        trend: 8,
      },
    ],
    [poMetrics],
  );

  const filteredPOs = statusFilter === "All"
    ? purchaseOrders
    : purchaseOrders.filter(po => po.status === statusFilter);

  const getStatusConfig = (status: PurchaseOrder["status"]) => {
    switch (status) {
      case "Pending":
        return {
          color: theme === "dark" ? "#fbbf24" : "#d97706",
          bg: theme === "dark" ? "rgba(251,191,36,0.2)" : "rgba(251,191,36,0.1)",
          border: "rgba(251,191,36,0.4)",
        };
      case "Approved":
        return {
          color: theme === "dark" ? "#60a5fa" : "#2563eb",
          bg: theme === "dark" ? "rgba(96,165,250,0.2)" : "rgba(37,99,235,0.1)",
          border: "rgba(96,165,250,0.4)",
        };
      case "In Transit":
        return {
          color: theme === "dark" ? "#a78bfa" : "#7c3aed",
          bg: theme === "dark" ? "rgba(167,139,250,0.2)" : "rgba(124,58,237,0.1)",
          border: "rgba(167,139,250,0.4)",
        };
      case "Delivered":
        return {
          color: theme === "dark" ? "#4ade80" : "#16a34a",
          bg: theme === "dark" ? "rgba(34,197,94,0.2)" : "rgba(34,197,94,0.1)",
          border: "rgba(34,197,94,0.4)",
        };
      case "Cancelled":
        return {
          color: theme === "dark" ? "#f87171" : "#dc2626",
          bg: theme === "dark" ? "rgba(239,68,68,0.2)" : "rgba(239,68,68,0.1)",
          border: "rgba(239,68,68,0.4)",
        };
    }
  };

  const statuses: (PurchaseOrder["status"] | "All")[] = ["All", "Pending", "Approved", "In Transit", "Delivered", "Cancelled"];


  return (
    <div className="relative min-h-screen overflow-hidden" style={getBackgroundStyle(theme)}>
      <div className="relative z-10 max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 space-y-8">
        <DashboardHeader
          title="Purchase Orders"
          subtitle="Track vendor commitments, approvals, logistics and value realization"
          icon={FileText}
          breadcrumbs={[
            { label: "Home", href: "/Home" },
            { label: "Procurement Hub", href: "/procurement" },
            { label: "Purchase Orders" },
          ]}
          badges={["Logistics", "Finance", "Suppliers"]}
          meta={`${poMetrics.total} total • ${poMetrics.pending} pending • $${poMetrics.totalAmount} total value`}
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

        {/* Status Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="flex flex-wrap items-center gap-2"
        >
          {statuses.map((status) => (
            <motion.button
              key={status}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setStatusFilter(status)}
              className="px-4 py-2 rounded-xl text-sm font-medium transition-all"
              style={{
                background: statusFilter === status
                  ? theme === "dark" ? "rgba(212,175,55,0.15)" : "rgba(212,175,55,0.2)"
                  : "transparent",
                border: `1px solid ${statusFilter === status
                  ? theme === "dark" ? "rgba(212,175,55,0.3)" : "#D4AF37"
                  : theme === "dark" ? "rgba(255,255,255,0.06)" : "rgba(200,180,150,0.18)"}`,
                color: statusFilter === status
                  ? colors.text
                  : colors.textMuted,
              }}
            >
              {status}
            </motion.button>
          ))}
          <div className="flex gap-2 ml-auto">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleExport('csv')}
              className="px-4 py-2 rounded-xl text-sm font-medium transition-all flex items-center gap-2"
              style={getGoldButton(theme, "ghost")}
            >
              <Download size={16} />
              CSV
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleExport('xlsx')}
              className="px-4 py-2 rounded-xl text-sm font-medium transition-all flex items-center gap-2"
              style={getGoldButton(theme, "ghost")}
            >
              <Download size={16} />
              XLSX
            </motion.button>
          </div>
        </motion.div>

        {/* PO Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <StandardTable
            data={filteredPOs}
            columns={columns}
            loading={false}
            totalItems={filteredPOs.length}
            currentPage={currentPage}
            pageSize={pageSize}
            onPageChange={setCurrentPage}
            onPageSizeChange={(size: number) => {
              setPageSize(size);
              setCurrentPage(1);
            }}
            label="purchase orders"
            emptyState={{
              title: "No purchase orders",
              description: "No purchase orders match your current filter.",
            }}
          />
        </motion.div>

        {/* PO Details Modal */}
        <AnimatePresence>
          {isModalOpen && selectedPO && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsModalOpen(false)}
                className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                style={getGlassCard(theme)}
                className="fixed inset-4 sm:inset-auto sm:left-1/2 sm:top-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 sm:max-w-2xl w-full p-6 z-50 max-h-[90vh] overflow-y-auto"
              >
                <div className="flex items-center justify-between mb-6">
                  <h2 style={{ color: colors.text }} className="text-2xl font-semibold">
                    PO Details: {selectedPO.poNumber}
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

                <div className="space-y-4">
                  {/* PO Info */}
                  <div className="grid grid-cols-2 gap-4 p-4 rounded-xl" style={{
                    background: theme === "dark" ? colors.panel : colors.card,
                    border: `1px solid ${theme === "dark" ? "rgba(255,255,255,0.06)" : "rgba(200,180,150,0.18)"}`,
                  }}>
                    <div>
                      <p style={getMutedText(theme)} className="text-xs mb-1">Vendor</p>
                      <p style={{ color: colors.text }} className="font-semibold">
                        {selectedPO.vendor}
                      </p>
                    </div>
                    <div>
                      <p style={getMutedText(theme)} className="text-xs mb-1">Status</p>
                      <span
                        className="px-3 py-1 rounded-full text-xs font-medium inline-block"
                        style={(() => {
                          const config = getStatusConfig(selectedPO.status);
                          return {
                            background: config.bg,
                            border: `1px solid ${config.border}`,
                            color: config.color,
                          };
                        })()}
                      >
                        {selectedPO.status}
                      </span>
                    </div>
                    <div>
                      <p style={getMutedText(theme)} className="text-xs mb-1">Created Date</p>
                      <p style={{ color: colors.text }} className="font-semibold">
                        {new Date(selectedPO.createdDate).toLocaleDateString()}
                      </p>
                    </div>
                    <div>
                      <p style={getMutedText(theme)} className="text-xs mb-1">Total Amount</p>
                      <p style={{ color: colors.text }} className="font-semibold">
                        ${selectedPO.totalAmount.toFixed(2)}
                      </p>
                    </div>
                  </div>

                  {/* Items List */}
                  <div>
                    <h3 style={{ color: colors.text }} className="font-semibold mb-3">
                      Items ({selectedPO.items.length})
                    </h3>
                    <div className="space-y-2">
                      {selectedPO.items.map((item, idx) => (
                        <div
                          key={idx}
                          className="p-4 rounded-xl flex items-center justify-between"
                          style={{
                            background: theme === "dark" ? colors.panel : colors.card,
                            border: `1px solid ${theme === "dark" ? "rgba(255,255,255,0.06)" : "rgba(200,180,150,0.18)"}`,
                          }}
                        >
                          <div>
                            <p style={{ color: colors.text }} className="font-medium">
                              {item.name}
                            </p>
                            <p style={getMutedText(theme)} className="text-sm">
                              Quantity: {item.quantity} × ${item.unitPrice.toFixed(2)}
                            </p>
                          </div>
                          <p style={{ color: colors.text }} className="font-semibold">
                            ${(item.quantity * item.unitPrice).toFixed(2)}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* Demo: Submit Inventory Approval Requests */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mt-8"
        >
          <div style={glassCard()} className="p-6">
            <h2 className="text-xl font-semibold mb-6" style={{ color: colors.text }}>
              Demo: Submit Inventory Approval Requests
            </h2>
            <p className="text-sm mb-4" style={getMutedText(theme)}>
              Click these buttons to submit different types of inventory approval requests to the centralized Admin Approval Center
            </p>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              <button
                onClick={() => {
                  InventoryApprovalService.submitPurchaseOrder(
                    'PO-2024-001', 'Beauty Supply Co.', 2500, ['Shampoo 1L', 'Conditioner', 'Hair Color'], 'Sarah Johnson'
                  );
                  toast.success('Purchase order submitted to Admin Approval Center');
                }}
                className="p-4 rounded-xl border-2 border-dashed transition-all hover:border-solid hover:shadow-md"
                style={{
                  borderColor: '#10B981',
                  backgroundColor: theme === "dark" ? "rgba(16, 185, 129, 0.1)" : "rgba(16, 185, 129, 0.05)"
                }}
              >
                <Package className="h-6 w-6 mb-2 mx-auto" style={{ color: '#10B981' }} />
                <p className="text-sm font-medium" style={{ color: colors.text }}>Submit Purchase Order</p>
              </button>

              <button
                onClick={() => {
                  InventoryApprovalService.submitEmergencyPurchase(
                    'Hair Treatment Oil', 5, 'High', 'Client needs immediate treatment, stock depleted'
                  );
                  toast.success('Emergency purchase submitted to Admin Approval Center');
                }}
                className="p-4 rounded-xl border-2 border-dashed transition-all hover:border-solid hover:shadow-md"
                style={{
                  borderColor: '#EF4444',
                  backgroundColor: theme === "dark" ? "rgba(239, 68, 68, 0.1)" : "rgba(239, 68, 68, 0.05)"
                }}
              >
                <Sparkles className="h-6 w-6 mb-2 mx-auto" style={{ color: '#EF4444' }} />
                <p className="text-sm font-medium" style={{ color: colors.text }}>Submit Emergency Purchase</p>
              </button>

              <button
                onClick={() => {
                  InventoryApprovalService.submitStockWriteOff(
                    'PROD001', 'Expired Hair Gel', 10, 'Product past expiration date', 150
                  );
                  toast.success('Stock write-off submitted to Admin Approval Center');
                }}
                className="p-4 rounded-xl border-2 border-dashed transition-all hover:border-solid hover:shadow-md"
                style={{
                  borderColor: '#F59E0B',
                  backgroundColor: theme === "dark" ? "rgba(245, 158, 11, 0.1)" : "rgba(245, 158, 11, 0.05)"
                }}
              >
                <FileText className="h-6 w-6 mb-2 mx-auto" style={{ color: '#F59E0B' }} />
                <p className="text-sm font-medium" style={{ color: colors.text }}>Submit Stock Write-off</p>
              </button>
            </div>
            <p className="text-xs mt-4 text-center" style={getMutedText(theme)}>
              All inventory requests go to the centralized Admin Approval Center for unified control
            </p>
          </div>
        </motion.div>
      </div>
    </div >
  );
}
