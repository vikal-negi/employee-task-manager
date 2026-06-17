"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { useTheme } from '@/context/ThemeContext';
import { getBackgroundStyle, getGlamourColors, GLAMOUR_COLORS } from '@/utils/glamourTheme';
import { CheckCircle2, Clock3, TrendingUp, Check, X, User, Calendar, DollarSign, ShoppingCart, FileText, MessageSquare, Cpu, Search, ArrowRight } from 'lucide-react';


// Comprehensive approval data for all types
const approvalRequests = {
  staff: [
    {
      id: 1,
      type: "leave",
      employee: "Sarah Johnson",
      role: "Senior Stylist",
      branch: "Downtown Salon",
      title: "Annual Leave Request",
      details: "3 days annual leave from 15/01/2025 to 17/01/2025",
      amount: null,
      reason: "Family vacation",
      requestedOn: "08/01/2025",
      priority: "normal",
      status: "pending",
    },
    {
      id: 2,
      type: "attendance",
      employee: "Mike Chen",
      role: "Spa Therapist",
      branch: "Uptown Spa",
      title: "Attendance Edit Request",
      details: "Clock-in time correction for 10/01/2025",
      amount: null,
      reason: "Arrived early but system didn't register",
      requestedOn: "10/01/2025",
      priority: "high",
      status: "pending",
    },
    {
      id: 3,
      type: "overtime",
      employee: "Emma Rodriguez",
      role: "Nail Artist",
      branch: "Midtown Branch",
      title: "Overtime Approval",
      details: "2 hours overtime on 09/01/2025",
      amount: "₹800",
      reason: "Extended client consultation",
      requestedOn: "09/01/2025",
      priority: "normal",
      status: "pending",
    },
    {
      id: 4,
      type: "appointment_override",
      employee: "David Kim",
      role: "Senior Stylist",
      branch: "Luxury Spa Center",
      title: "Appointment Override",
      details: "VIP client booking outside normal hours",
      amount: null,
      reason: "High-profile client request",
      requestedOn: "11/01/2025",
      priority: "urgent",
      status: "pending",
    },
  ],
  system: [
    {
      id: 5,
      type: "salary_commission",
      employee: "System Generated",
      role: "HR System",
      branch: "All Branches",
      title: "Monthly Commission Calculation",
      details: "December 2024 commission payout for all stylists",
      amount: "₹2,45,000",
      reason: "Monthly payroll processing",
      requestedOn: "12/01/2025",
      priority: "high",
      status: "pending",
    },
    {
      id: 6,
      type: "ai_medical",
      employee: "AI Medical Assistant",
      role: "AI System",
      branch: "Downtown Clinic",
      title: "AI Medical Assessment Review",
      details: "Automated skin analysis report for client consultation",
      amount: null,
      reason: "Requires medical professional validation",
      requestedOn: "11/01/2025",
      priority: "normal",
      status: "pending",
    },
  ],
  front_desk: [
    {
      id: 7,
      type: "refund",
      employee: "Priya Sharma",
      role: "Front Desk Manager",
      branch: "Downtown Salon",
      title: "Service Refund Request",
      details: "Full refund for facial treatment - client dissatisfaction",
      amount: "₹3,500",
      reason: "Service not meeting expectations",
      requestedOn: "10/01/2025",
      priority: "high",
      status: "pending",
    },
  ],
  reception: [
    {
      id: 8,
      type: "discount",
      employee: "Rajesh Kumar",
      role: "Reception Lead",
      branch: "Midtown Branch",
      title: "Bulk Booking Discount",
      details: "20% discount approval for corporate group booking",
      amount: "₹15,000",
      reason: "Corporate client loyalty program",
      requestedOn: "09/01/2025",
      priority: "normal",
      status: "pending",
    },
  ],
  procurement: [
    {
      id: 9,
      type: "vendor_payment",
      employee: "Anita Patel",
      role: "Procurement Manager",
      branch: "Central Warehouse",
      title: "Vendor Payment Approval",
      details: "Monthly payment to Beauty Products Ltd.",
      amount: "₹85,000",
      reason: "Regular supplier payment",
      requestedOn: "08/01/2025",
      priority: "high",
      status: "pending",
    },
    {
      id: 10,
      type: "purchase_order",
      employee: "Vikram Singh",
      role: "Procurement Officer",
      branch: "Central Warehouse",
      title: "Purchase Order Approval",
      details: "New equipment order for spa treatment rooms",
      amount: "₹2,25,000",
      reason: "Q4 equipment upgrade",
      requestedOn: "07/01/2025",
      priority: "urgent",
      status: "pending",
    },
  ],
  helpdesk: [
    {
      id: 11,
      type: "complaint_resolution",
      employee: "Sneha Gupta",
      role: "Helpdesk Manager",
      branch: "Customer Care Center",
      title: "Customer Complaint Resolution",
      details: "Escalated complaint about service quality",
      amount: "₹2,000",
      reason: "Compensation for service dissatisfaction",
      requestedOn: "10/01/2025",
      priority: "urgent",
      status: "pending",
    },
  ],
};

