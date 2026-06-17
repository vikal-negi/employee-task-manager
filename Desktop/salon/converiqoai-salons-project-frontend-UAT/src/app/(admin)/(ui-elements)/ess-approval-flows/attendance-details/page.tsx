"use client";

import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useTheme } from '@/context/ThemeContext';
import { getBackgroundStyle, getGlamourColors, getGlassCard, GLAMOUR_COLORS } from '@/utils/glamourTheme';
import { Users, UserCheck, CalendarDays, TrendingDown, Clock, UserX, Shuffle, ArrowRight, X, RefreshCw, Wifi, WifiOff, Search, Filter, FileText, BarChart3, Check } from 'lucide-react';
import { type SVGProps } from 'react';
import { ESSApprovalService } from '@/services/approvalServices';
import toast from 'react-hot-toast';

interface ApprovalItem {
  title: string;
  description: string;
  pending: number;
  icon: React.ComponentType<SVGProps<SVGSVGElement>>;
  color: string;
}


const attendanceSummary = [
  { label: "Stylists rostered", value: "1,248", delta: "+3.1% week", icon: Users, tone: GLAMOUR_COLORS.gold },
  { label: "On floor today", value: "1,102", delta: "+1.4% vs yesterday", icon: UserCheck, tone: GLAMOUR_COLORS.goldAccent },
  { label: "On-site training", value: "74", delta: "+0.8% academies", icon: CalendarDays, tone: GLAMOUR_COLORS.warmGold },
  { label: "Exceptions", value: "32", delta: "Mostly punch misses", icon: TrendingDown, tone: "#dc2626" },
];

const shiftHealth = [
  { name: "Colour Bar", fulfillment: 97, color: GLAMOUR_COLORS.gold },
  { name: "Spa & Wellness", fulfillment: 92, color: GLAMOUR_COLORS.warmGold },
  { name: "Nail Lounge", fulfillment: 88, color: GLAMOUR_COLORS.goldAccent },
];

const anomalyAlerts = [
  {
    title: "Spa therapist shortage",
    description: "3 shifts understaffed today",
    cta: "View details",
    tone: "bg-orange-100 text-orange-800 border-orange-200",
  },
  {
    title: "Unusual clock-in pattern",
    description: "12 staff clocked in 15+ mins early",
    cta: "Review logs",
    tone: "bg-blue-100 text-blue-800 border-blue-200",
  },
  {
    title: "Bulk leave request",
    description: "8 staff requested leave for tomorrow",
    cta: "Approve batch",
    tone: "bg-green-100 text-green-800 border-green-200",
  },
];

const automationTimeline = [
  { time: "08:30", title: "Auto shift re-balance", detail: "Rerouted 14 stylists to high-demand slots" },
  { time: "09:15", title: "Leave auto-approval", detail: "Processed 23 scheduled leave requests" },
  { time: "10:45", title: "Attendance alert", detail: "Notified 5 staff of upcoming shift" },
  { time: "14:20", title: "Break optimization", detail: "Adjusted break times for peak efficiency" },
];

const attendanceApprovals = [
  {
    title: "Daily Attendance Final Approval",
    description: "12 staff attendance records pending final approval",
    pending: 12,
    icon: UserCheck,
    color: GLAMOUR_COLORS.gold,
    priority: "High",
  },
  {
    title: "Late Coming Waiver Approval",
    description: "8 waiver requests for late arrivals",
    pending: 8,
    icon: Clock,
    color: GLAMOUR_COLORS.warmGold,
    priority: "Medium",
  },
  {
    title: "Early Going Waiver Approval",
    description: "5 requests for early departure waivers",
    pending: 5,
    icon: UserX,
    color: GLAMOUR_COLORS.goldAccent,
    priority: "Medium",
  },
  {
    title: "Overtime Approval (Paid / Comp-off)",
    description: "15 overtime requests awaiting approval",
    pending: 15,
    icon: Clock,
    color: GLAMOUR_COLORS.gold,
    priority: "High",
  },
  {
    title: "Manual Attendance Correction Approval",
    description: "7 correction requests for attendance errors",
    pending: 7,
    icon: UserCheck,
    color: GLAMOUR_COLORS.warmGold,
    priority: "Medium",
  },
  {
    title: "Shift Swap Approval",
    description: "9 shift swap requests between staff",
    pending: 9,
    icon: Shuffle,
    color: GLAMOUR_COLORS.goldAccent,
    priority: "Low",
  },
  {
    title: "Shift Extension Approval",
    description: "4 shift extension requests",
    pending: 4,
    icon: ArrowRight,
    color: GLAMOUR_COLORS.gold,
    priority: "Low",
  },
];

