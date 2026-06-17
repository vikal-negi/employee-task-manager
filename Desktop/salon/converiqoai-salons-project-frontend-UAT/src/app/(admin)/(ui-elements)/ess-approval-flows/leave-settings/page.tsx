"use client";

import React, { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useTheme } from "@/context/ThemeContext";
import { getBackgroundStyle, getGlamourColors, getGlassCard, GLAMOUR_COLORS } from "@/utils/glamourTheme";
import { AlertTriangle, Check, X, User, Calendar, MessageSquare, Users, Clock, AlertCircle, FileCheck, TrendingUp, Zap, ChevronDown, ChevronRight, Activity, Target } from "lucide-react";

const todaysDecisions = {
  pendingApprovals: 4,
  pendingCorrections: 12,
  highImpactRequests: 2,
  staffingConflicts: 3,
};

const attendanceSparkline = [
  { day: "Mon", value: 45 },
  { day: "Tue", value: 47 },
  { day: "Wed", value: 43 },
  { day: "Thu", value: 46 },
  { day: "Fri", value: 41 },
  { day: "Sat", value: 38 },
  { day: "Sun", value: 44 },
];

const attendanceAnalytics = [
  {
    label: "Today Present",
    value: "42/48",
    percentage: 87.5,
    color: "#10b981", // green
    icon: Users,
  },
  {
    label: "Today Absent",
    value: "6",
    percentage: 12.5,
    color: "#ef4444", // red
    icon: AlertTriangle,
  },
  {
    label: "Late Arrivals",
    value: "3",
    percentage: 6.3,
    color: "#f59e0b", // yellow
    icon: Clock,
  },
  {
    label: "Overtime Requests",
    value: "8",
    percentage: 16.7,
    color: "#8b5cf6", // purple
    icon: TrendingUp,
  },
  {
    label: "Pending Corrections",
    value: "12",
    percentage: 25,
    color: "#f97316", // orange
    icon: FileCheck,
  },
];

const attendanceCalendar = [
  { day: "Mon", date: "13", status: "present", employees: 45 },
  { day: "Tue", date: "14", status: "present", employees: 47 },
  { day: "Wed", date: "15", status: "late", employees: 43 },
  { day: "Thu", date: "16", status: "present", employees: 46 },
  { day: "Fri", date: "17", status: "absent", employees: 41 },
  { day: "Sat", date: "18", status: "leave", employees: 38 },
  { day: "Sun", date: "19", status: "present", employees: 44 },
];

const aiSuggestions = [
  {
    title: "Workload Imbalance Alert",
    message: "2 Stylists on leave tomorrow — consider shift rotation to maintain service quality.",
    priority: "high",
    icon: AlertTriangle,
  },
  {
    title: "Peak Demand Forecast",
    message: "High-demand week ahead — advise limiting non-essential approvals.",
    priority: "medium",
    icon: TrendingUp,
  },
  {
    title: "Staff Wellness Check",
    message: "3 employees approaching burnout threshold — schedule wellness breaks.",
    priority: "medium",
    icon: Zap,
  },
];

const attendanceExceptions = [
  {
    type: "Missed Punch",
    count: 5,
    color: "#ef4444",
    icon: AlertCircle,
  },
  {
    type: "Early Leave",
    count: 3,
    color: "#f59e0b",
    icon: Clock,
  },
  {
    type: "Duplicate Punch",
    count: 2,
    color: "#8b5cf6",
    icon: FileCheck,
  },
  {
    type: "Overtime Overflow",
    count: 4,
    color: "#f97316",
    icon: TrendingUp,
  },
];

const autoApprovalRules = [
  {
    rule: "Sick leave < 1 day",
    detail: "Auto Approved",
    enabled: true,
  },
  {
    rule: "Festival blackout",
    detail: "Auto Rejected",
    enabled: true,
  },
  {
    rule: "Long leave > 7 days",
    detail: "Manager review required",
    enabled: true,
  },
  {
    rule: "Emergency leave",
    detail: "Auto Approved (with docs)",
    enabled: false,
  },
];

const leaveFilters = [
  { value: "all", label: "All Requests" },
  { value: "high-impact", label: "High Impact" },
  { value: "consecutive", label: "Consecutive Days" },
  { value: "peak-time", label: "Peak Time Leave" },
  { value: "medical", label: "Medical Leave" },
  { value: "replacement-needed", label: "Replacement Needed" },
];