const approvalCategories = [
  { key: "staff", title: "Staff Requests", icon: User, color: GLAMOUR_COLORS.gold, count: 4 },
  { key: "system", title: "System Generated", icon: Cpu, color: GLAMOUR_COLORS.warmGold, count: 2 },
  { key: "front_desk", title: "Front Desk", icon: DollarSign, color: GLAMOUR_COLORS.goldAccent, count: 1 },
  { key: "reception", title: "Reception", icon: Calendar, color: GLAMOUR_COLORS.softGold, count: 1 },
  { key: "procurement", title: "Procurement", icon: ShoppingCart, color: GLAMOUR_COLORS.warmGold, count: 2 },
  { key: "helpdesk", title: "Helpdesk", icon: MessageSquare, color: GLAMOUR_COLORS.goldAccent, count: 1 },
];

const insightCards = [
  { label: "Total Approvals Today", value: "47", delta: "+18% vs yesterday", icon: CheckCircle2, color: GLAMOUR_COLORS.gold },
  { label: "Pending Requests", value: "11", delta: "Across all departments", icon: Clock3, color: GLAMOUR_COLORS.warmGold },
  { label: "Approval Rate", value: "94%", delta: "This month", icon: TrendingUp, color: GLAMOUR_COLORS.goldAccent },
];

