"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import { motion } from "framer-motion";
import { Star, Send, Sparkles, ArrowUpRight, ArrowDownRight, Download } from "lucide-react";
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
import { addVendorRating } from "@/lib/procurementStore";
import { getVendors } from "@/lib/vendorStore";
import { Vendor } from "@/components/vendor/VendorCard";
import { sampleVendorRatings, sampleVendorOverallRatings } from "@/dummy-data/procurement/ratings-data";

export default function VendorRatingsPage() {
  const { user } = useAuth();
  const { theme } = useTheme();
  const colors = getGlamourColors(theme);
  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const handleExport = async (format: 'csv' | 'xlsx') => {
    if (sampleVendorRatings.length === 0) {
      alert('No ratings to export');
      return;
    }

    const exportData = sampleVendorRatings.map(r => ({
      'Vendor': r.vendor_name,
      'Rating': r.rating,
      'Review': r.review,
      'Rated By': r.rated_by,
      'Date': new Date(r.rated_at).toLocaleDateString(),
      'Quality': r.categories.quality,
      'Delivery': r.categories.delivery,
      'Pricing': r.categories.pricing,
      'Communication': r.categories.communication,
      'Reliability': r.categories.reliability
    }));

    exportService.exportData({
      data: exportData,
      format,
      meta: {
        tenant: "GlamourSalon",
        module: "VendorRatings",
        scope: "all",
        exportedBy: user?.full_name || user?.email || 'Admin',
        environment: process.env.NODE_ENV || 'production'
      }
    });
  };

  const columns: Column<typeof sampleVendorRatings[0]>[] = [
    {
      key: "vendor_name",
      header: "Vendor",
      sortable: true,
      render: (r) => (
        <div className="flex flex-col">
          <span className="font-semibold text-gray-900 dark:text-gray-100">{r.vendor_name}</span>
          <span className="text-xs text-gray-500 dark:text-gray-400">{r.product_service}</span>
        </div>
      )
    },
    {
      key: "rating",
      header: "Rating",
      sortable: true,
      render: (r) => (
        <div className="flex items-center gap-1 text-amber-500">
          <Star size={14} className="fill-current" />
          <span className="font-medium">{r.rating}</span>
        </div>
      )
    },
    {
      key: "rated_by",
      header: "Rated By",
      render: (r) => (
        <div className="flex flex-col">
          <span className="font-medium">{r.rated_by}</span>
          <span className="text-[10px] text-gray-500 uppercase tracking-wider">{r.rated_by_role}</span>
        </div>
      )
    },
    {
      key: "rated_at",
      header: "Date",
      sortable: true,
      render: (r) => new Date(r.rated_at).toLocaleDateString()
    }
  ];
  const [formData, setFormData] = useState({
    vendorId: "",
    overallRating: 0,
    deliveryTime: 5,
    productQuality: 5,
    accuracy: 5,
    packaging: 5,
    comment: "",
  });
  const [hoveredStar, setHoveredStar] = useState(0);
  const [showSuccess, setShowSuccess] = useState(false);

  const ratingMetrics = useMemo(() => {
    const totalRatings = sampleVendorRatings.length;
    if (!totalRatings) {
      return {
        totalRatings: 0,
        avgRating: "0.0",
        topVendor: "-",
        vendorsTracked: vendors.length,
      };
    }

    const avgRatingNumber =
      sampleVendorRatings.reduce((sum, r) => sum + r.rating, 0) / totalRatings;

    const top =
      sampleVendorOverallRatings.length > 0
        ? sampleVendorOverallRatings.reduce((best, current) =>
          current.overall_rating > best.overall_rating ? current : best,
          sampleVendorOverallRatings[0])
        : null;

    return {
      totalRatings,
      avgRating: avgRatingNumber.toFixed(1),
      topVendor: top?.vendor_name ?? "-",
      vendorsTracked: vendors.length,
    };
  }, [vendors.length]);

  const kpiCards = useMemo(
    () => [
      {
        label: "Total Ratings",
        value: ratingMetrics.totalRatings,
        descriptor: "Historical reviews",
        trend: 6,
      },
      {
        label: "Average Rating",
        value: ratingMetrics.avgRating,
        descriptor: "/ 5.0 overall",
        trend: 3,
      },
      {
        label: "Top Vendor",
        value: ratingMetrics.topVendor,
        descriptor: "Highest performer",
        trend: 8,
      },
      {
        label: "Active Vendors",
        value: ratingMetrics.vendorsTracked,
        descriptor: "Available to rate",
        trend: 2,
      },
    ],
    [ratingMetrics],
  );

  useEffect(() => {
    setVendors(getVendors());
  }, []);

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.vendorId || formData.overallRating === 0) return;

    const selectedVendor = vendors.find(v => v.id === formData.vendorId);
    if (!selectedVendor) return;

    addVendorRating({
      vendorId: formData.vendorId,
      vendorName: selectedVendor.name,
      overallRating: formData.overallRating,
      deliveryTime: formData.deliveryTime,
      productQuality: formData.productQuality,
      accuracy: formData.accuracy,
      packaging: formData.packaging,
      comment: formData.comment,
    });

    setShowSuccess(true);
    setFormData({
      vendorId: "",
      overallRating: 0,
      deliveryTime: 5,
      productQuality: 5,
      accuracy: 5,
      packaging: 5,
      comment: "",
    });
    setTimeout(() => setShowSuccess(false), 3000);
  };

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

  const renderStarRating = (
    value: number,
    onChange: (value: number) => void,
    label: string
  ) => {
    return (
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label style={{ color: colors.text }} className="font-medium">
            {label}
          </label>
          <span style={getMutedText(theme)} className="text-sm">
            {value}/5
          </span>
        </div>
        <div className="flex items-center gap-2">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              onClick={() => onChange(star)}
              onMouseEnter={() => setHoveredStar(star)}
              onMouseLeave={() => setHoveredStar(0)}
              className="transition-transform hover:scale-110"
            >
              <Star
                size={24}
                className={
                  star <= (hoveredStar || value)
                    ? "fill-yellow-400 text-yellow-400"
                    : "text-gray-400"
                }
              />
            </button>
          ))}
        </div>
      </div>
    );
  };

  const renderSlider = (
    value: number,
    onChange: (value: number) => void,
    label: string
  ) => {
    return (
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label style={{ color: colors.text }} className="font-medium">
            {label}
          </label>
          <span style={getMutedText(theme)} className="text-sm">
            {value}/5
          </span>
        </div>
        <input
          type="range"
          min="1"
          max="5"
          step="0.5"
          value={value}
          onChange={(e) => onChange(parseFloat(e.target.value))}
          className="w-full h-2 rounded-lg appearance-none cursor-pointer"
          style={{
            background: theme === "dark"
              ? "rgba(255,255,255,0.1)"
              : "rgba(200,180,150,0.2)",
          }}
        />
        <div className="flex justify-between text-xs" style={getMutedText(theme)}>
          <span>Poor</span>
          <span>Excellent</span>
        </div>
      </div>
    );
  };

  return (
    <div className="relative min-h-screen overflow-hidden" style={getBackgroundStyle(theme)}>
      <div className="relative z-10 w-full max-w-6xl 2xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-10">
        <DashboardHeader
          title="Vendor Rating"
          subtitle="Capture quality feedback across logistics, accuracy, and service experience"
          icon={Star}
          breadcrumbs={[
            { label: "Home", href: "/Home" },
            { label: "Procurement Hub", href: "/procurement" },
            { label: "Vendor Rating" },
          ]}
          badges={["Compliance", "Quality", "CX"]}
          meta={`${ratingMetrics.totalRatings} ratings • Avg ${ratingMetrics.avgRating}/5 • Top ${ratingMetrics.topVendor}`}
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

        {/* KPI Strip (dummy-data backed) */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.08 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4"
        >
          <div style={getGlassCard(theme)} className="p-4 rounded-2xl border border-gray-200/40 dark:border-gray-700/60">
            <p style={getMutedText(theme)} className="text-xs font-medium mb-1">
              Total Ratings
            </p>
            <p className="text-2xl font-bold" style={{ color: colors.text }}>
              {ratingMetrics.totalRatings}
            </p>
            <p style={getMutedText(theme)} className="text-xs mt-1">
              Historical vendor reviews
            </p>
          </div>
          <div style={getGlassCard(theme)} className="p-4 rounded-2xl border border-gray-200/40 dark:border-gray-700/60">
            <p style={getMutedText(theme)} className="text-xs font-medium mb-1">
              Avg Rating
            </p>
            <p className="text-2xl font-bold" style={{ color: colors.text }}>
              {ratingMetrics.avgRating}
            </p>
            <p style={getMutedText(theme)} className="text-xs mt-1">
              / 5.0 across all vendors
            </p>
          </div>
          <div style={getGlassCard(theme)} className="p-4 rounded-2xl border border-gray-200/40 dark:border-gray-700/60">
            <p style={getMutedText(theme)} className="text-xs font-medium mb-1">
              Top Vendor
            </p>
            <p className="text-sm font-semibold" style={{ color: colors.text }}>
              {ratingMetrics.topVendor}
            </p>
            <p style={getMutedText(theme)} className="text-xs mt-1">
              By overall rating
            </p>
          </div>
        </motion.div>

        {/* Success Toast */}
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
              Rating submitted successfully!
            </p>
          </motion.div>
        )}

        {/* Rating Form */}
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          onSubmit={handleSubmit}
          style={getGlassCard(theme)}
          className="max-w-4xl mx-auto w-full p-6 sm:p-8 space-y-6"
        >
          {/* Vendor Selection */}
          <div>
            <label style={{ color: colors.text }} className="block mb-2 font-medium">
              Select Vendor <span className="text-red-500">*</span>
            </label>
            <select
              value={formData.vendorId}
              onChange={(e) => setFormData({ ...formData, vendorId: e.target.value })}
              style={inputStyle}
              required
            >
              <option value="">Choose a vendor...</option>
              {vendors.map((vendor) => (
                <option key={vendor.id} value={vendor.id}>
                  {vendor.name} - {vendor.category}
                </option>
              ))}
            </select>
          </div>

          {/* Overall Rating */}
          <div className="pt-4 border-t" style={{ borderColor: theme === "dark" ? "rgba(255,255,255,0.06)" : "rgba(200,180,150,0.18)" }}>
            <label style={{ color: colors.text }} className="block mb-4 font-semibold text-lg">
              Overall Rating <span className="text-red-500">*</span>
            </label>
            {renderStarRating(
              formData.overallRating,
              (value) => setFormData({ ...formData, overallRating: value }),
              ""
            )}
          </div>

          {/* Quality Ratings */}
          <div className="pt-4 border-t space-y-6" style={{ borderColor: theme === "dark" ? "rgba(255,255,255,0.06)" : "rgba(200,180,150,0.18)" }}>
            <h3 style={{ color: colors.text }} className="font-semibold text-lg mb-4">
              Quality Ratings
            </h3>
            {renderSlider(
              formData.deliveryTime,
              (value) => setFormData({ ...formData, deliveryTime: value }),
              "Delivery Time"
            )}
            {renderSlider(
              formData.productQuality,
              (value) => setFormData({ ...formData, productQuality: value }),
              "Product Quality"
            )}
            {renderSlider(
              formData.accuracy,
              (value) => setFormData({ ...formData, accuracy: value }),
              "Order Accuracy"
            )}
            {renderSlider(
              formData.packaging,
              (value) => setFormData({ ...formData, packaging: value }),
              "Packaging"
            )}
          </div>

          {/* Comment */}
          <div className="pt-4 border-t" style={{ borderColor: theme === "dark" ? "rgba(255,255,255,0.06)" : "rgba(200,180,150,0.18)" }}>
            <label style={{ color: colors.text }} className="block mb-2 font-medium">
              Additional Comments
            </label>
            <textarea
              value={formData.comment}
              onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
              rows={4}
              style={inputStyle}
              placeholder="Share your experience with this vendor..."
            />
          </div>

          <motion.button
            type="submit"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            disabled={!formData.vendorId || formData.overallRating === 0}
            style={getGoldButton(theme, "primary")}
            className="w-full py-3 rounded-xl font-medium flex items-center justify-center gap-2 disabled:opacity-50"
          >
            <Send size={18} />
            Submit Rating
          </motion.button>
        </motion.form>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <div className="flex items-center justify-between mb-4">
            <h2 style={playfair.style} className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              Recent Rating History
            </h2>
          </div>
          <StandardTable
            data={sampleVendorRatings}
            columns={columns}
            loading={false}
            totalItems={sampleVendorRatings.length}
            currentPage={currentPage}
            pageSize={pageSize}
            onPageChange={setCurrentPage}
            onPageSizeChange={(size: number) => {
              setPageSize(size);
              setCurrentPage(1);
            }}
            label="vendor ratings"
            emptyState={{
              title: "No ratings yet",
              description: "Be the first to rate our vendors!",
            }}
          />
        </motion.div>
      </div>
    </div>
  );
}