const _pendingLeaveRequests = [
  {
    id: 1,
    employee: "Sarah Johnson",
    role: "Senior Stylist",
    branch: "Downtown Salon",
    leaveType: "Annual Leave",
    startDate: "15/01/2025",
    endDate: "17/01/2025",
    days: 3,
    reason: "Family vacation",
    requestedOn: "08/01/2025",
    status: "pending",
    priority: "Medium",
    branchImpact: "High",
    filters: ["consecutive", "peak-time"],
    customerLoad: "High",
    timelineImpact: [1, 1, 1, 0, 0, 0, 0], // 7-day impact
    aiRecommendation: "AI suggests Approve — low impact, suitable replacement available.",
    group: "urgent-today",
    replacementSuggestions: [
      { name: "Alex Rivera", role: "Senior Stylist", availability: "Available", rating: 4.8 },
      { name: "Jordan Smith", role: "Stylist", availability: "Partially Available", rating: 4.5 },
    ],
  },
  {
    id: 2,
    employee: "Mike Chen",
    role: "Spa Therapist",
    branch: "Uptown Spa",
    leaveType: "Sick Leave",
    startDate: "12/01/2025",
    endDate: "12/01/2025",
    days: 1,
    reason: "Medical appointment",
    requestedOn: "10/01/2025",
    status: "pending",
    priority: "High",
    branchImpact: "Medium",
    filters: ["medical"],
    customerLoad: "Medium",
    timelineImpact: [0, 1, 0, 0, 0, 0, 0],
    aiRecommendation: "AI suggests Approve — medical leave, minimal disruption.",
    group: "urgent-today",
    replacementSuggestions: [
      { name: "Lisa Wong", role: "Spa Therapist", availability: "Available", rating: 4.7 },
    ],
  },
  {
    id: 3,
    employee: "Emma Rodriguez",
    role: "Nail Artist",
    branch: "Midtown Branch",
    leaveType: "Personal Leave",
    startDate: "20/01/2025",
    endDate: "22/01/2025",
    days: 3,
    reason: "Personal matters",
    requestedOn: "09/01/2025",
    status: "pending",
    priority: "Low",
    branchImpact: "Low",
    filters: ["consecutive"],
    customerLoad: "Low",
    timelineImpact: [0, 0, 0, 0, 0, 1, 1],
    aiRecommendation: "AI suggests Approve — low impact, sufficient coverage.",
    group: "future",
    replacementSuggestions: [
      { name: "Maria Garcia", role: "Nail Artist", availability: "Available", rating: 4.6 },
      { name: "Sophie Lee", role: "Junior Nail Artist", availability: "Available", rating: 4.2 },
    ],
  },
  {
    id: 4,
    employee: "David Kim",
    role: "Barber",
    branch: "Downtown Salon",
    leaveType: "Annual Leave",
    startDate: "25/01/2025",
    endDate: "30/01/2025",
    days: 6,
    reason: "Extended vacation",
    requestedOn: "05/01/2025",
    status: "pending",
    priority: "High",
    branchImpact: "High",
    filters: ["high-impact", "consecutive", "replacement-needed"],
    customerLoad: "High",
    timelineImpact: [0, 0, 0, 0, 0, 1, 1], // Tomorrow and weekend
    aiRecommendation: "AI suggests Review — high impact, needs careful planning.",
    group: "affecting-tomorrow",
    replacementSuggestions: [
      { name: "Tom Wilson", role: "Senior Barber", availability: "Partially Available", rating: 4.9 },
      { name: "Chris Brown", role: "Barber", availability: "Available", rating: 4.4 },
    ],
  },
];