const ManagerApprovalsPage = () => {
  const { isLoading } = useAuth();
  const { theme } = useTheme();
  const router = useRouter();
  const colors = getGlamourColors(theme);

  const [allRequests, setAllRequests] = useState(approvalRequests);
  const [processingId, setProcessingId] = useState<number | null>(null);
  const [activeFilter, setActiveFilter] = useState<"all" | keyof typeof allRequests>("all");
  const [selectedPriority, setSelectedPriority] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  // Priority options
  const priorities = [
    { value: "all", label: "All Priorities" },
    { value: "urgent", label: "Urgent" },
    { value: "high", label: "High" },
    { value: "normal", label: "Normal" },
  ];

  const handleApprove = async (requestId: number, category: keyof typeof allRequests) => {
    setProcessingId(requestId);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    setAllRequests(prev => ({
      ...prev,
      [category]: prev[category].map(req =>
        req.id === requestId ? { ...req, status: "approved" } : req
      )
    }));
    setProcessingId(null);
  };

  const handleReject = async (requestId: number, category: keyof typeof allRequests) => {
    setProcessingId(requestId);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    setAllRequests(prev => ({
      ...prev,
      [category]: prev[category].map(req =>
        req.id === requestId ? { ...req, status: "rejected" } : req
      )
    }));
    setProcessingId(null);
  };


  const getFilteredRequests = () => {
    let requests: typeof allRequests.staff = [];

    if (activeFilter === "all") {
      Object.values(allRequests).forEach(categoryRequests => {
        requests = [...requests, ...categoryRequests];
      });
    } else {
      requests = allRequests[activeFilter];
    }

    // Apply priority filter
    if (selectedPriority !== "all") {
      requests = requests.filter(req => req.priority === selectedPriority);
    }

    if (searchTerm) {
      requests = requests.filter(req =>
        req.employee.toLowerCase().includes(searchTerm.toLowerCase()) ||
        req.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        req.details.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    return requests.filter(req => req.status === "pending");
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "urgent": return "#dc2626";
      case "high": return "#ea580c";
      case "normal": return GLAMOUR_COLORS.gold;
      default: return GLAMOUR_COLORS.gold;
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "leave": return Calendar;
      case "attendance": return Clock3;
      case "overtime": return TrendingUp;
      case "salary_commission": return DollarSign;
      case "refund": return DollarSign;
      case "discount": return DollarSign;
      case "vendor_payment": return ShoppingCart;
      case "purchase_order": return FileText;
      case "appointment_override": return Calendar;
      case "complaint_resolution": return MessageSquare;
      case "ai_medical": return Cpu;
      default: return FileText;
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div 
          className="h-8 w-8 border-2 border-t-transparent rounded-full animate-spin"
          style={{
            borderColor: colors.iconGold,
            borderTopColor: "transparent",
          }}
        ></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-10 px-4 sm:px-6 lg:px-10" style={getBackgroundStyle(theme)}>
      <div className="mx-auto max-w-7xl space-y-8">
        {/* Header Section */}
        <section className="rounded-3xl border p-8 shadow-2xl" style={{
            background: theme === "dark" 
            ? colors.headerPanel
            : `linear-gradient(135deg, ${colors.gold}, ${GLAMOUR_COLORS.warmGold}, ${GLAMOUR_COLORS.goldAccent})`,
          borderWidth: "1px",
          borderStyle: "solid",
          borderColor: colors.borderGold,
          color: colors.text,
        }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.35em]" style={{ color: colors.textLabel }}>
                Manager Approval Hub
              </p>
              <h1 className="text-4xl font-black tracking-tight" style={{ color: colors.text }}>
                Centralized Approvals Center
              </h1>
              <p className="mt-4 max-w-2xl text-lg" style={{ color: colors.textMuted }}>
                Manage all approval requests from staff, systems, procurement, and customer service in one unified dashboard.
              </p>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold" style={{ color: GLAMOUR_COLORS.gold }}>
                {getFilteredRequests().length}
              </div>
              <div className="text-xs uppercase tracking-[0.3em]" style={{ color: colors.textLabel }}>
                Pending Approvals
              </div>
            </div>
          </div>
        </section>

        {/* Quick Action Navigation Cards */}
        <section className="grid gap-4 md:grid-cols-3">
          <div
            onClick={() => router.push('/ess-approval-flows/attendance-details')}
            className="rounded-2xl p-6 border cursor-pointer transition-all hover:shadow-lg"
            style={{
              backgroundColor: theme === "dark" ? "rgba(255,255,255,0.02)" : "rgba(255,255,255,0.8)",
              borderColor: colors.border,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = GLAMOUR_COLORS.gold;
              e.currentTarget.style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = colors.border;
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            <div className="flex items-center gap-4">
              <div
                className="p-3 rounded-xl"
                style={{ backgroundColor: GLAMOUR_COLORS.gold }}
              >
                <Clock3 className="h-6 w-6 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold" style={{ color: colors.text }}>
                  Attendance Details
                </h3>
                <p className="text-sm" style={{ color: colors.textMuted }}>
                  View attendance approvals and corrections
                </p>
              </div>
              <ArrowRight className="h-5 w-5" style={{ color: colors.textMuted }} />
            </div>
          </div>

          <div
            onClick={() => router.push('/ess-approval-flows/finance')}
            className="rounded-2xl p-6 border cursor-pointer transition-all hover:shadow-lg"
            style={{
              backgroundColor: theme === "dark" ? "rgba(255,255,255,0.02)" : "rgba(255,255,255,0.8)",
              borderColor: colors.border,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = GLAMOUR_COLORS.gold;
              e.currentTarget.style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = colors.border;
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            <div className="flex items-center gap-4">
              <div
                className="p-3 rounded-xl"
                style={{ backgroundColor: GLAMOUR_COLORS.warmGold }}
              >
                <DollarSign className="h-6 w-6 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold" style={{ color: colors.text }}>
                  Finance Approvals
                </h3>
                <p className="text-sm" style={{ color: colors.textMuted }}>
                  Manage financial requests and payments
                </p>
              </div>
              <ArrowRight className="h-5 w-5" style={{ color: colors.textMuted }} />
            </div>
          </div>

          <div
            onClick={() => router.push('/ess-approval-flows/leave-settings')}
            className="rounded-2xl p-6 border cursor-pointer transition-all hover:shadow-lg"
            style={{
              backgroundColor: theme === "dark" ? "rgba(255,255,255,0.02)" : "rgba(255,255,255,0.8)",
              borderColor: colors.border,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = GLAMOUR_COLORS.gold;
              e.currentTarget.style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = colors.border;
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            <div className="flex items-center gap-4">
              <div
                className="p-3 rounded-xl"
                style={{ backgroundColor: GLAMOUR_COLORS.goldAccent }}
              >
                <Calendar className="h-6 w-6 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold" style={{ color: colors.text }}>
                  Leave Settings
                </h3>
                <p className="text-sm" style={{ color: colors.textMuted }}>
                  Configure leave policies and approvals
                </p>
              </div>
              <ArrowRight className="h-5 w-5" style={{ color: colors.textMuted }} />
            </div>
          </div>
        </section>

        {/* Statistics Cards */}
        <section className="grid gap-4 md:grid-cols-3">
          {insightCards.map((card) => (
            <div
              key={card.label}
              className="rounded-2xl p-6 border"
              style={{
                backgroundColor: theme === "dark" ? "rgba(255,255,255,0.02)" : "rgba(255,255,255,0.8)",
                borderColor: colors.border,
              }}
            >
              <div className="flex items-center gap-4">
                <div
                  className="p-3 rounded-xl"
                  style={{ backgroundColor: card.color }}
                >
                  <card.icon className="h-6 w-6 text-white" />
                </div>
                <div>
                  <p className="text-sm" style={{ color: colors.textMuted }}>{card.label}</p>
                  <p className="text-2xl font-bold" style={{ color: colors.text }}>{card.value}</p>
                  <p className="text-xs" style={{ color: card.color }}>{card.delta}</p>
                </div>
              </div>
            </div>
          ))}
        </section>

        {/* Filters and Search */}
        <section className="rounded-2xl p-6 border" style={{
          backgroundColor: theme === "dark" ? "rgba(255,255,255,0.02)" : "rgba(255,255,255,0.8)",
          borderColor: colors.border,
        }}>
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setActiveFilter("all")}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  activeFilter === "all" ? "shadow-lg" : ""
                }`}
                style={{
                  backgroundColor: activeFilter === "all" ? GLAMOUR_COLORS.gold : "transparent",
                  color: activeFilter === "all" ? "white" : colors.text,
                  border: activeFilter === "all" ? "none" : `1px solid ${colors.border}`,
                }}
              >
                All Requests ({Object.values(allRequests).flat().filter(r => r.status === "pending").length})
              </button>
              {approvalCategories.map((category) => (
                <button
                  key={category.key}
                  onClick={() => setActiveFilter(category.key as keyof typeof allRequests)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    activeFilter === category.key ? "shadow-lg" : ""
                  }`}
                style={{
                    backgroundColor: activeFilter === category.key ? category.color : "transparent",
                    color: activeFilter === category.key ? "white" : colors.text,
                    border: activeFilter === category.key ? "none" : `1px solid ${colors.border}`,
                  }}
                >
                  <category.icon className="h-4 w-4 inline mr-2" />
                  {category.title} ({allRequests[category.key as keyof typeof allRequests]?.filter(r => r.status === "pending").length || 0})
                </button>
              ))}
            </div>

            <div className="flex gap-3">
              <select
                value={selectedPriority}
                onChange={(e) => setSelectedPriority(e.target.value)}
                className="px-4 py-2 rounded-lg border focus:outline-none focus:ring-2"
                style={{
                  backgroundColor: theme === "dark" ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.9)",
                  borderColor: colors.border,
                  color: colors.text,
                }}
              >
                {priorities.map(priority => (
                  <option key={priority.value} value={priority.value}>
                    {priority.label}
                  </option>
                ))}
              </select>

              <div className="relative">
                <Search className="h-4 w-4 absolute left-3 top-1/2 transform -translate-y-1/2" style={{ color: colors.icon }} />
                <input
                  type="text"
                  placeholder="Search requests..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 rounded-lg border focus:outline-none focus:ring-2"
                  style={{
                    backgroundColor: theme === "dark" ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.9)",
                    borderColor: colors.border,
                    color: colors.text,
                  }}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Approval Requests */}
        <section className="space-y-6">
          {getFilteredRequests().length === 0 ? (
            <div className="text-center py-16">
              <Check className="h-16 w-16 mx-auto mb-4" style={{ color: GLAMOUR_COLORS.gold }} />
              <h3 className="text-xl font-semibold mb-2" style={{ color: colors.text }}>
                All Caught Up!
              </h3>
              <p style={{ color: colors.textMuted }}>
                {activeFilter === "all"
                  ? "No pending approval requests at this time."
                  : `No pending requests in ${approvalCategories.find(c => c.key === activeFilter)?.title || "selected category"}.`
                }
              </p>
                      </div>
          ) : (
            getFilteredRequests().map((request) => {
              const category = (Object.keys(allRequests) as (keyof typeof allRequests)[]).find(cat =>
                allRequests[cat].some(r => r.id === request.id)
              ) || "unknown";
              const TypeIcon = getTypeIcon(request.type);

              return (
                <div
                  key={request.id}
                  className="rounded-2xl p-6 border"
                        style={{
                    backgroundColor: theme === "dark" ? "rgba(255,255,255,0.02)" : "rgba(255,255,255,0.8)",
                    borderColor: colors.border,
                        }}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-4">
                        <div
                          className="w-12 h-12 rounded-xl flex items-center justify-center"
                          style={{ backgroundColor: GLAMOUR_COLORS.gold }}
                        >
                          <TypeIcon className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="text-lg font-semibold" style={{ color: colors.text }}>
                              {request.title}
                            </h3>
                            <span
                              className="px-2 py-1 rounded-full text-xs font-medium"
                        style={{
                                backgroundColor: getPriorityColor(request.priority) + "20",
                                color: getPriorityColor(request.priority),
                        }}
                            >
                              {request.priority}
                            </span>
                          </div>
                          <p className="text-sm" style={{ color: colors.textMuted }}>
                            {request.employee} • {request.role} • {request.branch}
                          </p>
                    </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
                        <div>
                          <p className="text-xs uppercase tracking-[0.3em]" style={{ color: colors.textLabel }}>
                            Details
                          </p>
                          <p className="text-sm font-medium" style={{ color: colors.text }}>
                            {request.details}
                          </p>
                        </div>

                        {request.amount && (
                          <div>
                            <p className="text-xs uppercase tracking-[0.3em]" style={{ color: colors.textLabel }}>
                              Amount
                            </p>
                            <p className="text-sm font-medium" style={{ color: colors.text }}>
                              {request.amount}
                            </p>
                        </div>
                        )}

                        <div>
                          <p className="text-xs uppercase tracking-[0.3em]" style={{ color: colors.textLabel }}>
                            Reason
                          </p>
                          <p className="text-sm font-medium" style={{ color: colors.text }}>
                            {request.reason}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t" style={{ borderColor: colors.border }}>
                        <p className="text-xs" style={{ color: colors.textMuted }}>
                          Requested on {request.requestedOn}
                        </p>

                        <div className="flex gap-3">
                          <button
                            onClick={() => category !== "unknown" && handleReject(request.id, category as keyof typeof allRequests)}
                            disabled={processingId === request.id}
                            className="inline-flex items-center px-4 py-2 rounded-lg text-sm font-medium border transition-all disabled:opacity-50"
                      style={{
                              borderColor: "#dc2626",
                              color: "#dc2626",
                              backgroundColor: "transparent",
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.backgroundColor = "#dc2626";
                              e.currentTarget.style.color = "white";
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.backgroundColor = "transparent";
                              e.currentTarget.style.color = "#dc2626";
                            }}
                          >
                            {processingId === request.id ? (
                              <div className="w-4 h-4 border border-current border-t-transparent rounded-full animate-spin mr-2" />
                            ) : (
                              <X className="h-4 w-4 mr-2" />
                            )}
                            Reject
                          </button>

                          <button
                            onClick={() => category !== "unknown" && handleApprove(request.id, category as keyof typeof allRequests)}
                            disabled={processingId === request.id}
                            className="inline-flex items-center px-4 py-2 rounded-lg text-sm font-medium text-white transition-all disabled:opacity-50"
                        style={{
                              backgroundColor: GLAMOUR_COLORS.gold,
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.backgroundColor = GLAMOUR_COLORS.warmGold;
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.backgroundColor = GLAMOUR_COLORS.gold;
                            }}
                          >
                            {processingId === request.id ? (
                              <div className="w-4 h-4 border border-white border-t-transparent rounded-full animate-spin mr-2" />
                            ) : (
                              <Check className="h-4 w-4 mr-2" />
                            )}
                            Approve
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
          </section>
        </div>
      </div>
  );
};

export default ManagerApprovalsPage;
