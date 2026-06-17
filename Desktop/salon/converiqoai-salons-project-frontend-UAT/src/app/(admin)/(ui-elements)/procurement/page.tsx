"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { 
  Building2, 
  Package, 
  Wrench, 
  FileText, 
  Star, 
  AlertTriangle,
  Clock,
  Sparkles,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import DashboardHeader from "@/components/header/DashboardHeader";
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
import { getVendors } from "@/lib/vendorStore";
import { getPurchaseOrders, getLowStockItems, getEquipment } from "@/lib/procurementStore";

interface ModuleCard {
  title: string;
  description: string;
  icon: React.ReactNode;
  href: string;
  badge?: string;
  badgeColor?: string;
}

export default function ProcurementDashboardPage() {
  const router = useRouter();
  const { theme } = useTheme();
  const colors = getGlamourColors(theme);
  const [stats, setStats] = useState({
    totalVendors: 0,
    activeVendors: 0,
    pendingPOs: 0,
    lowStockItems: 0,
    equipmentNeedingService: 0,
  });

  useEffect(() => {
    const vendors = getVendors();
    const purchaseOrders = getPurchaseOrders();
    const lowStockItems = getLowStockItems();
    const equipment = getEquipment();

    setStats({
      totalVendors: vendors.length,
      activeVendors: vendors.filter(v => v.status === "Active").length,
      pendingPOs: purchaseOrders.filter(po => po.status === "Pending" || po.status === "In Transit").length,
      lowStockItems: lowStockItems.length,
      equipmentNeedingService: equipment.filter(eq => eq.status !== "Working").length,
    });
  }, []);

  const glassCard = () => getGlassCard(theme);
  
  // Helper to convert hex to rgba
  const hexToRgba = (hex: string, alpha: number) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r},${g},${b},${alpha})`;
  };

  const cardGlow = useMemo(
    () => ({
      base: theme === "dark" ? "0 10px 35px rgba(0,0,0,0.55)" : "0 12px 30px rgba(15,23,42,0.12)",
      hover: theme === "dark" 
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

  const modules: ModuleCard[] = [
    {
      title: "Vendor Directory",
      description: "Manage suppliers, view ratings, and contact information",
      icon: <Building2 size={28} />,
      href: "/procurement/vendors",
      badge: `${stats.totalVendors} Vendors`,
    },
    {
      title: "Product Refill",
      description: "Request refills for low-stock items and custom products",
      icon: <Package size={28} />,
      href: "/procurement/refill",
      badge: stats.lowStockItems > 0 ? `${stats.lowStockItems} Low Stock` : undefined,
      badgeColor: stats.lowStockItems > 0 ? "red" : undefined,
    },
    {
      title: "Equipment Maintenance",
      description: "Track equipment status and raise maintenance requests",
      icon: <Wrench size={28} />,
      href: "/procurement/maintenance",
      badge: stats.equipmentNeedingService > 0 ? `${stats.equipmentNeedingService} Need Service` : undefined,
      badgeColor: stats.equipmentNeedingService > 0 ? "orange" : undefined,
    },
    {
      title: "Purchase Orders",
      description: "Track and manage all purchase orders",
      icon: <FileText size={28} />,
      href: "/procurement/purchase-orders",
      badge: stats.pendingPOs > 0 ? `${stats.pendingPOs} Pending` : undefined,
      badgeColor: stats.pendingPOs > 0 ? "yellow" : undefined,
    },
    {
      title: "Vendor Ratings",
      description: "Rate vendors after delivery completion",
      icon: <Star size={28} />,
      href: "/procurement/ratings",
    },
  ];

  const kpiCards = useMemo(
    () => [
      {
        label: "Total Vendors",
        value: stats.totalVendors,
        descriptor: "Active suppliers",
        icon: Building2,
        trend: 0, // Can be calculated from historical data if available
      },
      {
        label: "Low Stock Items",
        value: stats.lowStockItems,
        descriptor: "Needs attention",
        icon: AlertTriangle,
        trend: 0,
      },
      {
        label: "Pending POs",
        value: stats.pendingPOs,
        descriptor: "In progress",
        icon: Clock,
        trend: 0,
      },
      {
        label: "Equipment Issues",
        value: stats.equipmentNeedingService,
        descriptor: "Needs service",
        icon: Wrench,
        trend: 0,
      },
    ],
    [stats]
  );

  return (
    <div className="relative min-h-screen overflow-hidden" style={getBackgroundStyle(theme)}>
      <div className="relative z-10 max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 space-y-8">
        {/* Header */}
        <DashboardHeader
          title="Procurement Hub"
          subtitle="Centralized hub for managing vendors, inventory, and procurement operations"
          icon={Building2}
          breadcrumbs={[
            { label: "Home", href: "/Home" },
            { label: "Procurement Hub" },
          ]}
          badges={["Vendors", "Purchase Orders", "Inventory"]}
          meta={`${stats.totalVendors} vendors • ${stats.pendingPOs} pending POs • ${stats.lowStockItems} low-stock items`}
        />

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {kpiCards.map((card) => {
            const trendValue = typeof card.trend === 'number' ? card.trend : 0;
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
                    <div
                      className="p-2.5 rounded-2xl"
                      style={getIconWrapper(theme)}
                    >
                      <Sparkles className="w-5 h-5" style={{ color: colors.iconGold }} />
                    </div>
                    <div
                      className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-semibold ${inter.className}`}
                      style={{
                        background: trendPositive 
                          ? hexToRgba(colors.gold, 0.15)
                          : hexToRgba(colors.iconGold, 0.15),
                        color: trendPositive ? colors.gold : colors.iconGold,
                        border: `1px solid ${trendPositive ? hexToRgba(colors.gold, 0.3) : hexToRgba(colors.iconGold, 0.3)}`,
                      }}
                    >
                      {trendPositive ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownRight className="w-3.5 h-3.5" />}
                      <span>{Math.abs(trendValue)}% vs last week</span>
                    </div>
                  </div>
                  <div className={`text-3xl font-bold ${playfair.className}`} style={{ color: colors.text }}>{card.value}</div>
                  <div className={`text-sm ${inter.className}`} style={{ ...getMutedText(theme) }}>{card.descriptor}</div>
                </div>
                <hr style={getGoldDivider(theme)} className="mt-4" />
              </div>
            );
          })}
        </div>

        {/* Module Cards Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <div className="mb-6">
            <h2 style={{ color: colors.text }} className="text-2xl font-semibold mb-2">
              Quick Access
            </h2>
            <p style={getMutedText(theme)} className="text-sm">
              Access all procurement modules from one place
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {modules.map((module, index) => (
              <motion.div
                key={module.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.2 + index * 0.05 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                onClick={() => router.push(module.href)}
                className="cursor-pointer"
              >
                <div style={getGlassCard(theme)} className="p-6 h-full space-y-4 relative">
                  {/* Badge */}
                  {module.badge && (
                    <div className="absolute top-4 right-4">
                      <span
                        className="px-3 py-1 rounded-full text-xs font-medium"
                        style={{
                          background: hexToRgba(colors.gold, theme === "dark" ? 0.2 : 0.1),
                          border: `1px solid ${colors.borderGold}`,
                          color: colors.iconGold,
                        }}
                      >
                        {module.badge}
                      </span>
                    </div>
                  )}

                  {/* Icon */}
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4"
                    style={{
                      background: theme === "dark"
                        ? `linear-gradient(135deg, ${hexToRgba(colors.gold, 0.2)}, ${hexToRgba(colors.gold, 0.1)})`
                        : `linear-gradient(135deg, ${hexToRgba(colors.iconGold, 0.15)}, rgba(255,255,255,0.9))`,
                      border: `2px solid ${colors.borderGold}`,
                      boxShadow: theme === "dark"
                        ? `0 8px 32px ${hexToRgba(colors.gold, 0.2)}`
                        : `0 8px 24px ${hexToRgba(colors.iconGold, 0.15)}`,
                    }}
                  >
                    <div style={{ color: colors.iconGold }}>
                      {module.icon}
                    </div>
                  </div>

                  {/* Content */}
                  <div>
                    <h3 style={{ color: colors.text }} className="text-xl font-semibold mb-2">
                      {module.title}
                    </h3>
                    <p style={getMutedText(theme)} className="text-sm leading-relaxed">
                      {module.description}
                    </p>
                  </div>

                  {/* Arrow */}
                  <div className="flex items-center gap-2 pt-2">
                    <span style={getMutedText(theme)} className="text-sm font-medium">
                      Open Module
                    </span>
                    <motion.div
                      animate={{ x: [0, 4, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                        style={{ color: colors.iconGold }}
                      >
                        <path
                          d="M6 12L10 8L6 4"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          style={getGlassCard(theme)}
          className="p-6"
        >
          <h2 style={{ color: colors.text }} className="text-xl font-semibold mb-4">
            Quick Actions
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => router.push("/procurement/vendors")}
              style={getGoldButton(theme, "primary")}
              className="flex items-center gap-2 px-4 py-3 rounded-xl font-medium text-sm"
            >
              <Building2 size={18} />
              Add Vendor
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => router.push("/procurement/refill")}
              style={getGoldButton(theme, "primary")}
              className="flex items-center gap-2 px-4 py-3 rounded-xl font-medium text-sm"
            >
              <Package size={18} />
              Request Refill
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => router.push("/procurement/maintenance")}
              style={getGoldButton(theme, "primary")}
              className="flex items-center gap-2 px-4 py-3 rounded-xl font-medium text-sm"
            >
              <Wrench size={18} />
              Maintenance
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => router.push("/procurement/ratings")}
              style={getGoldButton(theme, "primary")}
              className="flex items-center gap-2 px-4 py-3 rounded-xl font-medium text-sm"
            >
              <Star size={18} />
              Rate Vendor
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

