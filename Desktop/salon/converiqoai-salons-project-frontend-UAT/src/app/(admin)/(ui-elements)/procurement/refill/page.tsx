"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Package, AlertTriangle, X, Plus, Search, Sparkles, ArrowUpRight, ArrowDownRight, Download } from "lucide-react";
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
import { getLowStockItems, getStockItems, StockItem, addRefillRequest } from "@/lib/procurementStore";
import ProcurementRAGBadge from "@/components/procurement/RAGBadge";

export default function RefillRequestPage() {
  const { user } = useAuth();
  const { theme } = useTheme();

  const handleExport = async (format: 'csv' | 'xlsx') => {
    const dataToExport = stockItems.map(item => ({
      ID: item.id,
      Product: item.productName,
      Vendor: item.vendor,
      "Current Stock": item.currentStock,
      "Threshold": item.threshold,
      Unit: item.unit,
      Status: item.currentStock <= item.threshold * 0.5 ? 'Critical' : 'Low'
    }));

    exportService.exportData({
      data: dataToExport,
      format,
      meta: {
        tenant: "GlamourSalon",
        module: "RefillRequests",
        scope: "filtered",
        exportedBy: user?.full_name || user?.email || 'Admin',
        environment: process.env.NODE_ENV || 'production'
      }
    });
  };
  const colors = getGlamourColors(theme);
  const [stockItems, setStockItems] = useState<StockItem[]>([]);
  const [allStockItems, setAllStockItems] = useState<StockItem[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const columns: Column<StockItem>[] = [
    {
      key: "productName",
      header: "Product Name",
      sortable: true,
      render: (row) => (
        <div className="flex items-center gap-2">
          <span style={{ color: colors.text }} className="font-medium">
            {row.productName}
          </span>
          {row.classification && (
            <ProcurementRAGBadge classification={row.classification} />
          )}
        </div>
      )
    },
    {
      key: "currentStock",
      header: "Current Stock",
      sortable: true,
      render: (row) => (
        <div className="flex items-center gap-2">
          <span
            style={{
              color: row.currentStock <= row.threshold * 0.5
                ? theme === "dark" ? "#f87171" : "#dc2626"
                : colors.text,
            }}
            className="font-semibold"
          >
            {row.currentStock} {row.unit}
          </span>
          {row.currentStock <= row.threshold * 0.5 && (
            <AlertTriangle size={16} className="text-red-500" />
          )}
        </div>
      )
    },
    {
      key: "threshold",
      header: "Threshold",
      sortable: true,
      render: (row) => `${row.threshold} ${row.unit}`
    },
    {
      key: "vendor",
      header: "Vendor",
      sortable: true,
    },
    {
      key: "status",
      header: "Status",
      render: (row) => (
        <span
          className="px-3 py-1 rounded-full text-xs font-medium"
          style={{
            background: row.currentStock <= row.threshold * 0.5
              ? theme === "dark" ? "rgba(239,68,68,0.2)" : "rgba(239,68,68,0.1)"
              : theme === "dark" ? "rgba(251,191,36,0.2)" : "rgba(251,191,36,0.1)",
            border: `1px solid ${row.currentStock <= row.threshold * 0.5 ? "rgba(239,68,68,0.4)" : "rgba(251,191,36,0.4)"}`,
            color: row.currentStock <= row.threshold * 0.5
              ? theme === "dark" ? "#f87171" : "#dc2626"
              : theme === "dark" ? "#fbbf24" : "#d97706",
          }}
        >
          {row.currentStock <= row.threshold * 0.5 ? "Critical" : "Low"}
        </span>
      )
    },
    {
      key: "actions",
      header: "Action",
      className: "text-right",
      render: (row) => (
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => handleRequestRefill(row)}
          style={getGoldButton(theme, "primary")}
          className="px-4 py-2 rounded-xl text-sm font-medium"
        >
          Refill
        </motion.button>
      )
    }
  ];
  const [selectedProduct, setSelectedProduct] = useState<StockItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isGeneralModalOpen, setIsGeneralModalOpen] = useState(false);
  const [productSearchQuery, setProductSearchQuery] = useState("");
  const [formData, setFormData] = useState({
    productId: "",
    customProductName: "",
    quantity: "",
    priority: "Medium" as "Low" | "Medium" | "High",
    note: "",
    useCustomProduct: false,
  });
  const [showSuccess, setShowSuccess] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setStockItems(getLowStockItems());
    setAllStockItems(getStockItems());
  }, []);

  useEffect(() => {
    setIsMounted(true);
    return () => setIsMounted(false);
  }, []);

  useEffect(() => {
    if (typeof document === "undefined") return;
    const originalOverflow = document.body.style.overflow;
    if (isModalOpen || isGeneralModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = originalOverflow;
    }
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [isModalOpen, isGeneralModalOpen]);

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


  const handleRequestRefill = (item: StockItem) => {
    setSelectedProduct(item);
    setFormData({
      productId: item.id,
      customProductName: "",
      quantity: "",
      priority: "Medium" as "Low" | "Medium" | "High",
      note: "",
      useCustomProduct: false,
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProduct || !formData.quantity) return;

    addRefillRequest({
      productId: selectedProduct.id,
      productName: selectedProduct.productName,
      requestedQuantity: parseInt(formData.quantity),
      priority: formData.priority,
      note: formData.note,
    });

    setShowSuccess(true);
    setIsModalOpen(false);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const handleGeneralSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validate: either productId or customProductName should be filled
    if ((!formData.productId && !formData.customProductName) || !formData.quantity) return;

    let productName: string;
    let productId: string;

    if (formData.useCustomProduct && formData.customProductName) {
      // Use custom product
      productName = formData.customProductName;
      productId = `custom-${Date.now()}`;
    } else {
      // Use selected product from list
      const product = allStockItems.find(item => item.id === formData.productId);
      if (!product) return;
      productName = product.productName;
      productId = product.id;
    }

    addRefillRequest({
      productId: productId,
      productName: productName,
      requestedQuantity: parseInt(formData.quantity),
      priority: formData.priority,
      note: formData.note,
    });

    setShowSuccess(true);
    setIsGeneralModalOpen(false);
    setFormData({ productId: "", customProductName: "", quantity: "", priority: "Medium", note: "", useCustomProduct: false });
    setProductSearchQuery("");
    setSelectedProduct(null);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const filteredProducts = allStockItems.filter(item =>
    item.productName.toLowerCase().includes(productSearchQuery.toLowerCase())
  );

  const refillMetrics = useMemo(() => {
    return {
      lowStock: stockItems.length,
      tracked: allStockItems.length,
      critical: stockItems.filter(
        (item) => item.currentStock <= item.threshold * 0.5,
      ).length,
      vendors: new Set(stockItems.map((item) => item.vendor)).size,
    };
  }, [stockItems, allStockItems]);

  const kpiCards = useMemo(
    () => [
      {
        label: "Low Stock",
        value: refillMetrics.lowStock,
        descriptor: "Items under threshold",
        trend: refillMetrics.lowStock ? -4 : 2,
      },
      {
        label: "Products Tracked",
        value: refillMetrics.tracked,
        descriptor: "Inventory catalogue",
        trend: 6,
      },
      {
        label: "Critical Alerts",
        value: refillMetrics.critical,
        descriptor: "≤ 50% threshold",
        trend: refillMetrics.critical ? -10 : 3,
      },
      {
        label: "Vendor Sources",
        value: refillMetrics.vendors,
        descriptor: "Active suppliers",
        trend: 2,
      },
    ],
    [refillMetrics],
  );

  const fieldClasses = (hasError = false) =>
    [
      "w-full rounded-2xl border px-4 py-3.5 text-base shadow-sm focus:outline-none focus:ring-2 focus:ring-[#D4AF37]",
      theme === "dark" ? "bg-gray-900 text-gray-100 border-gray-700" : "bg-white text-gray-900 border-gray-200",
      hasError ? "border-red-300 focus:ring-red-400" : "",
    ].join(" ");

  return (
    <div className="relative min-h-screen overflow-hidden" style={getBackgroundStyle(theme)}>
      <div className="relative z-10 max-w-6xl mx-auto p-4 sm:p-6 lg:p-8 space-y-8">
        <DashboardHeader
          title="Product Refill Requests"
          subtitle="Monitor low stock, generate refill tickets, and keep shelves ready"
          icon={Package}
          breadcrumbs={[
            { label: "Home", href: "/Home" },
            { label: "Procurement Hub", href: "/procurement" },
            { label: "Refill" },
          ]}
          badges={["Inventory", "Vendors", "Alerts"]}
          meta={`${refillMetrics.lowStock} low stock • ${refillMetrics.critical} critical • ${refillMetrics.vendors} vendor sources`}
          actions={
            <div className="flex gap-4">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => handleExport('csv')}
                className="px-4 py-2 rounded-xl font-semibold flex items-center gap-2 shadow-lg"
                style={getGoldButton(theme, "ghost")}
              >
                <Download size={18} />
                CSV
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => handleExport('xlsx')}
                className="px-4 py-2 rounded-xl font-semibold flex items-center gap-2 shadow-lg"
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
                    productId: "",
                    customProductName: "",
                    quantity: "",
                    priority: "Medium",
                    note: "",
                    useCustomProduct: false,
                  });
                  setProductSearchQuery("");
                  setSelectedProduct(null);
                }}
                className="px-4 py-2 rounded-xl font-semibold flex items-center gap-2 shadow-lg"
                style={getGoldButton(theme, "primary")}
              >
                <Plus size={18} />
                Request Refill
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
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          <div style={getGlassCard(theme)} className="p-4 rounded-2xl border border-gray-200/40 dark:border-gray-700/60">
            <p style={getMutedText(theme)} className="text-xs font-medium mb-1">
              Low Stock Items
            </p>
            <p className="text-2xl font-bold" style={{ color: colors.text }}>
              {refillMetrics.lowStock}
            </p>
            <p style={getMutedText(theme)} className="text-xs mt-1">
              From current alert list
            </p>
          </div>
          <div style={getGlassCard(theme)} className="p-4 rounded-2xl border border-gray-200/40 dark:border-gray-700/60">
            <p style={getMutedText(theme)} className="text-xs font-medium mb-1">
              Products Tracked
            </p>
            <p className="text-2xl font-bold" style={{ color: colors.text }}>
              {refillMetrics.tracked}
            </p>
            <p style={getMutedText(theme)} className="text-xs mt-1">
              In procurement inventory
            </p>
          </div>
          <div style={getGlassCard(theme)} className="p-4 rounded-2xl border border-gray-200/40 dark:border-gray-700/60">
            <p style={getMutedText(theme)} className="text-xs font-medium mb-1">
              Critical Alerts
            </p>
            <p className="text-2xl font-bold" style={{ color: colors.text }}>
              {refillMetrics.critical}
            </p>
            <p style={getMutedText(theme)} className="text-xs mt-1">
              ≤ 50% of threshold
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
                Refill request submitted successfully!
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="p-0 overflow-hidden"
        >
          <StandardTable
            data={stockItems}
            columns={columns}
            loading={false}
            totalItems={stockItems.length}
            currentPage={currentPage}
            pageSize={pageSize}
            onPageChange={setCurrentPage}
            onPageSizeChange={(size: number) => {
              setPageSize(size);
              setCurrentPage(1);
            }}
            label="stock items"
            emptyState={{
              title: "All stocked up!",
              description: "All products are currently well stocked! 🎉",
            }}
          />
        </motion.div>

        {isMounted &&
          createPortal(
            <AnimatePresence>
              {isModalOpen && selectedProduct && (
                <>
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setIsModalOpen(false)}
                    className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm transition-opacity"
                  />
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 lg:p-8 overflow-y-auto"
                    onClick={() => setIsModalOpen(false)}
                  >
                    <motion.div
                      initial={{ opacity: 0, scale: 0.96, y: 20 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.96, y: 20 }}
                      transition={{ type: "spring", damping: 24, stiffness: 260 }}
                      className="relative w-full max-w-xl bg-transparent rounded-[28px] outline-none focus:outline-none my-8"
                      onClick={(e) => e.stopPropagation()}
                      role="dialog"
                      aria-modal="true"
                      aria-labelledby="refill-modal-title"
                    >
                      <div className="relative bg-white dark:bg-gray-900 rounded-[28px] shadow-2xl border border-gray-200 dark:border-gray-800 flex flex-col">
                        <div className="flex items-start justify-between p-6 border-b border-gray-200 dark:border-gray-800 bg-gradient-to-r from-slate-50 to-gray-50 dark:from-gray-900 dark:to-gray-800 rounded-t-[28px]">
                          <div>
                            <h2 id="refill-modal-title" className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                              Request Refill
                            </h2>
                            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                              {selectedProduct.productName}
                            </p>
                          </div>
                          <button
                            onClick={() => setIsModalOpen(false)}
                            className="w-10 h-10 rounded-2xl border border-gray-200 dark:border-gray-700 text-gray-500 hover:text-gray-900 hover:bg-gray-50 dark:hover:bg-gray-800 flex items-center justify-center transition shadow-sm hover:shadow"
                            aria-label="Close dialog"
                          >
                            <X size={18} />
                          </button>
                        </div>
                        <div className="p-6 max-h-[calc(90vh-130px)] overflow-y-auto space-y-6">
                          <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/60 p-4">
                            <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-1">Product</p>
                            <p className="text-lg font-semibold text-gray-900 dark:text-gray-100">{selectedProduct.productName}</p>
                            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                              Current: {selectedProduct.currentStock} {selectedProduct.unit} • Threshold: {selectedProduct.threshold} {selectedProduct.unit}
                            </p>
                          </div>
                          <form onSubmit={handleSubmit} className="space-y-5">
                            <div>
                              <label className="text-sm font-medium text-gray-800 dark:text-gray-100 mb-2 block">
                                Required Quantity <span className="text-red-500">*</span>
                              </label>
                              <input
                                type="number"
                                min="1"
                                value={formData.quantity}
                                onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                                className={fieldClasses(!formData.quantity)}
                                placeholder={`Enter quantity in ${selectedProduct.unit}`}
                                required
                              />
                            </div>
                            <div>
                              <label className="text-sm font-medium text-gray-800 dark:text-gray-100 mb-2 block">
                                Priority <span className="text-red-500">*</span>
                              </label>
                              <select
                                value={formData.priority}
                                onChange={(e) => setFormData({ ...formData, priority: e.target.value as "Low" | "Medium" | "High" })}
                                className={`${fieldClasses()} appearance-none`}
                                required
                              >
                                <option value="Low">Low</option>
                                <option value="Medium">Medium</option>
                                <option value="High">High</option>
                              </select>
                            </div>
                            <div>
                              <label className="text-sm font-medium text-gray-800 dark:text-gray-100 mb-2 block">
                                Additional Note
                              </label>
                              <textarea
                                value={formData.note}
                                onChange={(e) => setFormData({ ...formData, note: e.target.value })}
                                rows={3}
                                className={`${fieldClasses()} resize-none`}
                                placeholder="Any special instructions or notes..."
                              />
                            </div>
                            <div className="flex gap-3 pt-2">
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
                        </div>
                      </div>
                    </motion.div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>,
            document.body,
          )}

        {isMounted &&
          createPortal(
            <AnimatePresence>
              {isGeneralModalOpen && (
                <>
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => {
                      setIsGeneralModalOpen(false);
                      setFormData({ productId: "", customProductName: "", quantity: "", priority: "Medium" as "Low" | "Medium" | "High", note: "", useCustomProduct: false });
                      setProductSearchQuery("");
                      setSelectedProduct(null);
                    }}
                    className="fixed inset-0 bg-black/60 backdrop-blur-md z-40"
                  />
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 20 }}
                    transition={{ type: "spring", damping: 25, stiffness: 300 }}
                    style={getGlassCard(theme)}
                    className="fixed inset-4 sm:inset-auto sm:left-1/2 sm:top-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 sm:max-w-lg w-full z-50 max-h-[90vh] overflow-hidden flex flex-col"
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
                            <Package size={24} style={{ color: theme === "dark" ? "#D4AF37" : "#D4AF37" }} />
                          </div>
                          <div>
                            <h2 style={{ color: colors.text }} className="text-xl font-bold">
                              Request Refill
                            </h2>
                            <p style={getMutedText(theme)} className="text-sm">
                              Select any product to request refill
                            </p>
                          </div>
                        </div>
                        <motion.button
                          whileHover={{ scale: 1.1, rotate: 90 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => {
                            setIsGeneralModalOpen(false);
                            setFormData({ productId: "", customProductName: "", quantity: "", priority: "Medium", note: "", useCustomProduct: false });
                            setProductSearchQuery("");
                            setSelectedProduct(null);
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
                        {/* Product Selection Mode Toggle */}
                        <div className="flex items-center gap-3 p-3 rounded-xl" style={{
                          background: theme === "dark" ? colors.panel : colors.card,
                          border: `1px solid ${theme === "dark" ? "rgba(255,255,255,0.08)" : "rgba(200,180,150,0.25)"}`,
                        }}>
                          <button
                            type="button"
                            onClick={() => setFormData({ ...formData, useCustomProduct: false, customProductName: "", productId: "" })}
                            className={`flex-1 py-2 px-4 rounded-lg font-medium text-sm transition-all ${!formData.useCustomProduct
                              ? "font-semibold"
                              : "opacity-60"
                              }`}
                            style={{
                              background: !formData.useCustomProduct
                                ? theme === "dark" ? "rgba(212,175,55,0.2)" : "rgba(212,175,55,0.15)"
                                : "transparent",
                              color: colors.text,
                              border: `1px solid ${!formData.useCustomProduct
                                ? theme === "dark" ? "rgba(212,175,55,0.4)" : "rgba(212,175,55,0.3)"
                                : theme === "dark" ? "rgba(255,255,255,0.08)" : "rgba(200,180,150,0.25)"}`,
                            }}
                          >
                            From List
                          </button>
                          <button
                            type="button"
                            onClick={() => setFormData({ ...formData, useCustomProduct: true, productId: "", customProductName: "" })}
                            className={`flex-1 py-2 px-4 rounded-lg font-medium text-sm transition-all ${formData.useCustomProduct
                              ? "font-semibold"
                              : "opacity-60"
                              }`}
                            style={{
                              background: formData.useCustomProduct
                                ? theme === "dark" ? "rgba(212,175,55,0.2)" : "rgba(212,175,55,0.15)"
                                : "transparent",
                              color: colors.text,
                              border: `1px solid ${formData.useCustomProduct
                                ? theme === "dark" ? "rgba(212,175,55,0.4)" : "rgba(212,175,55,0.3)"
                                : theme === "dark" ? "rgba(255,255,255,0.08)" : "rgba(200,180,150,0.25)"}`,
                            }}
                          >
                            Custom Product
                          </button>
                        </div>

                        {/* Product Selection */}
                        <div>
                          <label style={{ color: colors.text }} className="flex items-center gap-2 mb-2.5 font-medium text-sm">
                            <Package size={16} style={{ color: theme === "dark" ? "#D4AF37" : "#D4AF37" }} />
                            {formData.useCustomProduct ? "Product Name" : "Select Product"} <span className="text-red-500">*</span>
                          </label>

                          {formData.useCustomProduct ? (
                            /* Custom Product Input */
                            <div className="relative">
                              <input
                                type="text"
                                value={formData.customProductName}
                                onChange={(e) => setFormData({ ...formData, customProductName: e.target.value })}
                                required={formData.useCustomProduct}
                                placeholder="Enter product name..."
                                className="w-full pl-12 pr-4 py-3.5 rounded-xl border transition-all focus:outline-none focus:ring-2 focus:ring-offset-2"
                                style={{
                                  background: theme === "dark"
                                    ? colors.panel
                                    : colors.panel,
                                  border: `2px solid ${!formData.customProductName && formData.useCustomProduct ? "#ef4444" : theme === "dark" ? "rgba(255,255,255,0.08)" : "rgba(200,180,150,0.25)"}`,
                                  color: colors.text,
                                }}
                              />
                              <Package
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
                                  value={productSearchQuery}
                                  onChange={(e) => setProductSearchQuery(e.target.value)}
                                  placeholder="Search products..."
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

                              {/* Product Dropdown */}
                              <div className="relative">
                                <select
                                  value={formData.productId}
                                  onChange={(e) => {
                                    const productId = e.target.value;
                                    setFormData({ ...formData, productId });
                                    const product = allStockItems.find(item => item.id === productId);
                                    setSelectedProduct(product || null);
                                  }}
                                  required={!formData.useCustomProduct}
                                  className="w-full pl-12 pr-4 py-3.5 rounded-xl border appearance-none transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 cursor-pointer"
                                  style={{
                                    background: theme === "dark"
                                      ? colors.panel
                                      : colors.panel,
                                    border: `2px solid ${!formData.productId && !formData.useCustomProduct ? "#ef4444" : theme === "dark" ? "rgba(255,255,255,0.08)" : "rgba(200,180,150,0.25)"}`,
                                    color: colors.text,
                                  }}
                                >
                                  <option value="">Choose a product...</option>
                                  {filteredProducts.map((item) => (
                                    <option key={item.id} value={item.id}>
                                      {item.productName} - Stock: {item.currentStock} {item.unit}
                                    </option>
                                  ))}
                                </select>
                                <Package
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

                              {/* Selected Product Info */}
                              {selectedProduct && (
                                <motion.div
                                  initial={{ opacity: 0, y: -10 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  className="mt-3 p-3 rounded-xl"
                                  style={{
                                    background: theme === "dark" ? colors.panel : colors.card,
                                    border: `1px solid ${theme === "dark" ? "rgba(255,255,255,0.08)" : "rgba(200,180,150,0.25)"}`,
                                  }}
                                >
                                  <div className="flex items-center justify-between">
                                    <div>
                                      <p style={getMutedText(theme)} className="text-xs mb-1">Current Stock</p>
                                      <p style={{ color: colors.text }} className="font-semibold">
                                        {selectedProduct.currentStock} {selectedProduct.unit}
                                      </p>
                                    </div>
                                    <div className="text-right">
                                      <p style={getMutedText(theme)} className="text-xs mb-1">Vendor</p>
                                      <p style={{ color: colors.text }} className="font-semibold text-sm">
                                        {selectedProduct.vendor}
                                      </p>
                                    </div>
                                  </div>
                                </motion.div>
                              )}
                            </>
                          )}
                        </div>

                        {/* Quantity */}
                        <div>
                          <label style={{ color: colors.text }} className="block mb-2.5 font-medium text-sm">
                            Required Quantity <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="number"
                            min="1"
                            value={formData.quantity}
                            onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                            required
                            className="w-full px-4 py-3.5 rounded-xl border transition-all focus:outline-none focus:ring-2 focus:ring-offset-2"
                            style={{
                              background: theme === "dark"
                                ? colors.panel
                                : colors.panel,
                              border: `2px solid ${!formData.quantity ? "#ef4444" : theme === "dark" ? "rgba(255,255,255,0.08)" : "rgba(200,180,150,0.25)"}`,
                              color: colors.text,
                            }}
                            placeholder={selectedProduct ? `Enter quantity in ${selectedProduct.unit}` : formData.useCustomProduct ? "Enter quantity" : "Enter quantity"}
                          />
                        </div>

                        {/* Priority */}
                        <div>
                          <label style={{ color: colors.text }} className="block mb-2.5 font-medium text-sm">
                            Priority <span className="text-red-500">*</span>
                          </label>
                          <select
                            value={formData.priority}
                            onChange={(e) => setFormData({ ...formData, priority: e.target.value as "Low" | "Medium" | "High" })}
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

                        {/* Note */}
                        <div>
                          <label style={{ color: colors.text }} className="block mb-2.5 font-medium text-sm">
                            Additional Note
                          </label>
                          <textarea
                            value={formData.note}
                            onChange={(e) => setFormData({ ...formData, note: e.target.value })}
                            rows={3}
                            className="w-full px-4 py-3.5 rounded-xl border transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 resize-none"
                            style={{
                              background: theme === "dark"
                                ? colors.panel
                                : colors.panel,
                              border: `2px solid ${theme === "dark" ? "rgba(255,255,255,0.08)" : "rgba(200,180,150,0.25)"}`,
                              color: colors.text,
                            }}
                            placeholder="Any special instructions or notes..."
                          />
                        </div>

                        {/* Submit Buttons */}
                        <div className="flex gap-3 pt-4">
                          <motion.button
                            type="button"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => {
                              setIsGeneralModalOpen(false);
                              setFormData({ productId: "", customProductName: "", quantity: "", priority: "Medium" as "Low" | "Medium" | "High", note: "", useCustomProduct: false });
                              setProductSearchQuery("");
                              setSelectedProduct(null);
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
            </AnimatePresence>,
            document.body,
          )}
      </div>
    </div >
  );
}