const LeaveRequestCard = ({ request }: { request: typeof _pendingLeaveRequests[0] }) => {
  const { theme } = useTheme();
  const colors = getGlamourColors(theme);
  const [processingId, setProcessingId] = useState<number | null>(null);

  const handleApproveLeave = async (requestId: number) => {
    setProcessingId(requestId);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    // This would normally update the parent state
    setProcessingId(null);
  };

  const handleRejectLeave = async (requestId: number) => {
    setProcessingId(requestId);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    // This would normally update the parent state
    setProcessingId(null);
  };

  return (
    <div
      className="rounded-xl p-4 border"
      style={{
        backgroundColor: theme === "dark" ? "rgba(255,255,255,0.02)" : "rgba(255,255,255,0.8)",
        borderColor: colors.border,
      }}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-3">
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center"
              style={{ backgroundColor: GLAMOUR_COLORS.gold }}
            >
              <User className="h-5 w-5 text-white" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h4 className="font-semibold" style={{ color: colors.text }}>
                  {request.employee}
                </h4>
                <span
                  className="px-2 py-1 rounded-full text-xs font-medium"
                  style={{
                    backgroundColor:
                      request.priority === 'High' ? '#ef444420' :
                      request.priority === 'Medium' ? '#f59e0b20' : '#10b98120',
                    color:
                      request.priority === 'High' ? '#ef4444' :
                      request.priority === 'Medium' ? '#f59e0b' : '#10b981',
                  }}
                >
                  {request.priority} Priority
                </span>
                <span
                  className="px-2 py-1 rounded-full text-xs font-medium"
                  style={{
                    backgroundColor:
                      request.branchImpact === 'High' ? '#ef444420' :
                      request.branchImpact === 'Medium' ? '#f59e0b20' : '#10b98120',
                    color:
                      request.branchImpact === 'High' ? '#ef4444' :
                      request.branchImpact === 'Medium' ? '#f59e0b' : '#10b981',
                  }}
                >
                  Branch Impact: {request.branchImpact}
                </span>
              </div>
              <p className="text-sm" style={{ color: colors.textMuted }}>
                {request.role} • {request.branch}
              </p>
            </div>
          </div>

          {/* Additional indicators */}
          <div className="flex items-center gap-4 mb-4">
            <div className="flex items-center gap-2">
              <Activity className="h-4 w-4" style={{ color: colors.icon }} />
              <span className="text-xs" style={{ color: colors.textMuted }}>
                Customer Load:
              </span>
              <span
                className="px-2 py-1 rounded text-xs font-medium"
                style={{
                  backgroundColor:
                    request.customerLoad === 'High' ? '#ef444420' :
                    request.customerLoad === 'Medium' ? '#f59e0b20' : '#10b98120',
                  color:
                    request.customerLoad === 'High' ? '#ef4444' :
                    request.customerLoad === 'Medium' ? '#f59e0b' : '#10b981',
                }}
              >
                {request.customerLoad}
              </span>
            </div>
          </div>

          {/* Leave Impact Timeline */}
          <div className="mb-4">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="h-4 w-4" style={{ color: colors.icon }} />
              <span className="text-xs uppercase tracking-[0.3em] font-medium" style={{ color: colors.textLabel }}>
                Leave Impact Timeline
              </span>
            </div>
            <div className="flex gap-1">
              {request.timelineImpact?.map((impact, idx) => (
                <div
                  key={idx}
                  className="flex-1 h-2 rounded"
                  style={{
                    backgroundColor: impact ? GLAMOUR_COLORS.gold : 'rgba(0,0,0,0.1)',
                  }}
                />
              ))}
            </div>
            <div className="flex justify-between text-xs mt-1" style={{ color: colors.textMuted }}>
              <span>Mon</span>
              <span>Sun</span>
            </div>
          </div>

          {/* AI Recommendation */}
          <div className="mb-4 p-3 rounded-lg" style={{
            backgroundColor: theme === "dark" ? "rgba(255,255,255,0.01)" : "rgba(0,0,0,0.01)",
            border: `1px solid ${colors.border}`,
          }}>
            <div className="flex items-center gap-2 mb-1">
              <Zap className="h-4 w-4" style={{ color: GLAMOUR_COLORS.gold }} />
              <span className="text-xs uppercase tracking-[0.3em] font-medium" style={{ color: colors.textLabel }}>
                AI Recommendation
              </span>
            </div>
            <p className="text-sm" style={{ color: colors.text }}>
              {request.aiRecommendation}
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4" style={{ color: colors.icon }} />
              <div>
                <p className="text-xs uppercase tracking-[0.3em]" style={{ color: colors.textLabel }}>
                  Leave Type
                </p>
                <p className="text-sm font-medium" style={{ color: colors.text }}>
                  {request.leaveType}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4" style={{ color: colors.icon }} />
              <div>
                <p className="text-xs uppercase tracking-[0.3em]" style={{ color: colors.textLabel }}>
                  Duration
                </p>
                <p className="text-sm font-medium" style={{ color: colors.text }}>
                  {request.days} day{request.days > 1 ? 's' : ''}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4" style={{ color: colors.icon }} />
              <div>
                <p className="text-xs uppercase tracking-[0.3em]" style={{ color: colors.textLabel }}>
                  Start Date
                </p>
                <p className="text-sm font-medium" style={{ color: colors.text }}>
                  {request.startDate}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <MessageSquare className="h-4 w-4" style={{ color: colors.icon }} />
              <div>
                <p className="text-xs uppercase tracking-[0.3em]" style={{ color: colors.textLabel }}>
                  Reason
                </p>
                <p className="text-sm font-medium" style={{ color: colors.text }}>
                  {request.reason}
                </p>
              </div>
            </div>
          </div>

          {/* Replacement Planner */}
          {request.replacementSuggestions && request.replacementSuggestions.length > 0 && (
            <div className="mt-4 p-3 rounded-lg border" style={{
              backgroundColor: theme === "dark" ? "rgba(255,255,255,0.01)" : "rgba(0,0,0,0.01)",
              borderColor: colors.border,
            }}>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4" style={{ color: colors.icon }} />
                  <span className="text-xs uppercase tracking-[0.3em] font-medium" style={{ color: colors.textLabel }}>
                    Replacement Suggestions
                  </span>
                </div>
                <button
                  className="inline-flex items-center px-3 py-1 rounded-lg text-xs font-medium transition-all"
                  style={{
                    backgroundColor: GLAMOUR_COLORS.gold,
                    color: 'white',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = GLAMOUR_COLORS.warmGold;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = GLAMOUR_COLORS.gold;
                  }}
                >
                  <Users className="h-3 w-3 mr-1" />
                  Replace
                </button>
              </div>
              <div className="space-y-2">
                {request.replacementSuggestions.map((replacement, idx) => (
                  <div key={idx} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <span style={{ color: colors.text }}>{replacement.name}</span>
                      <span className="text-xs" style={{ color: colors.textMuted }}>
                        ({replacement.role})
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span
                        className="px-2 py-1 rounded text-xs"
                        style={{
                          backgroundColor: replacement.availability === 'Available' ? '#10b98120' : '#f59e0b20',
                          color: replacement.availability === 'Available' ? '#10b981' : '#f59e0b',
                        }}
                      >
                        {replacement.availability}
                      </span>
                      <span className="text-xs" style={{ color: colors.textMuted }}>
                        ⭐ {replacement.rating}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex items-center justify-between pt-4 border-t md:flex-row flex-col gap-4" style={{ borderColor: colors.border }}>
            <p className="text-xs" style={{ color: colors.textMuted }}>
              Requested on {request.requestedOn}
            </p>

            <div className="flex gap-3 md:relative md:bottom-auto sticky bottom-4 left-0 right-0 bg-white dark:bg-gray-900 p-4 rounded-lg shadow-lg border md:shadow-none md:border-0 md:p-0 md:bg-transparent" style={{
              backgroundColor: theme === "dark" ? "rgba(0,0,0,0.9)" : "rgba(255,255,255,0.95)",
              borderColor: colors.border,
            }}>
              <button
                onClick={() => handleRejectLeave(request.id)}
                disabled={processingId === request.id}
                className="inline-flex items-center px-4 py-2 rounded-lg text-sm font-medium border transition-all disabled:opacity-50"
                style={{
                  borderColor: '#dc2626',
                  color: '#dc2626',
                  backgroundColor: 'transparent',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#dc2626';
                  e.currentTarget.style.color = 'white';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                  e.currentTarget.style.color = '#dc2626';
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
                onClick={() => handleApproveLeave(request.id)}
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
};

const LeaveSettingsRoute = () => {
  const { isLoading } = useAuth();
  const { theme } = useTheme();
  const colors = getGlamourColors(theme);
  const [selectedPriority, setSelectedPriority] = useState("all");
  const [selectedLeaveFilter, setSelectedLeaveFilter] = useState("all");
  const [expandedWidgets, setExpandedWidgets] = useState<Record<string, boolean>>({
    'smart-suggestions': false,
    'attendance-exceptions': false,
    'auto-approval-rules': false,
  });

  // Priority options
  const priorities = [
    { value: "all", label: "All Priorities" },
    { value: "High", label: "High Priority" },
    { value: "Medium", label: "Medium Priority" },
    { value: "Low", label: "Low Priority" },
  ];

  const toggleWidget = (widgetId: string) => {
    setExpandedWidgets(prev => ({
      ...prev,
      [widgetId]: !prev[widgetId]
    }));
  };

  const groupRequests = (requests: typeof _pendingLeaveRequests) => {
    return {
      'urgent-today': requests.filter(req => req.group === 'urgent-today'),
      'affecting-tomorrow': requests.filter(req => req.group === 'affecting-tomorrow'),
      'future': requests.filter(req => req.group === 'future'),
    };
  };

  // Filtered requests based on priority and leave filters
  const filteredRequests = _pendingLeaveRequests.filter(request => {
    const priorityMatch = selectedPriority === "all" || request.priority === selectedPriority;
    const leaveFilterMatch = selectedLeaveFilter === "all" || request.filters?.includes(selectedLeaveFilter);
    return priorityMatch && leaveFilterMatch;
  });

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center" style={{ backgroundColor: colors.background }}>
        <div
          className="h-8 w-8 animate-spin rounded-full border-2 border-t-transparent"
          style={{ borderColor: `${GLAMOUR_COLORS.gold} transparent ${GLAMOUR_COLORS.gold} ${GLAMOUR_COLORS.gold}` }}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen py-6 px-4 sm:px-6 lg:px-8" style={getBackgroundStyle(theme)}>
      <div className="mx-auto max-w-7xl space-y-6">
        <section
          className="overflow-hidden rounded-3xl border p-8 shadow-2xl"
          style={{
            background: theme === "dark"
              ? colors.headerPanel
              : `linear-gradient(135deg, ${colors.gold}, ${GLAMOUR_COLORS.warmGold}, ${GLAMOUR_COLORS.goldAccent})`,
            borderWidth: "1px",
            borderStyle: "solid",
            borderColor: colors.borderGold,
            color: colors.text,
          }}
        >
          <p className="text-xs uppercase tracking-[0.35em]" style={{ color: colors.textLabel }}>Salon rota engine</p>
          <h1 className="mt-3 text-4xl font-black tracking-tight" style={{ color: colors.text }}>Leave & Attendance Controls</h1>
          <p className="mt-3 max-w-3xl" style={{ color: colors.textMuted }}>
            Balance stylist wellbeing with guest demand. Configure policies, blackout windows, and automation playbooks across franchise and flagship salons.
          </p>
        </section>

        {/* Today's Decisions Required */}
        <section className="rounded-3xl p-6 shadow-lg border-2" style={{
          background: `linear-gradient(135deg, ${GLAMOUR_COLORS.gold}15, ${GLAMOUR_COLORS.warmGold}10)`,
          borderColor: GLAMOUR_COLORS.gold,
          ...getGlassCard(theme)
        }}>
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-xs uppercase tracking-[0.3em]" style={{ color: colors.textLabel }}>
                Decision Center
              </p>
              <h2 className="text-2xl font-semibold" style={{ color: colors.text }}>
                Today&apos;s Decisions Required
              </h2>
              <p className="text-sm mt-1" style={{ color: colors.textMuted }}>
                Critical actions needed for optimal salon operations
              </p>
            </div>
            <Target className="h-8 w-8" style={{ color: GLAMOUR_COLORS.gold }} />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-4 rounded-2xl border" style={{
              backgroundColor: theme === "dark" ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.9)",
              borderColor: colors.border
            }}>
              <div className="text-3xl font-bold mb-2" style={{ color: GLAMOUR_COLORS.gold }}>
                {todaysDecisions.pendingApprovals}
              </div>
              <div className="text-sm font-medium" style={{ color: colors.text }}>
                Pending Approvals
              </div>
              <div className="text-xs mt-1" style={{ color: colors.textMuted }}>
                Need review today
              </div>
            </div>

            <div className="text-center p-4 rounded-2xl border" style={{
              backgroundColor: theme === "dark" ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.9)",
              borderColor: colors.border
            }}>
              <div className="text-3xl font-bold mb-2" style={{ color: '#ef4444' }}>
                {todaysDecisions.pendingCorrections}
              </div>
              <div className="text-sm font-medium" style={{ color: colors.text }}>
                Attendance Corrections
              </div>
              <div className="text-xs mt-1" style={{ color: colors.textMuted }}>
                Require attention
              </div>
            </div>

            <div className="text-center p-4 rounded-2xl border" style={{
              backgroundColor: theme === "dark" ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.9)",
              borderColor: colors.border
            }}>
              <div className="text-3xl font-bold mb-2" style={{ color: '#f59e0b' }}>
                {todaysDecisions.highImpactRequests}
              </div>
              <div className="text-sm font-medium" style={{ color: colors.text }}>
                High-Impact Requests
              </div>
              <div className="text-xs mt-1" style={{ color: colors.textMuted }}>
                Critical staffing
              </div>
            </div>

            <div className="text-center p-4 rounded-2xl border" style={{
              backgroundColor: theme === "dark" ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.9)",
              borderColor: colors.border
            }}>
              <div className="text-3xl font-bold mb-2" style={{ color: '#8b5cf6' }}>
                {todaysDecisions.staffingConflicts}
              </div>
              <div className="text-sm font-medium" style={{ color: colors.text }}>
                Staffing Conflicts
              </div>
              <div className="text-xs mt-1" style={{ color: colors.textMuted }}>
                Tomorrow&apos;s schedule
              </div>
            </div>
          </div>
        </section>

        {/* Pending Leave Requests - Moved to top */}
        <section className="rounded-3xl p-6 shadow-lg" style={getGlassCard(theme)}>
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-xs uppercase tracking-[0.3em]" style={{ color: colors.textLabel }}>
                Manual Approvals
              </p>
              <h2 className="text-2xl font-semibold" style={{ color: colors.text }}>
                Pending Leave Requests
              </h2>
              <p className="text-sm mt-2" style={{ color: colors.textMuted }}>
                Review and manually approve or reject leave applications
              </p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold" style={{ color: GLAMOUR_COLORS.gold }}>
                {_pendingLeaveRequests.filter(req => req.status === 'pending').length}
              </div>
              <div className="text-xs uppercase tracking-[0.3em]" style={{ color: colors.textLabel }}>
                Pending
              </div>
            </div>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap items-center gap-4 mb-6">
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium" style={{ color: colors.text }}>
                Filter by Priority:
              </span>
              <select
                value={selectedPriority}
                onChange={(e) => setSelectedPriority(e.target.value)}
                className="px-4 py-2 rounded-xl border transition-all"
                style={{
                  backgroundColor: colors.headerPanel,
                  borderColor: colors.border,
                  color: colors.text
                }}
              >
                {priorities.map(priority => (
                  <option key={priority.value} value={priority.value}>
                    {priority.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-sm font-medium" style={{ color: colors.text }}>
                Quick Filters:
              </span>
              <select
                value={selectedLeaveFilter}
                onChange={(e) => setSelectedLeaveFilter(e.target.value)}
                className="px-4 py-2 rounded-xl border transition-all"
                style={{
                  backgroundColor: colors.headerPanel,
                  borderColor: colors.border,
                  color: colors.text
                }}
              >
                {leaveFilters.map(filter => (
                  <option key={filter.value} value={filter.value}>
                    {filter.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-4">
            {(() => {
              const groupedRequests = groupRequests(filteredRequests.filter(req => req.status === 'pending'));

              return (
                <>
                  {/* Today's Urgent Requests */}
                  {groupedRequests['urgent-today'].length > 0 && (
                    <div>
                      <div className="flex items-center gap-2 mb-4">
                        <AlertTriangle className="h-5 w-5 text-red-500" />
                        <h3 className="text-lg font-semibold" style={{ color: colors.text }}>
                          Today&apos;s Urgent Requests ({groupedRequests['urgent-today'].length})
                        </h3>
                      </div>
                      <div className="space-y-3">
                        {groupedRequests['urgent-today'].map((request) => (
                          <LeaveRequestCard key={request.id} request={request} />
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Requests Affecting Tomorrow */}
                  {groupedRequests['affecting-tomorrow'].length > 0 && (
                    <div>
                      <div className="flex items-center gap-2 mb-4">
                        <Clock className="h-5 w-5 text-yellow-500" />
                        <h3 className="text-lg font-semibold" style={{ color: colors.text }}>
                          Requests Affecting Tomorrow ({groupedRequests['affecting-tomorrow'].length})
                        </h3>
                      </div>
                      <div className="space-y-3">
                        {groupedRequests['affecting-tomorrow'].map((request) => (
                          <LeaveRequestCard key={request.id} request={request} />
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Future Leave Requests */}
                  {groupedRequests['future'].length > 0 && (
                    <div>
                      <div className="flex items-center gap-2 mb-4">
                        <Calendar className="h-5 w-5 text-blue-500" />
                        <h3 className="text-lg font-semibold" style={{ color: colors.text }}>
                          Future Leave Requests ({groupedRequests['future'].length})
                        </h3>
                      </div>
                      <div className="space-y-3">
                        {groupedRequests['future'].map((request) => (
                          <LeaveRequestCard key={request.id} request={request} />
                        ))}
                      </div>
                    </div>
                  )}

                  {filteredRequests.filter(req => req.status === 'pending').length === 0 && (
                    <div className="text-center py-12">
                      <Check className="h-12 w-12 mx-auto mb-4" style={{ color: GLAMOUR_COLORS.gold }} />
                      <h3 className="text-lg font-semibold mb-2" style={{ color: colors.text }}>
                        All Caught Up!
                      </h3>
                      <p style={{ color: colors.textMuted }}>
                        No pending leave requests to review at this time.
                      </p>
                    </div>
                  )}
                </>
              );
            })()}
          </div>
        </section>

        {/* Attendance Analytics Bar */}
        <section className="rounded-3xl p-6 shadow-lg" style={getGlassCard(theme)}>
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-xs uppercase tracking-[0.3em]" style={{ color: colors.textLabel }}>
                Real-time metrics
              </p>
              <h2 className="text-2xl font-semibold" style={{ color: colors.text }}>
                Attendance Analytics Dashboard
              </h2>
            </div>
            <div className="text-right">
              <div className="text-sm" style={{ color: colors.textMuted }}>
                Last updated: 2 mins ago
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between mb-4">
            <div></div>
            <div className="flex items-center gap-1">
              <span className="text-xs" style={{ color: colors.textMuted }}>7-Day Trend:</span>
              <div className="flex items-end gap-1">
                {attendanceSparkline.map((day, idx) => {
                  const maxValue = Math.max(...attendanceSparkline.map(d => d.value));
                  const height = (day.value / maxValue) * 20; // Max height of 20px
                  return (
                    <div key={idx} className="flex flex-col items-center">
                      <div
                        className="w-2 rounded-t transition-all duration-300"
                        style={{
                          height: `${height}px`,
                          backgroundColor: GLAMOUR_COLORS.gold,
                        }}
                      />
                      <span className="text-xs mt-1" style={{ color: colors.textMuted }}>
                        {day.day}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {attendanceAnalytics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-2xl p-4 border"
                style={{
                  backgroundColor: theme === "dark" ? "rgba(255,255,255,0.02)" : "rgba(255,255,255,0.8)",
                  borderColor: colors.border,
                }}
              >
                <div className="flex items-center justify-between mb-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: `${metric.color}20` }}
                  >
                    <metric.icon className="h-5 w-5" style={{ color: metric.color }} />
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold" style={{ color: colors.text }}>
                      {metric.value}
                    </div>
                    <div className="text-xs" style={{ color: colors.textMuted }}>
                      {metric.percentage}%
                    </div>
                  </div>
                </div>
                <div className="text-sm font-medium" style={{ color: colors.text }}>
                  {metric.label}
                </div>
                <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="h-2 rounded-full transition-all duration-300"
                    style={{
                      width: `${metric.percentage}%`,
                      backgroundColor: metric.color,
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Staff Attendance Calendar */}
        <section className="rounded-3xl p-6 shadow-lg" style={getGlassCard(theme)}>
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-xs uppercase tracking-[0.3em]" style={{ color: colors.textLabel }}>
                Weekly overview
              </p>
              <h2 className="text-2xl font-semibold" style={{ color: colors.text }}>
                Staff Attendance Heatmap
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-2">
            {attendanceCalendar.map((day) => {
              const getStatusColor = (status: string) => {
                switch (status) {
                  case 'present': return '#10b981'; // green
                  case 'late': return '#f59e0b'; // yellow
                  case 'absent': return '#ef4444'; // red
                  case 'leave': return '#3b82f6'; // blue
                  default: return '#6b7280'; // gray
                }
              };

              return (
                <div
                  key={day.date}
                  className="rounded-lg p-3 text-center border transition-all hover:scale-105"
                  style={{
                    backgroundColor: `${getStatusColor(day.status)}20`,
                    borderColor: getStatusColor(day.status),
                  }}
                >
                  <div className="text-xs font-medium" style={{ color: colors.textLabel }}>
                    {day.day}
                  </div>
                  <div className="text-lg font-bold" style={{ color: colors.text }}>
                    {day.date}
                  </div>
                  <div className="text-xs mt-1" style={{ color: colors.textMuted }}>
                    {day.employees}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-center gap-6 mt-6">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded" style={{ backgroundColor: '#10b981' }}></div>
              <span className="text-xs" style={{ color: colors.textMuted }}>Present</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded" style={{ backgroundColor: '#f59e0b' }}></div>
              <span className="text-xs" style={{ color: colors.textMuted }}>Late</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded" style={{ backgroundColor: '#ef4444' }}></div>
              <span className="text-xs" style={{ color: colors.textMuted }}>Absent</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded" style={{ backgroundColor: '#3b82f6' }}></div>
              <span className="text-xs" style={{ color: colors.textMuted }}>Leave</span>
            </div>
          </div>
        </section>

        {/* AI Smart Suggestions Panel */}
        <section className="rounded-3xl shadow-lg" style={getGlassCard(theme)}>
          <div
            className="flex items-center justify-between p-6 cursor-pointer"
            onClick={() => toggleWidget('smart-suggestions')}
          >
            <div>
              <p className="text-xs uppercase tracking-[0.3em]" style={{ color: colors.textLabel }}>
                AI insights
              </p>
              <h2 className="text-2xl font-semibold" style={{ color: colors.text }}>
                Smart Suggestions Engine
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm" style={{ color: colors.textMuted }}>
                {expandedWidgets['smart-suggestions'] ? 'Hide' : 'Show'}
              </span>
              {expandedWidgets['smart-suggestions'] ?
                <ChevronDown className="h-5 w-5" style={{ color: colors.icon }} /> :
                <ChevronRight className="h-5 w-5" style={{ color: colors.icon }} />
              }
            </div>
          </div>

          {expandedWidgets['smart-suggestions'] && (
            <div className="px-6 pb-6">
              <div className="grid gap-4 md:grid-cols-3">
                {aiSuggestions.map((suggestion, index) => (
                  <div
                    key={index}
                    className="rounded-2xl p-4 border"
                    style={{
                      backgroundColor: theme === "dark" ? "rgba(255,255,255,0.02)" : "rgba(255,255,255,0.8)",
                      borderColor: suggestion.priority === 'high' ? '#ef4444' : '#f59e0b',
                      borderWidth: suggestion.priority === 'high' ? '2px' : '1px',
                    }}
                  >
                    <div className="flex items-start gap-3">
                      <suggestion.icon className="h-5 w-5 mt-1" style={{
                        color: suggestion.priority === 'high' ? '#ef4444' : GLAMOUR_COLORS.gold
                      }} />
                      <div className="flex-1">
                        <h4 className="font-semibold mb-2" style={{ color: colors.text }}>
                          {suggestion.title}
                        </h4>
                        <p className="text-sm" style={{ color: colors.textMuted }}>
                          {suggestion.message}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* Attendance Exceptions Widget */}
        <section className="rounded-3xl shadow-lg" style={getGlassCard(theme)}>
          <div
            className="flex items-center justify-between p-6 cursor-pointer"
            onClick={() => toggleWidget('attendance-exceptions')}
          >
            <div>
              <p className="text-xs uppercase tracking-[0.3em]" style={{ color: colors.textLabel }}>
                Exception alerts
              </p>
              <h2 className="text-2xl font-semibold" style={{ color: colors.text }}>
                Attendance Exceptions Dashboard
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm" style={{ color: colors.textMuted }}>
                {expandedWidgets['attendance-exceptions'] ? 'Hide' : 'Show'}
              </span>
              {expandedWidgets['attendance-exceptions'] ?
                <ChevronDown className="h-5 w-5" style={{ color: colors.icon }} /> :
                <ChevronRight className="h-5 w-5" style={{ color: colors.icon }} />
              }
            </div>
          </div>

          {expandedWidgets['attendance-exceptions'] && (
            <div className="px-6 pb-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {attendanceExceptions.map((exception) => (
                  <div
                    key={exception.type}
                    className="rounded-2xl p-4 border cursor-pointer transition-all hover:scale-105"
                    style={{
                      backgroundColor: theme === "dark" ? "rgba(255,255,255,0.02)" : "rgba(255,255,255,0.8)",
                      borderColor: colors.border,
                    }}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <exception.icon className="h-5 w-5" style={{ color: exception.color }} />
                      <div className="text-2xl font-bold" style={{ color: exception.color }}>
                        {exception.count}
                      </div>
                    </div>
                    <div className="text-sm font-medium" style={{ color: colors.text }}>
                      {exception.type}
                    </div>
                    <div className="text-xs mt-1" style={{ color: colors.textMuted }}>
                      Requires attention
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>




        {/* Auto-Approval Rules */}
        <section className="rounded-3xl shadow-lg" style={getGlassCard(theme)}>
          <div
            className="flex items-center justify-between p-6 cursor-pointer"
            onClick={() => toggleWidget('auto-approval-rules')}
          >
            <div>
              <p className="text-xs uppercase tracking-[0.3em]" style={{ color: colors.textLabel }}>
                Intelligent automation
              </p>
              <h2 className="text-2xl font-semibold" style={{ color: colors.text }}>
                Auto-Approval Rules Engine
              </h2>
              <p className="text-sm mt-2" style={{ color: colors.textMuted }}>
                Configure smart rules to automatically approve or reject leave requests
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm" style={{ color: colors.textMuted }}>
                {expandedWidgets['auto-approval-rules'] ? 'Hide' : 'Show'}
              </span>
              {expandedWidgets['auto-approval-rules'] ?
                <ChevronDown className="h-5 w-5" style={{ color: colors.icon }} /> :
                <ChevronRight className="h-5 w-5" style={{ color: colors.icon }} />
              }
            </div>
          </div>

          {expandedWidgets['auto-approval-rules'] && (
            <div className="px-6 pb-6">
              <div className="space-y-4">
                {autoApprovalRules.map((rule) => (
                  <div
                    key={rule.rule}
                    className="flex items-center justify-between p-4 rounded-2xl border"
                    style={{
                      backgroundColor: theme === "dark" ? "rgba(255,255,255,0.02)" : "rgba(255,255,255,0.8)",
                      borderColor: colors.border,
                    }}
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-4 h-4 rounded-full ${
                            rule.enabled ? 'bg-green-500' : 'bg-gray-300'
                          }`}
                        ></div>
                        <div>
                          <h4 className="font-medium" style={{ color: colors.text }}>
                            {rule.rule}
                          </h4>
                          <p className="text-sm" style={{ color: colors.textMuted }}>
                            {rule.detail}
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm" style={{ color: colors.textMuted }}>
                        {rule.enabled ? 'Active' : 'Inactive'}
                      </span>
                      <button
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                          rule.enabled ? 'bg-green-500' : 'bg-gray-300'
                        }`}
                        onClick={() => {
                          // Mock toggle functionality
                          console.log(`Toggling ${rule.rule}`);
                        }}
                      >
                        <span
                          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                            rule.enabled ? 'translate-x-6' : 'translate-x-1'
                          }`}
                        />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 p-4 rounded-lg border border-dashed" style={{ borderColor: colors.border }}>
                <div className="text-center">
                  <button
                    className="inline-flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-all"
                    style={{
                      backgroundColor: GLAMOUR_COLORS.gold,
                      color: 'white',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = GLAMOUR_COLORS.warmGold;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = GLAMOUR_COLORS.gold;
                    }}
                  >
                    <span className="mr-2">+</span>
                    Add Custom Rule
                  </button>
                  <p className="text-xs mt-2" style={{ color: colors.textMuted }}>
                    Create custom auto-approval logic for specific scenarios
                  </p>
                </div>
              </div>
            </div>
          )}
        </section>

      </div>
    </div>
  );
};

export default LeaveSettingsRoute;
