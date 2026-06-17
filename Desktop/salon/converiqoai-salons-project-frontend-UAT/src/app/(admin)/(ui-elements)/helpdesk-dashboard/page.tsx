/*
  Salon Support Dashboard
  - Shows employee/customer tickets, KPIs, charts, and filters
  - Fetches ticket stats and renders actionable insights
*/
"use client";
import React, { useEffect, useState, useRef, useMemo, useCallback } from "react";
import BarChartOne from "@/components/charts/bar/BarChartOne";
import dynamic from "next/dynamic";
import { Siren, CheckCircle, Clock, FilePlus, ListChecks, Grid, User } from "lucide-react";
import Loader from "@/components/Loader";
import DashboardHeader from "@/components/header/DashboardHeader";
import { useTheme } from "@/context/ThemeContext";
import { getGlamourColors, getGoldButton, GLAMOUR_COLORS, getGlassCard, getBackgroundStyle } from "@/utils/glamourTheme";
import Link from "next/link";
import { TicketingApprovalService } from '@/services/approvalServices';
import toast from 'react-hot-toast';
import { getAuthHeaders } from '@/utils/api';

// Dynamically import ApexCharts for Pie/Donut
const ReactApexChart = dynamic(() => import("react-apexcharts"), { ssr: false });

const BACKEND_URL = process.env.NEXT_PUBLIC_API_URL || '';

type Ticket = {
  status?: string;
  severity?: string;
  created_at?: string;
  createdAt?: string;
  date?: string;
  timestamp?: string;
  issue_type?: string;
  type?: string;
  source?: string;
  employee_id?: string;
};

type TimelineFilter =
  | ""
  | "all"
  | "today"
  | "yesterday"
  | "thisweek"
  | "thismonth"
  | "custom";