const AttendanceDetailsPage: React.FC = () => {
  const { isLoading } = useAuth();
  const { theme } = useTheme();
  const colors = getGlamourColors(theme);

  const [selectedApproval, setSelectedApproval] = useState<ApprovalItem | null>(null);
  const [showApprovalModal, setShowApprovalModal] = useState(false);
  const [processingAction, setProcessingAction] = useState<string | null>(null);
  const [selectedPriority, setSelectedPriority] = useState("all");
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const [isOnline, setIsOnline] = useState(true);
  const [selectedApprovals, setSelectedApprovals] = useState<Set<string>>(new Set());
  const [bulkMode, setBulkMode] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);

  // Priority options
  const priorities = [
    { value: "all", label: "All Priorities" },
    { value: "High", label: "High Priority" },
    { value: "Medium", label: "Medium Priority" },
    { value: "Low", label: "Low Priority" },
  ];

  // Real-time updates
  const refreshData = useCallback(() => {
    setLastUpdated(new Date());
    // In a real app, this would fetch fresh data from the API
    toast.success("Data refreshed", { duration: 2000 });
  }, []);

  // Auto-refresh effect
  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (autoRefresh) {
      interval = setInterval(() => {
        refreshData();
      }, 30000); // Refresh every 30 seconds
    }

    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [autoRefresh, refreshData]);

  // Online status monitoring
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const handleApprovalClick = (approval: ApprovalItem) => {
    setSelectedApproval(approval);
    setShowApprovalModal(true);
  };

  const handleBulkSelect = (approvalId: string, checked: boolean) => {
    const newSelected = new Set(selectedApprovals);
    if (checked) {
      newSelected.add(approvalId);
    } else {
      newSelected.delete(approvalId);
    }
    setSelectedApprovals(newSelected);
  };

  const handleSelectAll = () => {
    if (selectedApprovals.size === filteredApprovals.length) {
      setSelectedApprovals(new Set());
    } else {
      setSelectedApprovals(new Set(filteredApprovals.map(approval => approval.title)));
    }
  };

  const handleBulkApprove = async () => {
    if (selectedApprovals.size === 0) return;

    setProcessingAction('bulk-approve');
    try {
      // Simulate bulk approval
      await new Promise(resolve => setTimeout(resolve, 1500));
      toast.success(`Approved ${selectedApprovals.size} attendance corrections`, { duration: 3000 });
      setSelectedApprovals(new Set());
      refreshData();
    } catch (_error) { // eslint-disable-line @typescript-eslint/no-unused-vars
      toast.error('Bulk approval failed');
    } finally {
      setProcessingAction(null);
    }
  };

  const handleBulkReject = async () => {
    if (selectedApprovals.size === 0) return;

    setProcessingAction('bulk-reject');
    try {
      // Simulate bulk rejection
      await new Promise(resolve => setTimeout(resolve, 1500));
      toast.success(`Rejected ${selectedApprovals.size} attendance corrections`, { duration: 3000 });
      setSelectedApprovals(new Set());
      refreshData();
    } catch (_error) { // eslint-disable-line @typescript-eslint/no-unused-vars
      toast.error('Bulk rejection failed');
    } finally {
      setProcessingAction(null);
    }
  };

  const exportAttendanceSummary = () => {
    const data = attendanceSummary.map(card =>
      `${card.label}: ${card.value} (${card.delta})`
    ).join('\n');

    const blob = new Blob([`Attendance Summary Report\nGenerated: ${new Date().toLocaleString()}\n\n${data}`], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `attendance-summary-${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    toast.success('Attendance summary exported!', { duration: 2000 });
  };

  const exportShiftHealth = () => {
    const data = shiftHealth.map(shift =>
      `${shift.name}: ${shift.fulfillment}% fulfillment`
    ).join('\n');

    const blob = new Blob([`Shift Health Report\nGenerated: ${new Date().toLocaleString()}\n\n${data}\n\nOverall Average: ${Math.round(shiftHealth.reduce((acc, shift) => acc + shift.fulfillment, 0) / shiftHealth.length)}%`], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `shift-health-${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    toast.success('Shift health report exported!', { duration: 2000 });
  };

  const exportPendingApprovals = () => {
    const data = filteredApprovals.map(approval =>
      `${approval.title}: ${approval.pending} pending (${approval.priority} priority)`
    ).join('\n');

    const blob = new Blob([`Pending Attendance Approvals\nGenerated: ${new Date().toLocaleString()}\n\n${data}\n\nTotal: ${filteredApprovals.reduce((total, approval) => total + approval.pending, 0)} pending approvals`], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `pending-approvals-${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    toast.success('Pending approvals exported!', { duration: 2000 });
  };

  const handleApprove = async () => {
    if (!selectedApproval) return;

    setProcessingAction('approve');
    try {
      // Submit approval request to centralized queue
      ESSApprovalService.submitAttendanceCorrection(
        'EMP001', // Mock employee ID - in real app, get from selectedApproval
        'John Doe', // Mock employee name
        'Late arrival correction', // Mock correction type
        '2024-12-01', // Mock date
        'Family emergency' // Mock reason
      );

      toast.success('Attendance correction request submitted for admin approval');
    } catch {
      toast.error('Failed to submit approval request');
    } finally {
      setProcessingAction(null);
      setShowApprovalModal(false);
      setSelectedApproval(null);
    }
  };

  const handleReject = async () => {
    if (!selectedApproval) return;

    setProcessingAction('reject');
    try {
      // Submit rejection request to centralized queue
      ESSApprovalService.submitAttendanceCorrection(
        'EMP001', // Mock employee ID
        'John Doe', // Mock employee name
        'Early departure correction', // Mock correction type
        '2024-12-01', // Mock date
        'Personal reasons' // Mock reason
      );

      toast.success('Attendance correction request submitted for admin approval');
    } catch {
      toast.error('Failed to submit approval request');
    } finally {
      setProcessingAction(null);
      setShowApprovalModal(false);
      setSelectedApproval(null);
    }
  };

  // Filtered approvals based on priority
  const filteredApprovals = useMemo(() => {
    let filtered = attendanceApprovals;

    // Priority filter
    if (selectedPriority !== "all") {
      filtered = filtered.filter(approval => approval.priority === selectedPriority);
    }

    // Search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(approval =>
        approval.title.toLowerCase().includes(query) ||
        approval.description.toLowerCase().includes(query)
      );
    }

    return filtered;
  }, [selectedPriority, searchQuery]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen" style={getBackgroundStyle(theme)}>
        <div className="h-8 w-8 border-2 border-t-transparent rounded-full animate-spin" style={{ borderColor: colors.iconGold, borderTopColor: 'transparent' }}></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-10 px-4 sm:px-6 lg:px-10" style={getBackgroundStyle(theme)}>
      <div className="mx-auto max-w-7xl space-y-8">
        {/* Header Section */}
        <section className="rounded-3xl border p-4 sm:p-6 lg:p-8 shadow-2xl" style={{
          background: theme === "dark"
            ? colors.headerPanel
            : `linear-gradient(135deg, ${colors.gold}, ${GLAMOUR_COLORS.warmGold}, ${GLAMOUR_COLORS.goldAccent})`,
          borderWidth: "1px",
          borderStyle: "solid",
          borderColor: colors.borderGold,
          color: colors.text,
        }}>
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="flex-1">
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 mb-3">
                <p className="text-xs uppercase tracking-[0.35em]" style={{ color: colors.textLabel }}>
                  Attendance Management Center
                </p>
                <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium w-fit ${
                  isOnline
                    ? 'bg-green-100 text-green-800 border border-green-200'
                    : 'bg-red-100 text-red-800 border border-red-200'
                }`}>
                  {isOnline ? <Wifi className="h-3 w-3" /> : <WifiOff className="h-3 w-3" />}
                  {isOnline ? 'Live' : 'Offline'}
                </div>
              </div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight" style={{ color: colors.text }}>
                Attendance Details & Approvals
              </h1>
              <p className="mt-3 lg:mt-4 max-w-2xl text-base lg:text-lg" style={{ color: colors.textMuted }}>
                Monitor attendance patterns, manage corrections, and approve attendance-related requests in one comprehensive dashboard.
              </p>

              {/* Real-time controls */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 mt-4">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setAutoRefresh(!autoRefresh)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors touch-manipulation ${
                      autoRefresh ? 'bg-green-500' : 'bg-gray-300'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        autoRefresh ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                  <span className="text-sm" style={{ color: colors.textMuted }}>
                    Auto-refresh {autoRefresh ? '(30s)' : '(Off)'}
                  </span>
                </div>

                <button
                  onClick={refreshData}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all hover:opacity-80 touch-manipulation"
                  style={{ backgroundColor: GLAMOUR_COLORS.gold, color: 'white' }}
                >
                  <RefreshCw className="h-4 w-4" />
                  Refresh
                </button>

                <div className="text-sm" style={{ color: colors.textMuted }}>
                  Last updated: {lastUpdated.toLocaleTimeString()}
                </div>
              </div>
            </div>
            <div className="text-center lg:text-right">
              <div className="text-2xl sm:text-3xl font-bold" style={{ color: GLAMOUR_COLORS.gold }}>
                {attendanceApprovals.reduce((total, approval) => total + approval.pending, 0)}
              </div>
              <div className="text-xs uppercase tracking-[0.35em]" style={{ color: colors.textLabel }}>
                Pending Approvals
              </div>
            </div>
          </div>
        </section>

        {/* Export Section */}
        <section className="rounded-3xl p-4 sm:p-6 shadow-lg" style={getGlassCard(theme)}>
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold" style={{ color: colors.text }}>
                Export Reports
              </h2>
              <p className="text-sm mt-1" style={{ color: colors.textMuted }}>
                Download attendance data and reports
              </p>
            </div>
            <FileText className="h-6 w-6" style={{ color: GLAMOUR_COLORS.gold }} />
          </div>

          <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
            <button
              onClick={exportAttendanceSummary}
              className="flex items-center gap-3 p-4 rounded-xl border transition-all hover:scale-105 touch-manipulation"
              style={{
                backgroundColor: theme === "dark" ? "rgba(255,255,255,0.02)" : "rgba(255,255,255,0.8)",
                borderColor: colors.border
              }}
            >
              <BarChart3 className="h-5 w-5" style={{ color: GLAMOUR_COLORS.gold }} />
              <div className="text-left">
                <div className="font-medium" style={{ color: colors.text }}>Summary Report</div>
                <div className="text-xs" style={{ color: colors.textMuted }}>Attendance metrics</div>
              </div>
            </button>

            <button
              onClick={exportShiftHealth}
              className="flex items-center gap-3 p-4 rounded-xl border transition-all hover:scale-105 touch-manipulation"
              style={{
                backgroundColor: theme === "dark" ? "rgba(255,255,255,0.02)" : "rgba(255,255,255,0.8)",
                borderColor: colors.border
              }}
            >
              <Users className="h-5 w-5" style={{ color: GLAMOUR_COLORS.gold }} />
              <div className="text-left">
                <div className="font-medium" style={{ color: colors.text }}>Shift Health</div>
                <div className="text-xs" style={{ color: colors.textMuted }}>Fulfillment data</div>
              </div>
            </button>

            <button
              onClick={exportPendingApprovals}
              className="flex items-center gap-3 p-4 rounded-xl border transition-all hover:scale-105 touch-manipulation"
              style={{
                backgroundColor: theme === "dark" ? "rgba(255,255,255,0.02)" : "rgba(255,255,255,0.8)",
                borderColor: colors.border
              }}
            >
              <FileText className="h-5 w-5" style={{ color: GLAMOUR_COLORS.gold }} />
              <div className="text-left">
                <div className="font-medium" style={{ color: colors.text }}>Pending Approvals</div>
                <div className="text-xs" style={{ color: colors.textMuted }}>Approval queue</div>
              </div>
            </button>
          </div>
        </section>

        <section className="grid gap-4 sm:gap-6 grid-cols-1 xs:grid-cols-2 lg:grid-cols-4">
          {attendanceSummary.map((card) => (
            <div
              key={card.label}
              className="rounded-3xl p-4 sm:p-6 shadow-lg hover:scale-105 transition-transform cursor-pointer"
              style={getGlassCard(theme)}
            >
              <div className="flex items-center justify-between">
                <p className="text-xs uppercase tracking-[0.3em]" style={{ color: colors.textLabel }}>
                  {card.label}
                </p>
                <div
                  className="p-2 rounded-lg"
                  style={{ backgroundColor: card.tone + '20' }}
                >
                  <card.icon className="h-5 w-5" style={{ color: card.tone }} />
                </div>
              </div>
              <p className="mt-4 text-2xl sm:text-3xl font-semibold" style={{ color: colors.text }}>
                {card.value}
              </p>
              <div className="mt-2">
                <p className="text-sm font-medium" style={{
                  color: card.delta.startsWith('+') ? '#10b981' : card.delta.startsWith('-') ? '#ef4444' : colors.textMuted
                }}>
                  {card.delta}
                </p>
                <div className="mt-2 w-full bg-gray-200 rounded-full h-1">
                  <div
                    className="h-1 rounded-full transition-all duration-500"
                    style={{
                      width: `${Math.min(100, Math.abs(parseFloat(card.delta.replace(/[^\d.-]/g, ''))) * 10)}%`,
                      backgroundColor: card.delta.startsWith('+') ? '#10b981' : '#ef4444'
                    }}
                  />
                </div>
              </div>
            </div>
          ))}
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl p-6 shadow-lg" style={getGlassCard(theme)}>
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold" style={{ color: colors.text }}>
                Shift Fulfilment
              </h2>
              <span className="text-sm" style={{ color: colors.textMuted }}>
                Live 24h window
              </span>
            </div>
            <div className="mt-6 space-y-6">
              {shiftHealth.map((shift, _index) => ( // eslint-disable-line @typescript-eslint/no-unused-vars
                <div key={shift.name} className="group">
                  <div className="flex items-center justify-between text-sm mb-2">
                    <div className="flex items-center gap-2">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: shift.color }}
                      />
                      <p className="font-semibold" style={{ color: colors.text }}>
                        {shift.name}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-lg" style={{
                        color: shift.fulfillment >= 90 ? '#10b981' : shift.fulfillment >= 80 ? '#f59e0b' : '#ef4444'
                      }}>
                        {shift.fulfillment}%
                      </span>
                      <span className="text-xs" style={{ color: colors.textMuted }}>
                        {shift.fulfillment >= 90 ? 'Optimal' : shift.fulfillment >= 80 ? 'Good' : 'Needs Attention'}
                      </span>
                    </div>
                  </div>
                  <div className="relative">
                    <div className="h-3 rounded-full overflow-hidden" style={{ background: colors.border + '40' }}>
                      <div
                        className="h-full rounded-full transition-all duration-1000 ease-out group-hover:scale-105"
                        style={{
                          width: `${shift.fulfillment}%`,
                          background: `linear-gradient(90deg, ${shift.color}, ${shift.color}dd)`
                        }}
                      />
                    </div>
                    <div
                      className="absolute top-0 left-0 h-full w-px bg-white opacity-0 group-hover:opacity-100 transition-opacity"
                      style={{ left: `${shift.fulfillment}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-xs mt-1" style={{ color: colors.textMuted }}>
                    <span>0%</span>
                    <span className="font-medium">Target: 95%</span>
                    <span>100%</span>
                  </div>
                </div>
              ))}

              {/* Overall Health Indicator */}
              <div className="mt-6 p-4 rounded-xl border" style={{
                backgroundColor: theme === "dark" ? "rgba(255,255,255,0.02)" : "rgba(255,255,255,0.8)",
                borderColor: colors.border
              }}>
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-semibold" style={{ color: colors.text }}>Overall Shift Health</h4>
                    <p className="text-sm" style={{ color: colors.textMuted }}>
                      Average fulfillment across all shifts
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold" style={{
                      color: shiftHealth.reduce((acc, shift) => acc + shift.fulfillment, 0) / shiftHealth.length >= 90 ? '#10b981' : '#f59e0b'
                    }}>
                      {Math.round(shiftHealth.reduce((acc, shift) => acc + shift.fulfillment, 0) / shiftHealth.length)}%
                    </div>
                    <div className="text-xs" style={{ color: colors.textMuted }}>
                      {shiftHealth.filter(s => s.fulfillment >= 90).length}/{shiftHealth.length} optimal
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-3xl p-6 shadow-lg" style={getGlassCard(theme)}>
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold" style={{ color: colors.text }}>
                Live Exceptions
              </h2>
              <span className="text-sm" style={{ color: colors.textMuted }}>
                AI triaged
              </span>
            </div>
            <div className="mt-6 space-y-4">
              {anomalyAlerts.map((alert) => (
                <div key={alert.title} className={`rounded-2xl px-4 py-3 ${alert.tone}`}>
                  <p className="text-sm font-semibold" style={{ color: colors.text }}>
                    {alert.title}
                  </p>
                  <p className="text-sm" style={{ color: colors.textMuted }}>
                    {alert.description}
                  </p>
                  <button
                    onClick={() => {
                      if (alert.cta === "View details") {
                        toast.success("Viewing staff shortage details...");
                      } else if (alert.cta === "Review logs") {
                        toast.success("Opening attendance logs for review...");
                      } else if (alert.cta === "Approve batch") {
                        toast.success("Batch leave approval request submitted...");
                      }
                    }}
                    className="mt-2 text-sm font-medium hover:underline cursor-pointer"
                    style={{ color: colors.iconGold }}
                  >
                    {alert.cta}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="rounded-3xl p-6 shadow-lg" style={getGlassCard(theme)}>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-4">
              <h2 className="text-xl font-semibold" style={{ color: colors.text }}>
                Attendance Approvals
              </h2>
              <span className="text-sm" style={{ color: colors.textMuted }}>
                {filteredApprovals.length} pending
              </span>
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
              {/* Bulk Mode Toggle */}
              <div className="flex items-center gap-2">
                <span className="text-sm" style={{ color: colors.textMuted }}>Bulk Mode:</span>
                <button
                  onClick={() => {
                    setBulkMode(!bulkMode);
                    setSelectedApprovals(new Set());
                  }}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors touch-manipulation ${
                    bulkMode ? 'bg-blue-500' : 'bg-gray-300'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      bulkMode ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              {/* Bulk Actions */}
              {bulkMode && selectedApprovals.size > 0 && (
                <div className="flex gap-2">
                  <button
                    onClick={handleBulkApprove}
                    disabled={processingAction === 'bulk-approve'}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-white transition-all disabled:opacity-50 touch-manipulation"
                    style={{ backgroundColor: GLAMOUR_COLORS.gold }}
                  >
                    {processingAction === 'bulk-approve' ? (
                      <RefreshCw className="h-4 w-4 animate-spin" />
                    ) : (
                      <Check className="h-4 w-4" />
                    )}
                    Approve ({selectedApprovals.size})
                  </button>
                  <button
                    onClick={handleBulkReject}
                    disabled={processingAction === 'bulk-reject'}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium border transition-all disabled:opacity-50 touch-manipulation"
                    style={{ borderColor: '#dc2626', color: '#dc2626' }}
                  >
                    {processingAction === 'bulk-reject' ? (
                      <RefreshCw className="h-4 w-4 animate-spin" />
                    ) : (
                      <X className="h-4 w-4" />
                    )}
                    Reject ({selectedApprovals.size})
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Search and Filters */}
          <div className="mt-4 space-y-4">
            {/* Search Bar */}
            <div className="flex gap-3">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4" style={{ color: colors.textMuted }} />
                <input
                  type="text"
                  placeholder="Search approvals..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 rounded-xl border transition-all touch-manipulation"
                  style={{
                    backgroundColor: colors.headerPanel,
                    borderColor: colors.border,
                    color: colors.text
                  }}
                />
              </div>
              <button
                onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
                className="flex items-center gap-2 px-4 py-2 rounded-xl border transition-all touch-manipulation"
                style={{
                  backgroundColor: colors.headerPanel,
                  borderColor: colors.border,
                  color: colors.text
                }}
              >
                <Filter className="h-4 w-4" />
                Filters
              </button>
            </div>

            {/* Advanced Filters */}
            {showAdvancedFilters && (
              <div className="p-4 rounded-xl border" style={{
                backgroundColor: colors.headerPanel,
                borderColor: colors.border
              }}>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2" style={{ color: colors.text }}>
                      Priority Level
                    </label>
                    <select
                      value={selectedPriority}
                      onChange={(e) => setSelectedPriority(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border transition-all touch-manipulation"
                      style={{
                        backgroundColor: colors.background,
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

                  <div>
                    <label className="block text-sm font-medium mb-2" style={{ color: colors.text }}>
                      Min Pending Count
                    </label>
                    <input
                      type="number"
                      min="0"
                      placeholder="e.g., 5"
                      className="w-full px-3 py-2 rounded-lg border transition-all touch-manipulation"
                      style={{
                        backgroundColor: colors.background,
                        borderColor: colors.border,
                        color: colors.text
                      }}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2" style={{ color: colors.text }}>
                      Approval Type
                    </label>
                    <select
                      className="w-full px-3 py-2 rounded-lg border transition-all touch-manipulation"
                      style={{
                        backgroundColor: colors.background,
                        borderColor: colors.border,
                        color: colors.text
                      }}
                    >
                      <option value="all">All Types</option>
                      <option value="attendance">Attendance</option>
                      <option value="overtime">Overtime</option>
                      <option value="waiver">Waivers</option>
                      <option value="correction">Corrections</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2" style={{ color: colors.text }}>
                      Sort By
                    </label>
                    <select
                      className="w-full px-3 py-2 rounded-lg border transition-all touch-manipulation"
                      style={{
                        backgroundColor: colors.background,
                        borderColor: colors.border,
                        color: colors.text
                      }}
                    >
                      <option value="pending-desc">Most Pending</option>
                      <option value="pending-asc">Least Pending</option>
                      <option value="priority">Priority</option>
                      <option value="name">Name</option>
                    </select>
                  </div>
                </div>

                <div className="flex justify-end mt-4">
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedPriority('all');
                    }}
                    className="px-4 py-2 text-sm font-medium rounded-lg transition-all touch-manipulation"
                    style={{ color: colors.textMuted }}
                  >
                    Clear Filters
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Select All */}
          {bulkMode && filteredApprovals.length > 0 && (
            <div className="mt-4 flex items-center gap-3 p-3 rounded-lg border" style={{ borderColor: colors.border }}>
              <input
                type="checkbox"
                checked={selectedApprovals.size === filteredApprovals.length && filteredApprovals.length > 0}
                onChange={handleSelectAll}
                className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500 touch-manipulation"
              />
              <span className="text-sm font-medium" style={{ color: colors.text }}>
                Select All ({filteredApprovals.length})
              </span>
              {selectedApprovals.size > 0 && selectedApprovals.size < filteredApprovals.length && (
                <span className="text-sm" style={{ color: colors.textMuted }}>
                  {selectedApprovals.size} selected
                </span>
              )}
            </div>
          )}

          {/* Results Summary */}
          <div className="mt-4 flex items-center justify-between">
            <div className="text-sm" style={{ color: colors.textMuted }}>
              Showing {filteredApprovals.length} of {attendanceApprovals.length} approvals
              {(searchQuery || selectedPriority !== 'all') && (
                <span className="ml-2">
                  {searchQuery && `• "${searchQuery}"`}
                  {selectedPriority !== 'all' && `• ${priorities.find(p => p.value === selectedPriority)?.label}`}
                </span>
              )}
            </div>
          </div>

          <div className="mt-6 grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {filteredApprovals.map((approval) => (
              <div
                key={approval.title}
                className={`rounded-2xl p-4 border transition-all ${
                  bulkMode ? 'cursor-default' : 'cursor-pointer touch-manipulation hover:scale-[1.02] active:scale-[0.98]'
                } ${
                  selectedApprovals.has(approval.title) ? 'ring-2 ring-blue-500' : ''
                }`}
                style={{
                  background: colors.headerPanel,
                  borderColor: selectedApprovals.has(approval.title) ? '#3b82f6' : colors.borderGold
                }}
                onClick={() => !bulkMode && handleApprovalClick(approval)}
              >
                {bulkMode && (
                  <div className="flex items-center gap-3 mb-3">
                    <input
                      type="checkbox"
                      checked={selectedApprovals.has(approval.title)}
                      onChange={(e) => handleBulkSelect(approval.title, e.target.checked)}
                      className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500 touch-manipulation"
                    />
                  </div>
                )}

                <div className="flex items-center gap-3">
                  <div
                    className="p-2 rounded-lg"
                    style={{ backgroundColor: approval.color + '20' }}
                  >
                    <approval.icon className="h-5 w-5" style={{ color: approval.color }} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold" style={{ color: colors.text }}>
                      {approval.title}
                    </p>
                    <p className="text-xs" style={{ color: colors.textMuted }}>
                      {approval.description}
                    </p>
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <span
                    className="px-2 py-1 text-xs font-medium rounded-full"
                    style={{ backgroundColor: approval.color + '20', color: approval.color }}
                  >
                    {approval.pending} pending
                  </span>
                  {!bulkMode && (
                    <button
                      className="px-3 py-2 text-xs font-medium rounded-lg transition-all hover:bg-opacity-20 active:scale-95 touch-manipulation"
                      style={{ color: colors.iconGold, backgroundColor: colors.iconGold + '20' }}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleApprovalClick(approval);
                      }}
                    >
                      Review →
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-3xl p-6 shadow-lg" style={getGlassCard(theme)}>
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold" style={{ color: colors.text }}>
              Automation Timeline
            </h2>
            <span className="text-sm" style={{ color: colors.textMuted }}>
              Today
            </span>
          </div>
          <div className="mt-6 space-y-5">
            {automationTimeline.map((entry) => (
              <div key={entry.title} className="flex items-start gap-4">
                <div className="text-sm font-semibold" style={{ color: colors.textLabel }}>
                  {entry.time}
                </div>
                <div>
                  <p className="font-semibold" style={{ color: colors.text }}>
                    {entry.title}
                  </p>
                  <p className="text-sm" style={{ color: colors.textMuted }}>
                    {entry.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Demo: Submit Approval Requests */}
        <section className="rounded-3xl p-6 shadow-lg" style={getGlassCard(theme)}>
          <h2 className="text-xl font-semibold mb-6" style={{ color: colors.text }}>
            Demo: Submit ESS Approval Requests
          </h2>
          <p className="text-sm mb-4" style={{ color: colors.textMuted }}>
            Click these buttons to submit different types of approval requests to the centralized Admin Approval Center
          </p>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <button
              onClick={() => {
                ESSApprovalService.submitLeaveRequest(
                  'EMP001', 'Sarah Johnson', 'Annual Leave', 5, 'Family vacation planned'
                );
                toast.success('Leave request submitted to Admin Approval Center');
              }}
              className="p-4 rounded-xl border-2 border-dashed transition-all hover:border-solid hover:shadow-md"
              style={{ borderColor: GLAMOUR_COLORS.gold, backgroundColor: theme === "dark" ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.8)" }}
            >
              <CalendarDays className="h-6 w-6 mb-2 mx-auto" style={{ color: GLAMOUR_COLORS.gold }} />
              <p className="text-sm font-medium" style={{ color: colors.text }}>Submit Leave Request</p>
            </button>

            <button
              onClick={() => {
                ESSApprovalService.submitOvertimeRequest(
                  'EMP002', 'Mike Chen', 4, 'Client event coverage', '2024-12-15'
                );
                toast.success('Overtime request submitted to Admin Approval Center');
              }}
              className="p-4 rounded-xl border-2 border-dashed transition-all hover:border-solid hover:shadow-md"
              style={{ borderColor: GLAMOUR_COLORS.warmGold, backgroundColor: theme === "dark" ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.8)" }}
            >
              <Clock className="h-6 w-6 mb-2 mx-auto" style={{ color: GLAMOUR_COLORS.warmGold }} />
              <p className="text-sm font-medium" style={{ color: colors.text }}>Submit Overtime Request</p>
            </button>

            <button
              onClick={() => {
                ESSApprovalService.submitAttendanceCorrection(
                  'EMP003', 'Emma Davis', 'Late arrival', '2024-12-01', 'Traffic delay'
                );
                toast.success('Attendance correction submitted to Admin Approval Center');
              }}
              className="p-4 rounded-xl border-2 border-dashed transition-all hover:border-solid hover:shadow-md"
              style={{ borderColor: GLAMOUR_COLORS.goldAccent, backgroundColor: theme === "dark" ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.8)" }}
            >
              <UserCheck className="h-6 w-6 mb-2 mx-auto" style={{ color: GLAMOUR_COLORS.goldAccent }} />
              <p className="text-sm font-medium" style={{ color: colors.text }}>Submit Attendance Correction</p>
            </button>

            <button
              onClick={() => {
                ESSApprovalService.submitShiftChange(
                  'EMP004', 'Alex Rodriguez', 'Morning Shift', 'Evening Shift', '2024-12-20'
                );
                toast.success('Shift change request submitted to Admin Approval Center');
              }}
              className="p-4 rounded-xl border-2 border-dashed transition-all hover:border-solid hover:shadow-md"
              style={{ borderColor: GLAMOUR_COLORS.gold, backgroundColor: theme === "dark" ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.8)" }}
            >
              <Shuffle className="h-6 w-6 mb-2 mx-auto" style={{ color: GLAMOUR_COLORS.gold }} />
              <p className="text-sm font-medium" style={{ color: colors.text }}>Submit Shift Change</p>
            </button>
          </div>
          <p className="text-xs mt-4 text-center" style={{ color: colors.textMuted }}>
            All requests go to the centralized Admin Approval Center for unified control
          </p>
        </section>
      </div>

      {/* Approval Modal */}
      {showApprovalModal && selectedApproval && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div
            className="rounded-3xl p-6 w-full max-w-md shadow-2xl"
            style={getGlassCard(theme)}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div
                  className="p-3 rounded-xl"
                  style={{ backgroundColor: selectedApproval.color + '20' }}
                >
                  <selectedApproval.icon className="h-6 w-6" style={{ color: selectedApproval.color }} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold" style={{ color: colors.text }}>
                    {selectedApproval.title}
                  </h3>
                  <p className="text-sm" style={{ color: colors.textMuted }}>
                    {selectedApproval.pending} pending approvals
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowApprovalModal(false)}
                className="p-1 rounded-lg hover:bg-opacity-20"
                style={{ color: colors.textMuted }}
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="mb-6">
              <p className="text-sm mb-4" style={{ color: colors.text }}>
                {selectedApproval.description}
              </p>

              {/* Sample Approval Items */}
              <div className="space-y-3 max-h-60 overflow-y-auto">
                {Array.from({ length: Math.min(selectedApproval.pending, 3) }, (_, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between p-3 rounded-xl border"
                    style={{ background: colors.headerPanel, borderColor: colors.border }}
                  >
                    <div>
                      <p className="text-sm font-medium" style={{ color: colors.text }}>
                        Employee {i + 1}
                      </p>
                      <p className="text-xs" style={{ color: colors.textMuted }}>
                        Requested {new Date().toLocaleDateString()}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={handleReject}
                        disabled={processingAction !== null}
                        className="px-3 py-1 text-xs rounded-lg border transition-all disabled:opacity-50"
                        style={{ borderColor: '#dc2626', color: '#dc2626' }}
                      >
                        {processingAction === 'reject' ? '...' : 'Reject'}
                      </button>
                      <button
                        onClick={handleApprove}
                        disabled={processingAction !== null}
                        className="px-3 py-1 text-xs rounded-lg transition-all disabled:opacity-50"
                        style={{ backgroundColor: GLAMOUR_COLORS.gold, color: 'white' }}
                      >
                        {processingAction === 'approve' ? '...' : 'Approve'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Modal Actions */}
            <div className="flex gap-3">
              <button
                onClick={() => setShowApprovalModal(false)}
                className="flex-1 px-4 py-2 text-sm rounded-xl border transition-all"
                style={{ borderColor: colors.border, color: colors.text }}
              >
                Cancel
              </button>
              <button
                onClick={handleApprove}
                disabled={processingAction !== null}
                className="flex-1 px-4 py-2 text-sm rounded-xl transition-all disabled:opacity-50"
                style={{ backgroundColor: GLAMOUR_COLORS.gold, color: 'white' }}
              >
                {processingAction === 'approve' ? 'Processing...' : `Approve All (${selectedApproval.pending})`}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default AttendanceDetailsPage;