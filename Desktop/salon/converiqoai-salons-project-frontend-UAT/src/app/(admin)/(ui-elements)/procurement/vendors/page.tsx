"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Plus,
  Filter,
  X,
  CheckCircle2,
  Building2,
  Sparkles,
  ArrowUpRight,
  ArrowDownRight,
  UserRound,
  ClipboardList,
  Download,
  Star,
} from "lucide-react";
import DashboardHeader from "@/components/header/DashboardHeader";
import { useAuth } from "@/hooks/useAuth";
import { exportService } from "@/utils/exportService";
import { StandardTable, Column } from "@/components/common/StandardTable";
import { useTheme } from "@/context/ThemeContext";
import {
  getBackgroundStyle,
  getMutedText,
  getPillStyle,
  getFilterPanel,
  getGlassCard,
  getGoldButton,
  getGlamourColors,
  getIconWrapper,
  getGoldDivider,
  playfair,
  inter,
} from "@/utils/glamourTheme";
import VendorCard, { Vendor } from "@/components/vendor/VendorCard";
import { getVendors, addVendor } from "@/lib/vendorStore";
import ProcurementRAGBadge, { ProcurementRAGClassification } from "@/components/procurement/RAGBadge";

type CategoryFilter = "All" | "Products" | "Consumables" | "Equipment";