// Add a generic DashboardTabs component (inline for now)
const DashboardTabsModern = ({ value, onChange }: { value: string; onChange: (val: 'employee' | 'customer') => void }) => {
  const { theme } = useTheme();
  const tabs = [
    { label: 'Staff Tickets', value: 'employee', icon: <Grid className="w-5 h-5 mr-2" /> },
    { label: 'Guest Tickets', value: 'customer', icon: <User className="w-5 h-5 mr-2" /> },
  ];
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl p-2 shadow-xl border border-gray-200/60 dark:border-gray-700/60 overflow-hidden mb-6 w-full sm:w-auto">
      <div className="flex w-full sm:w-auto">
        {tabs.map((tab) => {
          const isActive = value === tab.value;
          return (
            <button
              key={tab.value}
              onClick={() => onChange(tab.value as 'employee' | 'customer')}
              className={`flex items-center px-6 py-3 text-sm font-semibold focus:outline-none transition-all duration-200 rounded-xl ${isActive
                ? 'text-white shadow'
                : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              style={isActive ? getGoldButton(theme, "primary") : {}}
              tabIndex={0}
            >
              {tab.icon}
              {tab.label}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default function SalonSupportDashboard() {
  const { theme } = useTheme();
  const colors = getGlamourColors(theme);
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [todayTickets, setTodayTickets] = useState<number | null>(null);

  const [showFilterField, setShowFilterField] = useState(false);
  const [timelineFilter, setTimelineFilter] = useState<TimelineFilter>('all');
  const [showCustomPopover, setShowCustomPopover] = useState(false);
  const [pendingCustomRange] = useState<[Date | null, Date | null]>([null, null]);
  const customPopoverRef = useRef<HTMLDivElement | null>(null);
  const [filterQuery, setFilterQuery] = useState('');
  const [filterField] = useState<string>('status');
  const [downloadMenuOpen, setDownloadMenuOpen] = useState(false);
  const downloadMenuRef = useRef<HTMLDivElement | null>(null);
  const [mobileDownloadMenuOpen, setMobileDownloadMenuOpen] = useState(false);
  const mobileDownloadMenuRef = useRef<HTMLDivElement | null>(null);
  const [reloadKey, setReloadKey] = useState(0);
  const [ticketSource, setTicketSource] = useState<'employee' | 'customer'>('employee');

  // Card hover utilities
  const cardGlow = useMemo(
    () => ({
      base: theme === "dark" ? "0 10px 35px rgba(0,0,0,0.55)" : "0 12px 30px rgba(15,23,42,0.12)",
      hover: theme === "dark" ? "0 25px 55px rgba(212,175,55,0.45)" : "0 25px 55px rgba(191,155,99,0.35)",
    }),
    [theme],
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
          theme === "dark" ? "rgba(212,175,55,0.15)" : "rgba(247,234,203,0.95)";
        element.style.borderColor =
          theme === "dark" ? "rgba(212,175,55,0.65)" : "rgba(191,155,99,0.65)";
      } else {
        element.style.background = element.dataset.originalBackground || "";
        element.style.borderColor = element.dataset.originalBorderColor || "";
      }
    },
    [cardGlow, theme],
  );

  // File upload functionality
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  // Click outside to close custom popover
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (showCustomPopover && customPopoverRef.current && !customPopoverRef.current.contains(event.target as Node)) {
        setShowCustomPopover(false);
      }
    }
    if (showCustomPopover) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showCustomPopover]);

  // Close download menus when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const target = event.target as Node;
      if (downloadMenuOpen && downloadMenuRef.current && !downloadMenuRef.current.contains(target)) {
        setDownloadMenuOpen(false);
      }
      if (mobileDownloadMenuOpen && mobileDownloadMenuRef.current && !mobileDownloadMenuRef.current.contains(target)) {
        setMobileDownloadMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [downloadMenuOpen, mobileDownloadMenuOpen]);

  useEffect(() => {
    const fetchTicketsData = async () => {
      setLoading(true);
      setError(null);
      try {
        const endpoint = ticketSource === 'employee'
          ? `${BACKEND_URL}/api/v1/helpdesk/employee-tickets`
          : `${BACKEND_URL}/api/v1/helpdesk/tickets`;

        const response = await fetch(endpoint, {
          headers: getAuthHeaders()
        });

        if (!response.ok) {
          throw new Error(`Failed to fetch tickets: ${response.status}`);
        }

        const data = await response.json();
        const rawTickets = Array.isArray(data) ? data : (data.tickets || []);

        // Map API response to our unified Ticket shape
        const mappedTickets = rawTickets.map((t: any) => ({
          ...t,
          status: (t.status || 'new').toLowerCase(),
          severity: (t.severity || t.priority || 'medium').toLowerCase(),
          created_at: t.created_at || t.createdAt || new Date().toISOString(),
          issue_type: t.issue_type || t.category || 'Other',
          source: ticketSource
        }));

        setTickets(mappedTickets);
      } catch (err: any) {
        console.error("Error fetching tickets:", err);
        setError("Failed to load tickets. Please try again.");
        setTickets([]);
      } finally {
        setLoading(false);
      }
    };

    fetchTicketsData();
  }, [ticketSource, reloadKey]);

  // Calculate today's tickets from actual data
  useEffect(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayCount = tickets.filter(t => {
      const ticketDate = new Date(t.created_at || t.createdAt || t.date || t.timestamp || '');
      ticketDate.setHours(0, 0, 0, 0);
      return ticketDate.getTime() === today.getTime();
    }).length;
    setTodayTickets(todayCount);
  }, [tickets]);

  function filterTicketsByTimeline(
    tickets: Ticket[],
    timeline: TimelineFilter,
    customRange: [Date | null, Date | null]
  ) {
    if (!timeline || timeline === "all") return tickets;
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    return tickets.filter((ticket: Ticket) => {
      const dateStr = ticket.created_at || ticket.createdAt || ticket.date || ticket.timestamp;
      if (!dateStr) return false;
      const ticketDate = new Date(dateStr);
      switch (timeline) {
        case "today":
          return ticketDate >= today;
        case "yesterday":
          return ticketDate >= yesterday && ticketDate < today;
        case "thisweek":
          const weekStart = new Date(today);
          weekStart.setDate(today.getDate() - today.getDay());
          return ticketDate >= weekStart;
        case "thismonth":
          const monthStart = new Date(today.getFullYear(), today.getMonth(), 1);
          return ticketDate >= monthStart;
        case "custom":
          if (customRange && customRange[0] && customRange[1]) {
            const startDate = new Date(customRange[0]);
            const endDate = new Date(customRange[1]);
            endDate.setHours(23, 59, 59, 999);
            return ticketDate >= startDate && ticketDate <= endDate;
          }
          return true;
        default:
          return true;
      }
    });
  }

  const filteredTickets = filterTicketsByTimeline(
    tickets.filter(ticket => {
      const query = filterQuery.trim().toLowerCase();
      if (!query) return true;
      switch ((filterField || 'type').toLowerCase()) {
        case 'type':
          return ((ticket.issue_type || ticket.type || '').toLowerCase().includes(query));
        case 'status':
          return ((ticket.status || '').toLowerCase().includes(query));
        case 'source':
          return ((ticket.source || '').toLowerCase().includes(query));
        default:
          return (
            ((ticket.issue_type || ticket.type || '').toLowerCase().includes(query)) ||
            ((ticket.status || '').toLowerCase().includes(query)) ||
            ((ticket.source || '').toLowerCase().includes(query))
          );
      }
    }),
    timelineFilter,
    pendingCustomRange
  );

  // Removed unused handleExport function

  const totalTickets = filteredTickets.length;
  const pendingTickets = filteredTickets.filter(t => (t.status || "").toLowerCase() === "pending").length;
  const solvedTickets = filteredTickets.filter(t => (t.status || "").toLowerCase() === "close").length;
  const newTickets = filteredTickets.filter(t => (t.status || "").toLowerCase() === "new").length;
  const highSeverityTickets = filteredTickets.filter(t => (t.severity || "").toLowerCase() === "high").length;

  const today = new Date();
  const last7Days: string[] = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    last7Days.push(d.toLocaleDateString("en-US", { month: "short", day: "numeric" }));
  }

  const statusList = ["new", "pending", "solved", "closed", "in progress"];
  const ticketsByDay: Record<string, Record<string, number>> = {};
  last7Days.forEach(day => {
    ticketsByDay[day] = {};
    statusList.forEach(status => {
      ticketsByDay[day][status] = 0;
    });
  });

  filteredTickets.forEach(t => {
    const dateStr = t.created_at || t.createdAt || t.date || t.timestamp;
    if (dateStr) {
      const d = new Date(dateStr);
      const key = d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
      const status = (t.status || "new").toLowerCase();
      if (ticketsByDay[key] && ticketsByDay[key][status] !== undefined) {
        ticketsByDay[key][status]++;
      }
    }
  });

  const statusCounts: Record<string, number> = {};
  filteredTickets.forEach(t => {
    const status = (t.status || "new").toLowerCase();
    statusCounts[status] = (statusCounts[status] || 0) + 1;
  });
  const statusPieLabels = Object.keys(statusCounts).map(s => s.charAt(0).toUpperCase() + s.slice(1));
  const statusPieSeries = Object.values(statusCounts);

  const typeCounts: Record<string, number> = {};
  filteredTickets.forEach(t => {
    const type = (t.issue_type || t.type || "Other").trim();
    typeCounts[type] = (typeCounts[type] || 0) + 1;
  });
  const typeBarData = Object.entries(typeCounts).map(([label, value], index) => {
    const colors = ["#D4AF37", "#F59E0B", "#10B981", "#8B5CF6", "#EF4444"];
    return { label, value, color: colors[index % colors.length] };
  });

  const severityCounts: Record<string, number> = {};
  filteredTickets.forEach(t => {
    const sev = (t.severity || "medium").toLowerCase();
    severityCounts[sev] = (severityCounts[sev] || 0) + 1;
  });
  const severityPieLabels = Object.keys(severityCounts).map(s => s.charAt(0).toUpperCase() + s.slice(1));
  const severityPieSeries = Object.values(severityCounts);

  const cardIcons = [
    <ListChecks key="total" className="w-7 h-7" style={{ color: colors.iconGold }} />,
    <Clock key="pending" className="w-7 h-7 text-yellow-500" />,
    <CheckCircle key="solved" className="w-7 h-7 text-green-500" />,
    <FilePlus key="new" className="w-7 h-7" style={{ color: colors.iconGold }} />,
    <Siren key="high" className="w-7 h-7 text-red-500" />,
  ];

  const cardData = [
    { label: "Total Tickets", value: totalTickets, icon: cardIcons[0], colorClass: "blue" },
    { label: "Today Tickets", value: todayTickets !== null ? todayTickets : newTickets, icon: cardIcons[3], colorClass: "green" },
    { label: "Pending Tickets", value: pendingTickets, icon: cardIcons[1], colorClass: "yellow" },
    { label: "Solved Tickets", value: solvedTickets, icon: cardIcons[2], colorClass: "purple" },
    { label: "High Severity Tickets", value: highSeverityTickets, icon: cardIcons[4], colorClass: "red" },
  ];

  const handleRefresh = () => setReloadKey(k => k + 1);

  // Upload functionality
  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file type
    const allowedTypes = ['.csv', '.xlsx', '.xls', '.json', '.txt', '.pdf', '.doc', '.docx'];
    const fileExtension = '.' + file.name.split('.').pop()?.toLowerCase();
    if (!allowedTypes.includes(fileExtension)) {
      alert('Please select a valid file type (CSV, XLSX, XLS, JSON, TXT, PDF, DOC, DOCX)');
      return;
    }

    // Validate file size (max 10MB)
    const maxSize = 10 * 1024 * 1024; // 10MB
    if (file.size > maxSize) {
      alert('File size must be less than 10MB');
      return;
    }

    setIsUploading(true);
    setUploadProgress(0);

    try {
      const formData = new FormData();
      formData.append('file', file);

      // Simulate progress updates
      const progressInterval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 90) {
            clearInterval(progressInterval);
            return prev;
          }
          return prev + 10;
        });
      }, 200);

      const response = await fetch(`${BACKEND_URL}/api/v1/helpdesk/upload`, {
        method: 'POST',
        body: formData,
        headers: {
          ...getAuthHeaders(),
        },
      });

      clearInterval(progressInterval);
      setUploadProgress(100);

      if (!response.ok) {
        throw new Error(`Upload failed: ${response.status} ${response.statusText}`);
      }

      const result = await response.json();
      console.log('Upload successful:', result);

      // Refresh the data
      window.location.reload();

    } catch (error) {
      console.error('Upload error:', error);
      alert(`Upload failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setIsUploading(false);
      setUploadProgress(0);
      // Reset file input
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="relative min-h-screen overflow-hidden" style={getBackgroundStyle(theme)}>
      <div className="relative z-10 w-full p-4 sm:p-6 lg:p-8 space-y-8">
        {/* Salon Support Dashboard Header */}
        <DashboardHeader
          title="Salon Support Dashboard"
          subtitle="Manage customer & staff tickets: wrong service, burns/cuts, delays, billing, product reactions, cleanliness, equipment issues"
          icon={() => (
            <svg className="w-6 h-6 sm:w-8 sm:h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20 6h-2l-2-2H8L6 6H4c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zM10 4h4v2h-4V4zm8 14H6V8h12v10z" />
            </svg>
          )}
          breadcrumbs={[
            { label: 'Home', href: '/Home' },
            { label: 'Salon Support' }
          ]}
          badges={["Ticket Management", "Support Analytics"]}
          meta={`${totalTickets} total tickets • ${ticketSource === 'employee' ? 'Staff' : 'Guest'} view`}
        />

        <div className="w-full max-w-7xl mx-auto space-y-8">
          <div className="mb-8">
            <DashboardTabsModern value={ticketSource === 'employee' ? 'employee' : 'customer'} onChange={val => setTicketSource(val as 'employee' | 'customer')} />
          </div>

          <div className="w-full mb-8">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200/60 dark:border-gray-700/60 p-6">
              <div className="flex flex-col lg:flex-row gap-4 items-center">
                <div className="flex-1 w-full lg:w-auto">
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                    </div>
                    <input
                      type="text"
                      value={filterQuery}
                      onChange={(e) => setFilterQuery(e.target.value)}
                      placeholder="Search tickets..."
                      className="w-full pl-12 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent transition-all duration-200 shadow-sm"
                    />
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setShowFilterField(!showFilterField)}
                    className="flex items-center gap-2 px-6 py-3 text-white rounded-xl shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 transition-all duration-300"
                    style={getGoldButton(theme, "primary")}
                    onMouseEnter={(e) => {
                      Object.assign(e.currentTarget.style, getGoldButton(theme, "primary"));
                    }}
                  >
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.707A1 1 0 013 7V4z" />
                    </svg>
                    <span className="font-medium">Filters</span>
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  <button
                    onClick={handleUploadClick}
                    disabled={isUploading}
                    className="flex items-center gap-2 px-6 py-3 disabled:bg-gray-400 disabled:cursor-not-allowed text-white rounded-xl shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 transition-all duration-300"
                    style={getGoldButton(theme, "primary")}
                  >
                    {isUploading ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span className="font-medium">Uploading... ({uploadProgress}%)</span>
                      </>
                    ) : (
                      <>
                        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                        </svg>
                        <span className="font-medium">Upload</span>
                      </>
                    )}
                  </button>

                  {/* Hidden file input */}
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".csv,.xlsx,.xls,.json,.txt,.pdf,.doc,.docx"
                    onChange={handleFileUpload}
                    className="hidden"
                  />

                  <button
                    onClick={handleRefresh}
                    className="flex items-center gap-2 px-6 py-3 text-white rounded-xl shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 transition-all duration-300"
                    style={getGoldButton(theme, "primary")}
                    onMouseEnter={(e) => {
                      Object.assign(e.currentTarget.style, getGoldButton(theme, "primary"));
                    }}
                  >
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                    <span className="font-medium">Refresh</span>
                  </button>
                </div>
              </div>

              {showFilterField && (
                <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                  <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300 whitespace-nowrap">
                      Timeline Filter:
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {['all', 'today', 'yesterday', 'thisweek', 'thismonth', 'lastweek', 'custom'].map((option) => {

                        return (
                          <button
                            key={option}
                            onClick={() => {
                              setTimelineFilter(option as TimelineFilter);
                              setShowCustomPopover(option === 'custom');
                            }}
                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${timelineFilter === option
                              ? 'text-white shadow'
                              : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                              }`}
                            style={timelineFilter === option ? getGoldButton(theme, "primary") : {}}
                          >
                            <span>{option.charAt(0).toUpperCase() + option.slice(1).replace(/([A-Z])/g, ' $1')}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {loading ? (
            <div className="text-center py-12">
              <Loader />
              <p className="mt-4 text-lg text-gray-500 dark:text-white">Loading dashboard data...</p>
            </div>
          ) : error ? (
            <div className="text-center text-red-600 py-12">{error}</div>
          ) : (
            <>
              {totalTickets > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 sm:gap-8 mb-8">
                  {cardData.map((card) => {
                    return (
                      <Link
                        href={ticketSource === 'employee' ? '/helpdesk-employee-ticket' : '/helpdesk-customer-ticket'}
                        key={card.label}
                        className="block"
                      >
                        <div
                          className="relative overflow-hidden rounded-3xl p-8 sm:p-10 border transition-all duration-300 min-h-[180px]"
                          onMouseEnter={(e) => handleCardHover(e.currentTarget, true)}
                          onMouseLeave={(e) => handleCardHover(e.currentTarget, false)}
                          style={{
                            ...(theme === "dark" ? getGlassCard(theme, "soft") : { background: "#FFFFFF" }),
                            borderColor: theme === "dark" ? colors.border : "rgba(191,155,99,0.25)",
                            boxShadow: cardGlow.base,
                          }}
                        >
                          <div className="flex items-center justify-between mb-6">
                            <div className="p-4 rounded-2xl bg-[#F5E6BE] dark:bg-[#D4AF37]/30">
                              {React.cloneElement(card.icon, { className: "w-8 h-8", style: { color: colors.iconGold } })}
                            </div>
                            <div className="text-right">
                              <div className="text-4xl sm:text-5xl font-bold" style={theme === "dark" ? { color: colors.text } : { color: "#1C1917" }}>
                                {card.value}
                              </div>
                              <div className="text-base sm:text-lg font-medium mt-1" style={theme === "dark" ? { color: colors.textMuted } : { color: "#6B6B6B" }}>
                                {card.label}
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm" style={theme === "dark" ? { color: colors.textLabel } : { color: "#6B6B6B" }}>All time</span>
                          </div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              ) : (
                <div className="bg-gradient-to-br from-white via-white to-gray-50/30 dark:from-gray-800 dark:via-gray-800 dark:to-gray-900/50 rounded-2xl shadow-xl border-0 p-12 mb-8 backdrop-blur-sm overflow-hidden relative">
                  <div className="relative z-10 text-center">
                    <div className="text-6xl mb-4">📊</div>
                    <div className="text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-200 bg-clip-text text-transparent mb-2">No Data Available</div>
                    <div className="text-gray-500 dark:text-gray-400">No tickets found matching your current filters.</div>
                  </div>
                </div>
              )}

              {totalTickets > 0 && (
                <div className="mt-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 rounded-lg bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/30 dark:to-orange-800/30">
                      <svg className="w-5 h-5 text-orange-600 dark:text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                      </svg>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-200 bg-clip-text text-transparent">
                      Ticket Analytics
                    </h3>
                  </div>

                  <div className="space-y-8">
                    <div className="bg-gradient-to-br from-white via-white to-gray-50/30 dark:from-gray-800 dark:via-gray-800 dark:to-gray-900/50 rounded-2xl p-6 shadow-xl border-0 overflow-hidden backdrop-blur-sm relative w-full">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-orange-500/10 to-red-500/10 rounded-full -translate-y-16 translate-x-16"></div>
                      <div className="absolute bottom-0 left-0 w-24 h-24 rounded-full translate-y-12 -translate-x-12" style={{ background: `radial-gradient(circle, ${GLAMOUR_COLORS.gold}1A 0%, transparent 70%)` }}></div>
                      <div className="relative z-10">
                        <div className="flex items-center gap-3 mb-6">
                          <div className="p-2 rounded-lg bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/30 dark:to-orange-800/30">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-orange-600 dark:text-orange-400">
                              <path d="M3 3v18h18"></path>
                              <path d="M18.7 8l-5.1 5.2-2.8-2.7L7 14.3"></path>
                            </svg>
                          </div>
                          <h3 className="text-lg sm:text-xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-200 bg-clip-text text-transparent">Tickets by Issue Type</h3>
                        </div>
                        <BarChartOne data={typeBarData} />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
                      <div className="bg-gradient-to-br from-white via-white to-gray-50/30 dark:from-gray-800 dark:via-gray-800 dark:to-gray-900/50 rounded-2xl p-6 shadow-xl border-0 overflow-hidden backdrop-blur-sm relative">
                        <div className="absolute top-0 right-0 w-32 h-32 rounded-full -translate-y-16 translate-x-16" style={{ background: `radial-gradient(circle, ${GLAMOUR_COLORS.gold}1A 0%, transparent 70%)` }}></div>
                        <div className="absolute bottom-0 left-0 w-24 h-24 rounded-full translate-y-12 -translate-x-12" style={{ background: `radial-gradient(circle, ${GLAMOUR_COLORS.gold}1A 0%, transparent 70%)` }}></div>
                        <div className="relative z-10">
                          <div className="flex items-center gap-3 mb-6">
                            <div
                              className="p-2 rounded-lg"
                              style={{
                                background: theme === "dark"
                                  ? "rgba(212,175,55,0.2)"
                                  : "rgba(212,175,55,0.15)",
                              }}
                            >
                              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" style={{ color: colors.iconGold }}>
                                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path>
                              </svg>
                            </div>
                            <h3 className="text-lg sm:text-xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-200 bg-clip-text text-transparent">Ticket Status Distribution</h3>
                          </div>
                          <div className="w-full h-full flex items-center justify-center p-4">
                            <div className="w-full max-w-[300px] sm:max-w-[350px] md:max-w-[400px] flex items-center justify-center">
                              <ReactApexChart
                                options={{
                                  labels: statusPieLabels,
                                  legend: { position: "bottom" },
                                  chart: { type: "pie" },
                                  plotOptions: {
                                    pie: {
                                      dataLabels: {
                                        offset: -15,
                                        minAngleToShowLabel: 10
                                      }
                                    }
                                  },
                                  dataLabels: {
                                    enabled: true,
                                    formatter: function (val: number) {
                                      return val > 10 ? val.toFixed(1) + '%' : '';
                                    },
                                    style: {
                                      fontSize: '12px',
                                      fontWeight: 'bold',
                                      colors: ['#fff']
                                    },
                                    dropShadow: {
                                      enabled: false
                                    }
                                  },
                                  responsive: [
                                    {
                                      breakpoint: 480,
                                      options: {
                                        chart: { width: 250 },
                                        legend: { position: "bottom", fontSize: "12px" }
                                      }
                                    },
                                    {
                                      breakpoint: 768,
                                      options: {
                                        chart: { width: 300 },
                                        legend: { position: "bottom", fontSize: "14px" }
                                      }
                                    }
                                  ],
                                }}
                                series={statusPieSeries}
                                type="pie"
                                width="100%"
                              />
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="bg-gradient-to-br from-white via-white to-gray-50/30 dark:from-gray-800 dark:via-gray-800 dark:to-gray-900/50 rounded-2xl p-6 shadow-xl border-0 overflow-hidden backdrop-blur-sm relative">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-red-500/10 to-pink-500/10 rounded-full -translate-y-16 translate-x-16"></div>
                        <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-br from-orange-500/10 to-red-500/10 rounded-full translate-y-12 -translate-x-12"></div>
                        <div className="relative z-10">
                          <div className="flex items-center gap-3 mb-6">
                            <div className="p-2 rounded-lg bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/30 dark:to-red-800/30">
                              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-red-600 dark:text-red-400">
                                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path>
                              </svg>
                            </div>
                            <h3 className="text-lg sm:text-xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-200 bg-clip-text text-transparent">Tickets by Severity</h3>
                          </div>
                          <div className="w-full h-full flex items-center justify-center p-4">
                            <div className="w-full max-w-[350px] sm:max-w-[350px] md:max-w-[400px] flex items-center justify-center">
                              <ReactApexChart
                                options={{
                                  labels: severityPieLabels,
                                  legend: { position: "bottom" },
                                  chart: { type: "pie" },
                                  plotOptions: {
                                    pie: {
                                      dataLabels: {
                                        offset: -15,
                                        minAngleToShowLabel: 10
                                      }
                                    }
                                  },
                                  dataLabels: {
                                    enabled: true,
                                    formatter: function (val: number) {
                                      return val > 10 ? val.toFixed(1) + '%' : '';
                                    },
                                    style: {
                                      fontSize: '12px',
                                      fontWeight: 'bold',
                                      colors: ['#fff']
                                    },
                                    dropShadow: {
                                      enabled: false
                                    }
                                  },
                                  responsive: [
                                    {
                                      breakpoint: 480,
                                      options: {
                                        chart: { width: 250 },
                                        legend: { position: "bottom", fontSize: "12px" }
                                      }
                                    },
                                    {
                                      breakpoint: 768,
                                      options: {
                                        chart: { width: 300 },
                                        legend: { position: "bottom", fontSize: "14px" }
                                      }
                                    }
                                  ],
                                }}
                                series={severityPieSeries}
                                type="pie"
                                width="100%"
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}

          {/* Demo: Submit Ticketing Approval Requests */}
          <div className="mt-8">
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
              <h2 className="text-xl font-semibold mb-6 text-gray-900 dark:text-white">
                Demo: Submit Ticketing Approval Requests
              </h2>
              <p className="text-sm mb-4 text-gray-600 dark:text-gray-400">
                Click these buttons to submit different types of ticketing approval requests to the centralized Admin Approval Center
              </p>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <button
                  onClick={() => {
                    TicketingApprovalService.submitComplaintResolution(
                      'TICK001', 'John Smith', 'Service Quality', 'Full refund and complimentary service provided'
                    );
                    toast.success('Complaint resolution submitted to Admin Approval Center');
                  }}
                  className="p-4 rounded-xl border-2 border-dashed border-green-300 hover:border-solid hover:shadow-md transition-all bg-green-50 dark:bg-green-900/20"
                >
                  <CheckCircle className="h-6 w-6 mb-2 mx-auto text-green-600" />
                  <p className="text-sm font-medium text-gray-900 dark:text-white">Submit Complaint Resolution</p>
                </button>

                <button
                  onClick={() => {
                    TicketingApprovalService.submitTicketRefund(
                      'TICK002', 'Sarah Johnson', 75, 'Product damaged during service'
                    );
                    toast.success('Ticket refund submitted to Admin Approval Center');
                  }}
                  className="p-4 rounded-xl border-2 border-dashed border-blue-300 hover:border-solid hover:shadow-md transition-all bg-blue-50 dark:bg-blue-900/20"
                >
                  <FilePlus className="h-6 w-6 mb-2 mx-auto text-blue-600" />
                  <p className="text-sm font-medium text-gray-900 dark:text-white">Submit Ticket Refund</p>
                </button>

                <button
                  onClick={() => {
                    TicketingApprovalService.submitStaffPenalty(
                      'EMP003', 'Mike Chen', 'Warning', 'Customer complaint about attitude', 'TICK003'
                    );
                    toast.success('Staff penalty submitted to Admin Approval Center');
                  }}
                  className="p-4 rounded-xl border-2 border-dashed border-orange-300 hover:border-solid hover:shadow-md transition-all bg-orange-50 dark:bg-orange-900/20"
                >
                  <Siren className="h-6 w-6 mb-2 mx-auto text-orange-600" />
                  <p className="text-sm font-medium text-gray-900 dark:text-white">Submit Staff Penalty</p>
                </button>

                <button
                  onClick={() => {
                    TicketingApprovalService.submitLegalMedicalEscalation(
                      'TICK004', 'Emergency Patient', 'Medical Emergency', 'Patient requires immediate medical attention - potential allergic reaction'
                    );
                    toast.success('Medical escalation submitted to Admin Approval Center');
                  }}
                  className="p-4 rounded-xl border-2 border-dashed border-red-300 hover:border-solid hover:shadow-md transition-all bg-red-50 dark:bg-red-900/20"
                >
                  <Siren className="h-6 w-6 mb-2 mx-auto text-red-600" />
                  <p className="text-sm font-medium text-gray-900 dark:text-white">Submit Medical Escalation</p>
                </button>
              </div>
              <p className="text-xs mt-4 text-center text-gray-500 dark:text-gray-400">
                All ticketing requests go to the centralized Admin Approval Center for unified control
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