export default function VendorsPage() {
  const { user } = useAuth();
  const { theme } = useTheme();
  const colors = getGlamourColors(theme);
  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [pageSize, setPageSize] = useState(10);

  const columns: Column<Vendor>[] = [
    {
      key: "name",
      header: "Vendor Name",
      sortable: true,
      render: (v) => (
        <div className="flex items-center gap-3">
          <div className="flex flex-col">
            <span className="font-semibold text-gray-900 dark:text-gray-100">{v.name}</span>
            <span className="text-xs text-gray-500 dark:text-gray-400">{v.id}</span>
          </div>
          {v.classification && (
            <ProcurementRAGBadge classification={v.classification} />
          )}
        </div>
      )
    },
    {
      key: "category",
      header: "Category",
      sortable: true,
      render: (v) => (
        <span
          className="px-3 py-1 rounded-full text-xs font-medium"
          style={{
            background: theme === "dark"
              ? "rgba(212,175,55,0.15)"
              : "rgba(212,175,55,0.2)",
            border: `1px solid ${colors.borderGold}`,
            color: colors.text,
          }}
        >
          {v.category}
        </span>
      )
    },
    {
      key: "contact",
      header: "Contact Details",
      render: (v) => (
        <div className="flex flex-col">
          <span className="font-medium text-gray-900 dark:text-gray-100">{v.contact.person}</span>
          <span className="text-xs text-gray-500 dark:text-gray-400">{v.contact.email}</span>
        </div>
      )
    },
    {
      key: "rating",
      header: "Rating",
      sortable: true,
      render: (v) => (
        <div className="flex items-center gap-1.5">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={12}
                className={i < Math.floor(v.rating) ? "fill-amber-400 text-amber-400" : "text-gray-300"}
              />
            ))}
          </div>
          <span className="font-medium text-sm text-gray-700 dark:text-gray-300">{v.rating.toFixed(1)}</span>
        </div>
      )
    },
    {
      key: "status",
      header: "Status",
      sortable: true,
      render: (v) => (
        <span
          className="px-3 py-1 rounded-full text-xs font-semibold"
          style={{
            background: v.status === "Active"
              ? theme === "dark" ? "rgba(34,197,94,0.2)" : "rgba(34,197,94,0.1)"
              : theme === "dark" ? "rgba(239,68,68,0.2)" : "rgba(239,68,68,0.1)",
            border: `1px solid ${v.status === "Active" ? "rgba(34,197,94,0.4)" : "rgba(239,68,68,0.4)"}`,
            color: v.status === "Active"
              ? theme === "dark" ? "#4ade80" : "#16a34a"
              : theme === "dark" ? "#f87171" : "#dc2626",
          }}
        >
          {v.status}
        </span>
      )
    }
  ];

  const handleExport = async (format: 'csv' | 'xlsx') => {
    if (vendors.length === 0) {
      alert('No data to export');
      return;
    }

    const exportData = vendors.map(v => ({
      'Vendor Name': v.name,
      'Category': v.category,
      'Contact Person': v.contact.person,
      'Email': v.contact.email,
      'Phone': v.contact.phone,
      'Status': v.status,
      'Rating': v.rating,
      'GST No': v.gstNo || 'N/A'
    }));

    exportService.exportData({
      data: exportData,
      format,
      meta: {
        tenant: "GlamourSalon",
        module: "Vendors",
        scope: "all",
        exportedBy: user?.full_name || user?.email || "Admin",
        environment: process.env.NODE_ENV || 'production'
      }
    });
  };
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    category: "Products" as "Products" | "Consumables" | "Equipment",
    contactPerson: "",
    phone: "",
    email: "",
    address: "",
    gstNo: "",
    supplies: "",
    paymentTerms: "",
    notes: "",
    classification: "normal" as ProcurementRAGClassification,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const itemsPerPage = 12;

  useEffect(() => {
    setVendors(getVendors());
  }, []);

  useEffect(() => {
    setIsMounted(true);
    return () => setIsMounted(false);
  }, []);

  // lock background scroll when modal is open
  useEffect(() => {
    if (typeof document === "undefined") return;
    const originalOverflow = document.body.style.overflow;
    if (isModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = originalOverflow;
    }
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [isModalOpen]);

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

  const vendorMetrics = useMemo(() => {
    if (!vendors.length) {
      return {
        total: 0,
        products: 0,
        consumables: 0,
        equipment: 0,
        active: 0,
        critical: 0,
      };
    }
    const total = vendors.length;
    const products = vendors.filter((v) => v.category === "Products").length;
    const consumables = vendors.filter((v) => v.category === "Consumables").length;
    const equipment = vendors.filter((v) => v.category === "Equipment").length;
    const active = vendors.filter((v) => v.status === "Active").length;
    const critical = vendors.filter(
      (v) => v.classification && v.classification !== "normal",
    ).length;

    return {
      total,
      products,
      consumables,
      equipment,
      active,
      critical,
    };
  }, [vendors]);

  const kpiCards = useMemo(
    () => [
      {
        label: "All Vendors",
        value: vendorMetrics.total,
        descriptor: "Total suppliers",
        trend: 6,
      },
      {
        label: "Products",
        value: vendorMetrics.products,
        descriptor: "Product suppliers",
        trend: 3,
      },
      {
        label: "Consumables",
        value: vendorMetrics.consumables,
        descriptor: "Consumable vendors",
        trend: 1,
      },
      {
        label: "Equipment",
        value: vendorMetrics.equipment,
        descriptor: "Equipment partners",
        trend: 2,
      },
    ],
    [vendorMetrics],
  );

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) newErrors.name = "Vendor name is required";
    if (!formData.contactPerson.trim()) newErrors.contactPerson = "Contact person is required";
    if (!formData.phone.trim()) newErrors.phone = "Phone is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }
    if (!formData.address.trim()) newErrors.address = "Address is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    try {
      addVendor({
        name: formData.name,
        category: formData.category,
        rating: 0,
        lastDelivery: "Never",
        contact: {
          person: formData.contactPerson,
          phone: formData.phone,
          email: formData.email,
          address: formData.address,
        },
        status: "Active",
        gstNo: formData.gstNo || undefined,
        classification: formData.classification,
      });

      // Refresh vendor list
      setVendors(getVendors());

      setShowSuccess(true);
      setIsModalOpen(false);

      // Reset form
      setFormData({
        name: "",
        category: "Products",
        contactPerson: "",
        phone: "",
        email: "",
        address: "",
        gstNo: "",
        supplies: "",
        paymentTerms: "",
        notes: "",
        classification: "normal",
      });
      setErrors({});

      setTimeout(() => setShowSuccess(false), 3000);
    } catch (error) {
      console.error("Error adding vendor:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const filteredVendors = useMemo(() => {
    return vendors.filter((vendor) => {
      const matchesSearch =
        vendor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        vendor.contact.person.toLowerCase().includes(searchQuery.toLowerCase()) ||
        vendor.contact.email.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory =
        categoryFilter === "All" || vendor.category === categoryFilter;

      return matchesSearch && matchesCategory;
    });
  }, [vendors, searchQuery, categoryFilter]);

  const totalPages = Math.ceil(filteredVendors.length / itemsPerPage);
  const paginatedVendors = filteredVendors.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const categories: CategoryFilter[] = ["All", "Products", "Consumables", "Equipment"];

  const getFieldClasses = (hasError?: boolean) =>
    [
      "w-full rounded-2xl border px-4 py-3 text-base shadow-sm transition focus:outline-none focus:ring-2",
      "bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100",
      hasError
        ? "border-red-300 focus:ring-red-400"
        : "border-gray-200 dark:border-gray-700 focus:ring-[#D4AF37]",
    ].join(" ");


  const SectionTitle = ({
    label,
    icon: Icon,
  }: {
    label: string;
    icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  }) => (
    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 flex items-center gap-2 mb-4">
      <Icon className="w-5 h-5 text-amber-600" />
      {label}
    </h3>
  );

  return (
    <div className="relative min-h-screen overflow-hidden" style={getBackgroundStyle(theme)}>
      <div className="relative max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 space-y-8">
        <DashboardHeader
          title="Vendor Directory"
          subtitle="Manage procurement partners, ratings, and onboarding from one place"
          icon={Building2}
          breadcrumbs={[
            { label: "Home", href: "/Home" },
            { label: "Procurement Hub", href: "/procurement" },
            { label: "Vendors" },
          ]}
          badges={["Suppliers", "Compliance", "Ratings"]}
          meta={`${vendorMetrics.total} total vendors • ${vendorMetrics.active} active • ${vendorMetrics.critical} watchlist`}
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
                onClick={() => setIsModalOpen(true)}
                className="px-6 py-3 rounded-2xl font-semibold flex items-center gap-2 shadow-lg"
                style={getGoldButton(theme, "primary")}
              >
                <Plus size={18} />
                Add Vendor
              </motion.button>
            </div>
          }
        />

        {/* KPI strip */}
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

        <div className="flex justify-end">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsModalOpen(true)}
            style={getGoldButton(theme, "primary")}
            className="flex items-center gap-2 px-6 py-3 rounded-2xl font-medium"
          >
            <Plus size={18} />
            Add Vendor
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleExport('csv')}
            style={{
              ...getGoldButton(theme, "ghost"),
              marginLeft: '12px'
            }}
            className="flex items-center gap-2 px-6 py-3 rounded-2xl font-medium"
          >
            <Download size={18} />
            Export CSV
          </motion.button>
        </div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <div style={getFilterPanel(theme)} className="p-4 sm:p-6">
            {/* Search Bar */}
            <div className="relative mb-4">
              <Search
                size={20}
                className="absolute left-4 top-1/2 transform -translate-y-1/2"
                style={{ color: colors.textMuted }}
              />
              <input
                type="text"
                placeholder="Search vendors by name, contact, or email..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full pl-12 pr-4 py-3 rounded-xl border transition-all focus:outline-none focus:ring-2"
                style={{
                  background: theme === "dark"
                    ? colors.panel
                    : colors.card,
                  borderColor: theme === "dark"
                    ? "rgba(255,255,255,0.06)"
                    : "rgba(200,180,150,0.18)",
                  color: colors.text,
                }}
              />
            </div>

            {/* Category Filters */}
            <div className="flex flex-wrap items-center gap-2">
              <Filter size={16} style={{ color: colors.textMuted }} />
              <span style={getMutedText(theme)} className="text-sm mr-2">
                Category:
              </span>
              {categories.map((category) => (
                <motion.button
                  key={category}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    setCategoryFilter(category);
                    setCurrentPage(1);
                  }}
                  style={getPillStyle(theme, categoryFilter === category)}
                  className="cursor-pointer"
                >
                  {category}
                </motion.button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Results Count */}
        <div style={getMutedText(theme)} className="text-sm">
          Showing {filteredVendors.length} vendor{filteredVendors.length !== 1 ? "s" : ""}
        </div>

        {/* Vendor Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <StandardTable
            data={filteredVendors}
            columns={columns}
            loading={false}
            totalItems={filteredVendors.length}
            currentPage={currentPage}
            pageSize={pageSize}
            onPageChange={setCurrentPage}
            onPageSizeChange={(size: number) => {
              setPageSize(size);
              setCurrentPage(1);
            }}
            label="vendors"
            emptyState={{
              title: "No vendors found",
              description: "Try adjusting your search or filters to find what you're looking for.",
            }}
          />
        </motion.div>

        {/* Success Toast */}
        <AnimatePresence>
          {showSuccess && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              style={getGlassCard(theme)}
              className="fixed bottom-6 right-6 p-4 flex items-center gap-3 bg-green-500/20 border-green-500/40 z-50 max-w-md"
            >
              <CheckCircle2 size={20} className="text-green-500" />
              <p style={{ color: theme === "dark" ? "#4ade80" : "#16a34a" }} className="font-medium">
                Vendor added successfully!
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Add Vendor Modal */}
        {isMounted &&
          createPortal(
            <AnimatePresence>
              {isModalOpen && (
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
                      className="relative w-full max-w-2xl bg-transparent rounded-[28px] outline-none focus:outline-none my-8"
                      onClick={(e) => e.stopPropagation()}
                      role="dialog"
                      aria-modal="true"
                      aria-labelledby="add-vendor-title"
                    >
                      <div className="relative bg-white dark:bg-gray-900 rounded-[28px] shadow-2xl border border-gray-200 dark:border-gray-800 flex flex-col">
                        <div className="flex items-start justify-between p-6 border-b border-gray-200 dark:border-gray-800 bg-gradient-to-r from-slate-50 to-gray-50 dark:from-gray-900 dark:to-gray-800 rounded-t-[28px]">
                          <div>
                            <h2 id="add-vendor-title" className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                              Add New Vendor
                            </h2>
                            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                              Fill in supplier details below. Fields marked with <span className="text-red-500">*</span> are required.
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

                        <div className="p-6 max-h-[calc(90vh-120px)] overflow-y-auto">
                          <form id="vendor-form" onSubmit={handleSubmit} className="space-y-8">
                            <section>
                              <SectionTitle label="Basic Information" icon={UserRound} />
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                  <label className="text-sm font-semibold text-gray-800 dark:text-gray-100 flex items-center gap-1 mb-1">
                                    Vendor Name <span className="text-red-500">*</span>
                                  </label>
                                  <input
                                    type="text"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    className={getFieldClasses(!!errors.name)}
                                    placeholder="Enter vendor name"
                                  />
                                  {errors.name ? (
                                    <p className="text-xs text-red-500 mt-1">{errors.name}</p>
                                  ) : (
                                    <p className="text-xs text-gray-500 mt-1">Official registered vendor name.</p>
                                  )}
                                </div>
                                <div>
                                  <label className="text-sm font-semibold text-gray-800 dark:text-gray-100 flex items-center gap-1 mb-1">
                                    Email <span className="text-red-500">*</span>
                                  </label>
                                  <input
                                    type="email"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    className={getFieldClasses(!!errors.email)}
                                    placeholder="name@company.com"
                                  />
                                  <p className={`text-xs mt-1 ${errors.email ? "text-red-500" : "text-gray-500"}`}>
                                    We’ll never share this email with anyone else.
                                  </p>
                                </div>
                                <div>
                                  <label className="text-sm font-semibold text-gray-800 dark:text-gray-100 flex items-center gap-1 mb-1">
                                    Phone <span className="text-red-500">*</span>
                                  </label>
                                  <input
                                    type="tel"
                                    value={formData.phone}
                                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                    className={getFieldClasses(!!errors.phone)}
                                    placeholder="+91 98765 43210"
                                  />
                                  <p className={`text-xs mt-1 ${errors.phone ? "text-red-500" : "text-gray-500"}`}>
                                    Include country code for international vendors.
                                  </p>
                                </div>
                                <div>
                                  <label className="text-sm font-semibold text-gray-800 dark:text-gray-100 flex items-center gap-1 mb-1">
                                    Category <span className="text-red-500">*</span>
                                  </label>
                                  <select
                                    value={formData.category}
                                    onChange={(e) =>
                                      setFormData({ ...formData, category: e.target.value as "Products" | "Consumables" | "Equipment" })
                                    }
                                    className={`${getFieldClasses()} appearance-none`}
                                  >
                                    <option value="Products">Products</option>
                                    <option value="Consumables">Consumables</option>
                                    <option value="Equipment">Equipment</option>
                                  </select>
                                </div>
                                <div>
                                  <label className="text-sm font-semibold text-gray-800 dark:text-gray-100 flex items-center gap-1 mb-1">
                                    Contact Person <span className="text-red-500">*</span>
                                  </label>
                                  <input
                                    type="text"
                                    value={formData.contactPerson}
                                    onChange={(e) => setFormData({ ...formData, contactPerson: e.target.value })}
                                    className={getFieldClasses(!!errors.contactPerson)}
                                    placeholder="Enter contact person name"
                                  />
                                  {errors.contactPerson && <p className="text-xs text-red-500 mt-1">{errors.contactPerson}</p>}
                                </div>
                                <div>
                                  <label className="text-sm font-semibold text-gray-800 dark:text-gray-100 flex items-center gap-1 mb-1">
                                    Classification
                                  </label>
                                  <select
                                    value={formData.classification}
                                    onChange={(e) =>
                                      setFormData({ ...formData, classification: e.target.value as ProcurementRAGClassification })
                                    }
                                    className={`${getFieldClasses()} appearance-none`}
                                  >
                                    <option value="normal">Normal</option>
                                    <option value="high">High Priority</option>
                                    <option value="critical">Critical</option>
                                  </select>
                                </div>
                              </div>
                              <div className="mt-4">
                                <label className="text-sm font-semibold text-gray-800 dark:text-gray-100 flex items-center gap-1 mb-1">
                                  Address <span className="text-red-500">*</span>
                                </label>
                                <textarea
                                  value={formData.address}
                                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                                  rows={3}
                                  className={`${getFieldClasses(!!errors.address)} resize-none`}
                                  placeholder="Enter vendor address"
                                />
                                {errors.address && <p className="text-xs text-red-500 mt-1">{errors.address}</p>}
                              </div>
                            </section>

                            <section>
                              <SectionTitle label="Additional Information" icon={ClipboardList} />
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                  <label className="text-sm font-semibold text-gray-800 dark:text-gray-100 mb-1 block">
                                    GST Number
                                  </label>
                                  <input
                                    type="text"
                                    value={formData.gstNo}
                                    onChange={(e) => setFormData({ ...formData, gstNo: e.target.value })}
                                    className={getFieldClasses()}
                                    placeholder="Enter GST number (optional)"
                                  />
                                </div>
                                <div>
                                  <label className="text-sm font-semibold text-gray-800 dark:text-gray-100 mb-1 block">
                                    Payment Terms
                                  </label>
                                  <input
                                    type="text"
                                    value={formData.paymentTerms}
                                    onChange={(e) => setFormData({ ...formData, paymentTerms: e.target.value })}
                                    className={getFieldClasses()}
                                    placeholder="e.g., Net 30, COD, etc."
                                  />
                                </div>
                              </div>
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                                <div className="md:col-span-2">
                                  <label className="text-sm font-semibold text-gray-800 dark:text-gray-100 mb-1 block">
                                    Supplies
                                  </label>
                                  <textarea
                                    value={formData.supplies}
                                    onChange={(e) => setFormData({ ...formData, supplies: e.target.value })}
                                    rows={3}
                                    className={`${getFieldClasses()} resize-none`}
                                    placeholder="List supplies provided by this vendor"
                                  />
                                </div>
                                <div className="md:col-span-2">
                                  <label className="text-sm font-semibold text-gray-800 dark:text-gray-100 mb-1 block">
                                    Notes
                                  </label>
                                  <textarea
                                    value={formData.notes}
                                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                                    rows={4}
                                    className={`${getFieldClasses()} resize-none`}
                                    placeholder="Additional notes about this vendor"
                                  />
                                </div>
                              </div>

                              <div className="mt-5 rounded-2xl border border-amber-100 bg-amber-50/80 p-4 flex items-start gap-3 text-sm text-amber-900">
                                <div className="w-8 h-8 rounded-full bg-white/80 flex items-center justify-center shadow">
                                  <Sparkles className="w-4 h-4 text-amber-500" />
                                </div>
                                <p>
                                  Tip: Add a quick summary in notes so onboarding teams instantly know the vendor’s strengths or
                                  limitations.
                                </p>
                              </div>
                            </section>
                          </form>
                        </div>

                        <div className="flex items-center justify-end gap-3 px-6 py-5 border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 rounded-b-[28px]">
                          <button
                            type="button"
                            onClick={() => setIsModalOpen(false)}
                            className="px-6 py-3 rounded-2xl border border-gray-200 text-gray-700 bg-white hover:bg-gray-50 dark:bg-gray-900 dark:text-gray-200 dark:border-gray-700"
                          >
                            Cancel
                          </button>
                          <motion.button
                            type="button"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            disabled={isSubmitting}
                            className="px-6 py-3 rounded-2xl font-semibold text-white shadow-lg disabled:opacity-60 flex items-center gap-2"
                            style={{
                              background: "linear-gradient(95deg,#D4AF37,#C8972A)",
                              boxShadow: "0 10px 30px rgba(212,175,55,0.35)",
                            }}
                            onClick={(e) => {
                              e.preventDefault();
                              const form = document.getElementById("vendor-form") as HTMLFormElement | null;
                              form?.requestSubmit();
                            }}
                          >
                            {isSubmitting ? "Adding..." : (
                              <>
                                <Plus size={18} />
                                Add Vendor
                              </>
                            )}
                          </motion.button>
                        </div>
                      </div>
                    </motion.div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>,
            document.body,
          )}
      </div>
    </div>
  );
}
