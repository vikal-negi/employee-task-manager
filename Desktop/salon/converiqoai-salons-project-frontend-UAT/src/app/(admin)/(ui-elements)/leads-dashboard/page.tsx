/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unused-vars */
/*
  Leads Dashboard Page
  - Displays lead statistics, charts, and filters
  - Fetches data from API endpoints and renders KPI cards, charts, and tables
*/
"use client";
import React, { useEffect, useMemo, useState, useCallback } from "react";
import ComponentCard from "@/components/common/ComponentCard";
import DashboardCard from "@/components/DashboardCard/DashboardCard";
import dynamic from "next/dynamic";
import Link from "next/link";
import { Users, PlusCircle, Clock, CheckCircle } from "lucide-react";
import PageHeader from "@/components/common/PageHeader";
import ActionBar from "@/components/header/actionbar";
import Loader from "@/components/Loader";
import DashboardHeader from "@/components/header/DashboardHeader";
import { useRouter } from "next/navigation";
import { useSourceOptions, SourceOptionsProvider } from "@/context/SourceOptionsContext";
import { useTheme } from "@/context/ThemeContext";
import { getGlamourColors, GLAMOUR_COLORS, getGlassCard, getBackgroundStyle } from "@/utils/glamourTheme";
import { DUMMY_LEADS, countLeadsOn } from "@/dummy-data/leads/leads-data";

// Dynamically import ApexCharts for Pie/Donut
const ReactApexChart = dynamic(() => import("react-apexcharts"), { ssr: false });

const BACKEND_URL = process.env.NEXT_PUBLIC_API_URL;
const API_URL = BACKEND_URL + "/api/v1/leads/";
const DAILY_COUNT_URL = BACKEND_URL + "/api/v1/leads/daily-count";

interface Lead {
  label: string;
  score: number;
  description: string;
  created_at: string;
  status?: string;
  lead_source?: string;
  source?: string;
  lead_score?: number | string | null;
  ats_score?: number | string | null;
  date?: string;
  "Date|time"?: string;
  Date?: string;
  createdAt?: string;
  // Added for proper lead type parsing
  lead_type?: string;
  lead_metadata?: unknown;
}

const LeadsDashboard = () => {
  const router = useRouter();
  const { theme } = useTheme();
  const colors = getGlamourColors(theme);
  const { sourceOptions } = useSourceOptions();
  const [leads, setLeads] = useState<Lead[]>([]);
  const [todaysLeadsCount, setTodaysLeadsCount] = useState<number>(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [timelineFilter, setTimelineFilter] = useState('all');
  const [showFilterField, setShowFilterField] = useState(false);
  const [showCustomPopover, setShowCustomPopover] = useState(false);
  const [pendingCustomRange, setPendingCustomRange] = useState<[Date | null, Date | null]>([null, null]);
  const customPopoverRef = React.useRef<HTMLDivElement | null>(null);
  // Shared ActionBar auxiliary state
  const [filterQuery, setFilterQuery] = useState("");
  const [filterField, setFilterField] = useState("");
  const [downloadMenuOpen, setDownloadMenuOpen] = useState(false);
  const [mobileDownloadMenuOpen, setMobileDownloadMenuOpen] = useState(false);
  const downloadMenuRef = React.useRef<HTMLDivElement | null>(null);
  const mobileDownloadMenuRef = React.useRef<HTMLDivElement | null>(null);
  // File upload functionality
  const fileInputRef = React.useRef<HTMLInputElement | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  // Interests filter (local to Interests card)
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [showHelp, setShowHelp] = useState(false);

  // Defer dynamic time to client to avoid hydration mismatch
  const [mounted, setMounted] = useState(false);
  const [metaTime, setMetaTime] = useState<string>("");
  useEffect(() => {
    setMounted(true);
    const update = () => setMetaTime(new Date().toLocaleTimeString(undefined, { hour12: false }));
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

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

  // Build date range query params based on selected timeline/custom range
  function getDateRangeParams(timeline: string, customRange: [Date | null, Date | null]) {
    const toYmd = (d: Date) => {
      const yyyy = d.getFullYear();
      const mm = String(d.getMonth() + 1).padStart(2, '0');
      const dd = String(d.getDate()).padStart(2, '0');
      return yyyy + "-" + mm + "-" + dd;
    };

    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    let start: Date | null = null;
    let end: Date | null = null;

    switch ((timeline || '').toLowerCase()) {
      case 'today':
        start = new Date(today);
        end = new Date(today);
        break;
      case 'yesterday': {
        const y = new Date(today);
        y.setDate(today.getDate() - 1);
        start = y;
        end = y;
        break;
      }
      case 'thisweek': {
        const weekStart = new Date(today);
        weekStart.setDate(today.getDate() - today.getDay());
        start = weekStart;
        end = new Date(today);
        break;
      }
      case 'thismonth': {
        const monthStart = new Date(today.getFullYear(), today.getMonth(), 1);
        start = monthStart;
        end = new Date(today);
        break;
      }
      case 'lastweek': {
        const lastWeekStart = new Date(today);
        lastWeekStart.setDate(today.getDate() - today.getDay() - 7);
        const lastWeekEnd = new Date(today);
        lastWeekEnd.setDate(today.getDate() - today.getDay() - 1);
        start = lastWeekStart;
        end = lastWeekEnd;
        break;
      }
      case 'lastmonth': {
        const lastMonthStart = new Date(today.getFullYear(), today.getMonth() - 1, 1);
        const lastMonthEnd = new Date(today.getFullYear(), today.getMonth(), 0);
        start = lastMonthStart;
        end = lastMonthEnd;
        break;
      }
      case 'custom': {
        if (customRange[0] && customRange[1]) {
          start = new Date(customRange[0]);
          end = new Date(customRange[1]);
        }
        break;
      }
      default:
        break;
    }

    if (start && end) {
      const params = new URLSearchParams();
      params.set('start_date', toYmd(start));
      params.set('end_date', toYmd(end));
      return params;
    }
    return null;
  }































































  // Ensure default shows all months together on mount
  useEffect(() => {
    setTimelineFilter('all');
    setPendingCustomRange([null, null]);
  }, []);

  // Source options are automatically fetched by the SourceOptionsProvider context

  // reloadToken allows external triggers (e.g., from CRM assign) to refetch
  const [reloadToken, setReloadToken] = useState<number>(0);















  useEffect(() => {
    async function fetchLeads() {
      setLoading(true);
      try {
        // Construct query parameters
        const params = new URLSearchParams();
        // If we have date filters, we could add them here, but typically we fetch all and filter client side
        // or the API supports filtering. The backend leads.py seems to return all.
        // Let's fetch all for now.

        console.log("Fetching leads from:", API_URL);
        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error(`Failed to fetch leads: ${response.status}`);
        }

        const data = await response.json();
        console.log("Leads API response:", data);

        // Ensure data is array
        const rawLeads = Array.isArray(data) ? data : (data.leads || []);

        // Map API response to Lead interface
        const leadsArray = rawLeads.map((item: any) => ({
          ...item,
          label: item.label || item.customer_name || item.name || "Unknown Lead",
          score: item.score || item.lead_score || 0,
          description: item.description || item.notes || item.interest || "",
          status: item.status || "new",
          source: item.source || item.lead_source || "manual",
          created_at: item.created_at || item.createdAt || new Date().toISOString()
        }));

        setLeads(leadsArray);
        setError(null);
      } catch (err) {
        console.error("Error fetching leads:", err);
        setError(err instanceof Error ? err.message : "Unknown error");
        // Fallback to dummy data for demo continuity if API fails completely
        console.warn("Falling back to dummy leads due to error");
        setLeads(DUMMY_LEADS);
      } finally {
        setLoading(false);
      }
    }

    fetchLeads();
  }, [timelineFilter, pendingCustomRange, reloadToken]);















  // Listen for global updates dispatched from other pages (e.g., CRM leads assign)
  useEffect(() => {
    const handler = () => setReloadToken(Date.now());
    try {
      window.addEventListener('leads-updated', handler);
    } catch { }
    return () => {
      try { window.removeEventListener('leads-updated', handler); } catch { }
    };
  }, []);

  // Calculate today's leads count from API data
  useEffect(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todaysLeads = leads.filter(lead => {
      const leadDate = new Date(lead.created_at);
      leadDate.setHours(0, 0, 0, 0);
      return leadDate.getTime() === today.getTime();
    });
    setTodaysLeadsCount(todaysLeads.length);
  }, [leads]);

  // File upload functionality
  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file type
    const allowedTypes = [
      'text/csv',
      'application/vnd.ms-excel',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'application/json'
    ];

    if (!allowedTypes.includes(file.type)) {
      alert('Please upload a valid file (CSV, Excel, or JSON)');
      return;
    }

    // Validate file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      alert('File size must be less than 10MB');
      return;
    }

    setIsUploading(true);
    setUploadProgress(0);

    try {
      const formData = new FormData();
      formData.append('file', file);

      // Simulate progress updates for UX while request is active
      const progressInterval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 90) {
            clearInterval(progressInterval);
            return prev;
          }
          return prev + 10;
        });
      }, 200);

      const response = await fetch(`${BACKEND_URL}/api/v1/leads-integration/upload-excel`, {
        method: 'POST',
        body: formData,
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('jwtToken') || localStorage.getItem('access_token') || localStorage.getItem('accessToken')}`,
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
      setReloadToken(Date.now());
      alert('File uploaded successfully!');
    } catch (error) {
      console.error('Upload error:', error);
      alert(`Upload failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setIsUploading(false);
      setUploadProgress(0);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  // Filtering logic
  function filterLeads(leads: Lead[], timeline: string, customRange: [Date | null, Date | null]) {
    let filtered = [...leads];
    if (timeline && timeline !== 'all') {
      const now = new Date();
      const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      const yesterday = new Date(today);
      yesterday.setDate(today.getDate() - 1);
      filtered = filtered.filter(lead => {
        const dateStr = lead.created_at || lead.date || lead.Date || lead["Date|time"] || lead.createdAt;
        if (!dateStr) return false;
        const leadDate = new Date(dateStr);
        switch (timeline) {
          case 'today':
            return leadDate >= today;
          case 'yesterday':
            return leadDate >= yesterday && leadDate < today;
          case 'thisweek':
            const weekStart = new Date(today);
            weekStart.setDate(today.getDate() - today.getDay());
            return leadDate >= weekStart;
          case 'thismonth':
            const monthStart = new Date(today.getFullYear(), today.getMonth(), 1);
            return leadDate >= monthStart;
          case 'lastweek':
            const lastWeekStart = new Date(today);
            lastWeekStart.setDate(today.getDate() - today.getDay() - 7);
            const lastWeekEnd = new Date(today);
            lastWeekEnd.setDate(today.getDate() - today.getDay());
            return leadDate >= lastWeekStart && leadDate < lastWeekEnd;
          case 'lastmonth':
            const lastMonthStart = new Date(today.getFullYear(), today.getMonth() - 1, 1);
            const lastMonthEnd = new Date(today.getFullYear(), today.getMonth(), 1);
            return leadDate >= lastMonthStart && leadDate < lastMonthEnd;
          case 'custom':
            if (customRange[0] && customRange[1]) {
              const startDate = new Date(customRange[0]);
              const endDate = new Date(customRange[1]);
              endDate.setHours(23, 59, 59, 999);
              return leadDate >= startDate && leadDate <= endDate;
            }
            return true;
          default:
            return true;
        }
      });
    }
    return filtered;
  }
  // Filtered leads based on status and timeline (memoized)
  const filteredLeads = useMemo(() => (
    filterLeads(leads, timelineFilter, pendingCustomRange)
  ), [leads, timelineFilter, pendingCustomRange]);






  // Metrics using filteredLeads
  const totalLeads = filteredLeads.length;
  const pendingLeads = filteredLeads.filter((l: Lead) => (l.status || "").toLowerCase() === "pending").length;
  const qualifiedLeads = filteredLeads.filter((l: Lead) => {
    const status = (l.status || "").toLowerCase();
    return status === "qualified";
  }).length;
  // Heatmap component function with improved responsiveness
  const LeadsHeatmap = ({ leads, hideLegend = false }: { leads: Lead[], hideLegend?: boolean }) => {
    const processHeatmapData = () => {
      if (!leads || leads.length === 0) return { sources: [], days: [], data: [], dateMap: {} };

      // Helper to normalize source strictly from API's `source` field with fallbacks
      const getLeadSource = (lead: Lead): string => {
        const src = (lead.source || lead.lead_source || lead.label || '').toString().trim();
        return src.length > 0 ? src : 'Unknown';
      };

      // Get unique sources from leads data, but filter by configured source options
      const leadSources = Array.from(new Set(leads.map(lead => getLeadSource(lead))))
        .filter(source => source && source !== 'Unknown');

      // Use configured source options as the base, but only show those that have leads
      const sources = sourceOptions.filter(source => leadSources.includes(source));

      // Note: heatmap no longer needs today's date reference

      // Process leads data: extract day and aggregate by source and day
      const leadData = leads.map(lead => {
        if (!lead.created_at) return null;

        // Convert lead date to IST
        const leadDate = new Date(lead.created_at);
        const istDate = new Date(leadDate.toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));
        const day = istDate.getDate();
        const source = getLeadSource(lead);
        const fullDate = istDate.toISOString().split('T')[0];

        return { day, source, fullDate };
      }).filter(Boolean);

      // Group by source and day, aggregate leads
      const aggregatedData: Record<string, Record<number, { count: number, dates: string[] }>> = {};

      leadData.forEach((item) => {
        if (!item) return;
        const { day, source, fullDate } = item;
        if (!aggregatedData[source]) {
          aggregatedData[source] = {};
        }
        if (!aggregatedData[source][day]) {
          aggregatedData[source][day] = { count: 0, dates: [] };
        }
        aggregatedData[source][day].count++;
        if (!aggregatedData[source][day].dates.includes(fullDate)) {
          aggregatedData[source][day].dates.push(fullDate);
        }
      });

      // Create day order: shift relative to today (today is rightmost)
      const days: number[] = Array.from({ length: 31 }, (_, i) => i + 1); // 1..31 ascending

      // Create data matrix
      const data: number[][] = [];
      const dateMap: Record<string, string[]> = {}; // For hover tooltips

      sources.forEach(source => {
        const sourceData: number[] = [];
        days.forEach(day => {
          const count = aggregatedData[source]?.[day]?.count || 0;
          sourceData.push(count);

          // Store dates for this day for hover
          const key = source + "-" + day;
          dateMap[key] = aggregatedData[source]?.[day]?.dates || [];
        });
        data.push(sourceData);
      });

      return { sources, days, data, dateMap };
    };
    const { sources, days, data, dateMap } = processHeatmapData();
    // Color intensity function
    const getColorIntensity = (value: number, maxValue: number) => {
      if (maxValue === 0) return 'bg-gray-100 dark:bg-gray-800';
      const intensity = value / maxValue;
      if (intensity === 0) return 'bg-gray-100 dark:bg-gray-800';
      if (intensity <= 0.25) return 'bg-[#F5E6BE] dark:bg-[#D4AF37]/30';
      if (intensity <= 0.5) return 'bg-[#F5E6BE]/80 dark:bg-[#D4AF37]/40';
      if (intensity <= 0.75) return 'bg-[#D4AF37]/60 dark:bg-[#D4AF37]/50';
      return 'bg-[#D4AF37] dark:bg-[#BF9B63]';
    };
    // Get max value for color scaling
    const maxValue = Math.max(...data.flat());
    if (loading) {
      return (
        <div className="flex items-center justify-center h-64 text-gray-500">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#D4AF37] mx-auto"></div>
            <p className="text-xs text-gray-400">Fetching data from API</p>
          </div>
        </div>
      );
    }
    if (error) {
      return (
        <div className="flex items-center justify-center h-64 text-gray-500">
          <div className="text-center">
            <svg className="mx-auto h-12 w-12 text-[#D4AF37]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
            <p className="mt-2 text-sm text-[#D4AF37]">Error loading data</p>
            <p className="text-xs text-gray-400">{error}</p>
          </div>
        </div>
      );
    }
    if (sources.length === 0 || days.length === 0) {
      return (
        <div className="flex items-center justify-center h-64 text-gray-500">
          <div className="text-center">
            <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2zm0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
            <p className="mt-2 text-sm">No data available</p>
            <p className="text-xs text-gray-400">No leads found for the selected criteria</p>
          </div>
        </div>
      );
    }
    return (
      <div className="w-full">
        {/* Enhanced responsive heatmap container */}
        <div className="w-full overflow-x-auto scrollbar-thin scrollbar-thumb-gray-300 dark:scrollbar-thumb-gray-600 scrollbar-track-gray-100 dark:scrollbar-track-800">
          <div className="min-w-fit mx-auto w-full" style={{ minWidth: `${Math.max(400, days.length * 36 + 280)}px` }}>
            {/* Enhanced header row with days */}
            <div className="flex mb-4">
              <div className="w-20 sm:w-24 md:w-28 lg:w-32 xl:w-36 flex-shrink-0"></div>
              <div className="flex gap-1">
                {days.map((day) => (
                  <div
                    key={day}
                    className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 lg:w-11 lg:h-11 xl:w-12 xl:h-12 flex items-center justify-center text-xs font-semibold relative text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600"
                    title={"Day " + day}
                  >
                    <span className="text-xs font-bold">{day}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Enhanced heatmap rows */}
            {sources.map((source, sourceIndex) => (
              <div key={source} className="flex items-center mb-2 group">
                {/* Enhanced source label */}
                <div className="w-20 sm:w-24 md:w-28 lg:w-32 xl:w-36 flex-shrink-0 pr-2 sm:pr-3">
                  <div className="bg-white dark:bg-gray-800 rounded-lg p-3 border border-gray-200 dark:border-gray-600 shadow-sm group-hover:shadow-md transition-shadow duration-200">
                    <div
                      className="text-xs sm:text-sm text-gray-700 dark:text-gray-300 font-semibold truncate"
                      title={source}
                      style={{
                        fontSize: source.length > 12 ? '10px' : source.length > 8 ? '11px' : '12px',
                        lineHeight: '1.3'
                      }}
                    >
                      {source.length > 15 ? `${source.substring(0, 12)}...` : source}
                    </div>
                  </div>
                </div>

                {/* Enhanced heatmap cells */}
                <div className="flex gap-1">
                  {days.map((day, dayIndex) => {
                    const count = data[sourceIndex][dayIndex];
                    const key = source + "-" + day;
                    const dates = dateMap[key] || [];
                    const datesText = dates.length > 0 ? dates.join(', ') : 'No specific dates';

                    return (
                      <div
                        key={source + "-" + day}
                        className={`w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 lg:w-11 lg:h-11 xl:w-12 xl:h-12 border border-gray-200 dark:border-gray-600 rounded-lg ${getColorIntensity(count, maxValue)} transition-all duration-300 hover:scale-110 hover:z-10 cursor-pointer relative group/cell shadow-sm hover:shadow-lg`}
                        title={`${source}: ${count} leads on day ${day}${dates.length > 0 ? ` (${datesText})` : ''}`}
                      >
                        {/* Enhanced hover tooltip */}
                        <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-gray-900 dark:bg-gray-700 text-white text-xs px-2 py-1 rounded-lg opacity-0 group-hover/cell:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-20">
                          {count} leads
                          <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900 dark:border-t-gray-700"></div>
                        </div>

                        {/* Count indicator for non-zero values */}
                        {count > 0 && (
                          <div className="absolute inset-0 flex items-center justify-center">
                            <span className="text-xs font-bold text-white drop-shadow-sm">
                              {count > 9 ? '9+' : count}
                            </span>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* Enhanced Legend */}
        {!hideLegend && (
          <div className="mt-8 bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0">
              <div className="flex items-center space-x-4">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Intensity Scale:</span>
                <div className="flex items-center space-x-2">
                  <span className="text-xs text-gray-500 dark:text-gray-400">Less</span>
                  <div className="flex space-x-1">
                    <div className="w-4 h-4 bg-gray-100 dark:bg-gray-700 rounded border border-gray-300 dark:border-gray-600"></div>
                    <div className="w-4 h-4 bg-[#F5E6BE] dark:bg-[#D4AF37]/30 rounded border border-gray-300 dark:border-gray-600"></div>
                    <div className="w-4 h-4 bg-[#F5E6BE]/80 dark:bg-[#D4AF37]/40 rounded border border-gray-300 dark:border-gray-600"></div>
                    <div className="w-4 h-4 bg-[#D4AF37]/60 dark:bg-[#D4AF37]/50 rounded border border-gray-300 dark:border-gray-600"></div>
                    <div className="w-4 h-4 bg-[#D4AF37] dark:bg-[#BF9B63] rounded border border-gray-300 dark:border-gray-600"></div>
                  </div>
                  <span className="text-xs text-gray-500 dark:text-gray-400">More</span>
                </div>
              </div>
              <div className="text-xs text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-700 px-3 py-1 rounded-full">
                Lead activity by source and date
              </div>
            </div>
          </div>
        )}

        {/* Enhanced Summary Stats */}
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8">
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
                <svg className="w-8 h-8 text-[#D4AF37] dark:text-[#F5E6BE]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </div>
              <div className="text-right">
                <div className="text-4xl sm:text-5xl font-bold" style={theme === "dark" ? { color: colors.text } : { color: "#1C1917" }}>
                  {sources.length}
                </div>
                <div className="text-base sm:text-lg font-medium mt-1" style={theme === "dark" ? { color: colors.textMuted } : { color: "#6B6B6B" }}>
                  Sources
                </div>
              </div>
            </div>
          </div>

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
                <svg className="w-8 h-8 text-[#D4AF37] dark:text-[#F5E6BE]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <div className="text-right">
                <div className="text-4xl sm:text-5xl font-bold" style={theme === "dark" ? { color: colors.text } : { color: "#1C1917" }}>
                  {days.length}
                </div>
                <div className="text-base sm:text-lg font-medium mt-1" style={theme === "dark" ? { color: colors.textMuted } : { color: "#6B6B6B" }}>
                  Days
                </div>
              </div>
            </div>
          </div>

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
                <svg className="w-8 h-8 text-[#D4AF37] dark:text-[#F5E6BE]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <div className="text-right">
                <div className="text-4xl sm:text-5xl font-bold" style={theme === "dark" ? { color: colors.text } : { color: "#1C1917" }}>
                  {maxValue}
                </div>
                <div className="text-base sm:text-lg font-medium mt-1" style={theme === "dark" ? { color: colors.textMuted } : { color: "#6B6B6B" }}>
                  Max/Day
                </div>
              </div>
            </div>
          </div>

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
                <svg className="w-8 h-8 text-[#D4AF37] dark:text-[#F5E6BE]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <div className="text-right">
                <div className="text-4xl sm:text-5xl font-bold" style={theme === "dark" ? { color: colors.text } : { color: "#1C1917" }}>
                  {leads.length}
                </div>
                <div className="text-base sm:text-lg font-medium mt-1" style={theme === "dark" ? { color: colors.textMuted } : { color: "#6B6B6B" }}>
                  Total Leads
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Enhanced Source Breakdown */}
        <div className="mt-8 w-full">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 bg-[#D4AF37] rounded-lg flex items-center justify-center">
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <h4 className="text-lg font-bold text-gray-900 dark:text-white">Leads by Source</h4>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3 w-full">
            {sourceOptions.map((source) => {
              const sourceTotal = leads.filter(lead =>
                (lead.source || lead.lead_source || 'Unknown') === source
              ).length;
              const sourcePercentage = leads.length > 0 ? ((sourceTotal / leads.length) * 100).toFixed(1) : '0.0';

              return (
                <div key={source} className="group bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700 hover:border-[#D4AF37] dark:hover:border-[#BF9B63] hover:shadow-lg transition-all duration-300">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full" style={{ background: GLAMOUR_COLORS.gold }}></div>
                      <span className="text-sm font-semibold text-gray-900 dark:text-white truncate" title={source}>
                        {source.length > 20 ? `${source.substring(0, 17)}...` : source}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-2xl font-bold text-[#D4AF37] dark:text-[#F5E6BE]">
                        {sourceTotal}
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">
                        {sourcePercentage}% of total
                      </div>
                    </div>

                    <div className="w-12 h-12 bg-[#F5E6BE]/50 dark:bg-[#D4AF37]/20 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <svg className="w-6 h-6" style={{ color: colors.iconGold }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                      </svg>
                    </div>
                  </div>

                  {/* Progress bar */}
                  <div className="mt-3 w-full bg-gray-100 dark:bg-gray-700 rounded-full h-2">
                    <div
                      className="h-2 rounded-full transition-all duration-500"
                      style={{ background: GLAMOUR_COLORS.gold, width: `${sourcePercentage}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  };
  // Pie Chart: Leads by Type (aligned with CRM Leads)
  const leadTypeCounts: Record<string, number> = {};












  // Robustly extract lead_type from various shapes (same logic as CRM Leads usage)
  const extractLeadType = (l: Lead): string | undefined => {
    // direct fields
    const direct = (l as any)?.lead_type ?? (l as any)?.leadType ?? (l as any)?.['Lead Type'];
    if (typeof direct === 'string' && direct.trim()) return direct;







    // metadata as JSON string or object
    const metaRaw = (l as any)?.lead_metadata ?? (l as any)?.metadata;
    if (metaRaw) {
      try {
        const meta = typeof metaRaw === 'string' ? JSON.parse(metaRaw) : metaRaw;
        const mt = meta?.lead_type ?? meta?.leadType ?? meta?.['Lead Type'];
        if (typeof mt === 'string' && mt.trim()) return mt;
      } catch {
        // ignore
      }
    }
    // sometimes Excel headers come through directly on the object
    const excelLike = (l as any)?.['Lead type'] ?? (l as any)?.['lead type'];
    if (typeof excelLike === 'string' && excelLike.trim()) return excelLike;







    return undefined;
  };




  // Count leads by exact lead_type value (top-level or metadata), fallback to 'Unspecified'
  filteredLeads.forEach((l: Lead) => {
    const raw = extractLeadType(l);
    const key = (raw && raw.toString().trim()) ? raw.toString().trim() : 'Unspecified';
    leadTypeCounts[key] = (leadTypeCounts[key] || 0) + 1;
  });







  const pieLabels = Object.keys(leadTypeCounts).filter((k) => leadTypeCounts[k] > 0);
  const pieSeries = pieLabels.map((label) => leadTypeCounts[label]);

  // Debug: Log categorization summary
  console.log('Lead Type Categorization Summary:', leadTypeCounts);
  console.log('Total leads processed:', filteredLeads.length);
  // Donut Chart: Lead Status breakdown
  const statusCounts: Record<string, number> = {};
  filteredLeads.forEach((l: Lead) => {
    let status = "Unknown";
    if (l.status) {
      status = l.status.toString().trim();
    }

    const statusLower = status.toLowerCase();
    if (statusLower === "new" || statusLower === "pending" || statusLower === "closed" || statusLower === "close" ||
      statusLower === "qualified" || statusLower === "disqualified" || statusLower === "converted") {
      status = status.charAt(0).toUpperCase() + status.slice(1).toLowerCase();
    } else {
      status = status.charAt(0).toUpperCase() + status.slice(1).toLowerCase();
    }

    statusCounts[status] = (statusCounts[status] || 0) + 1;
  });
  const donutLabels = Object.keys(statusCounts);
  const donutSeries = Object.values(statusCounts);



  // Interests extraction and aggregation
  const normalizeInterest = (v: unknown): string[] => {
    if (v == null) return [];
    if (Array.isArray(v)) {
      return v
        .map((x) => (typeof x === 'string' ? x : (x as any)?.name || ''))
        .filter(Boolean)
        .map((s) => s.toString().trim())
        .filter((s) => s.length > 0);
    }
    const s = String(v);
    if (!s.trim()) return [];
    // split common delimiters
    return s
      .split(/[,|/;]+/)
      .map((x) => x.trim())
      .filter((x) => x.length > 0);
  };



  const extractInterests = (l: any): string[] => {
    // direct fields first
    const directKeys = ['interests', 'interest', 'tags', 'category', 'categories', 'property_type'];
    for (const key of directKeys) {
      if (l && l[key] != null) {
        const vals = normalizeInterest(l[key]);
        if (vals.length) return vals;
      }
    }
    // excel-like headers
    const excelKeys = ['Interest', 'Interests', 'Tags', 'Category', 'Categories', 'Property Type'];
    for (const key of excelKeys) {
      if (l && l[key] != null) {
        const vals = normalizeInterest(l[key]);
        if (vals.length) return vals;
      }
    }
    // metadata
    const metaRaw = (l as any)?.lead_metadata ?? (l as any)?.metadata;
    if (metaRaw) {
      try {
        const meta = typeof metaRaw === 'string' ? JSON.parse(metaRaw) : metaRaw;
        for (const key of [...directKeys, ...excelKeys, 'preferences', 'prefs']) {
          const v = meta?.[key];
          const vals = normalizeInterest(v);
          if (vals.length) return vals;
        }
        // nested preferences.common_interests etc.
        const nested = meta?.preferences || meta?.prefs;
        if (nested) {
          for (const k of Object.keys(nested)) {
            const vals = normalizeInterest(nested[k]);
            if (vals.length) return vals;
          }
        }
      } catch { }
    }
    return [];
  };



  const interestCounts: Record<string, number> = {};
  filteredLeads.forEach((l: Lead) => {
    const ints = extractInterests(l);
    if (!ints || ints.length === 0) {
      interestCounts['Unspecified'] = (interestCounts['Unspecified'] || 0) + 1;
      return;
    }
    ints.forEach((i) => {
      const key = i.trim();
      if (!key) return;
      interestCounts[key] = (interestCounts[key] || 0) + 1;
    });
  });
  const interestLabels = Object.keys(interestCounts);
  const interestSeries = interestLabels.map((label) => interestCounts[label]);
  const sortedInterests = Object.entries(interestCounts).sort((a, b) => b[1] - a[1]);















  // Agent-wise counts (from top-level agent or metadata.agent)
  const agentCounts: Record<string, number> = {};
  filteredLeads.forEach((l: any) => {
    let agent = '';
    try {
      agent = (l.agent as string) || '';
      if (!agent) {
        const metaRaw = (l as any)?.lead_metadata;
        if (metaRaw) {
          const meta = typeof metaRaw === 'string' ? JSON.parse(metaRaw) : metaRaw;
          agent = (meta?.agent as string) || '';
        }
      }
    } catch { }
    const key = agent && agent.trim() ? agent.trim() : 'Unassigned';
    agentCounts[key] = (agentCounts[key] || 0) + 1;
  });
  const totalAgentLeads = Object.values(agentCounts).reduce((a, b) => a + b, 0) || 1;
  const sortedAgents = Object.entries(agentCounts)
    .sort((a, b) => b[1] - a[1]);
  return (
    <div className="relative min-h-screen overflow-hidden" style={getBackgroundStyle(theme)}>
      <div className="relative z-10 w-full p-4 sm:p-6 lg:p-8 space-y-8">
        {/* Professional Header */}
        <DashboardHeader
          title="Salon Enquiry Analytics"
          subtitle="Analyze haircut, makeup, grooming & bridal enquiries by service type, stylist, gender, budget, and conversion metrics"
          icon={() => (
            <svg className="w-6 h-6 sm:w-8 sm:h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20 6h-2l-2-2H8L6 6H4c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zM10 4h4v2h-4V4zm8 14H6V8h12v10z" />
            </svg>
          )}
          breadcrumbs={[{ label: 'Home', href: '/Home' }, { label: 'Leads Dashboard' }]}
          badges={["Lead Studio", "Funnel View"]}
          meta={mounted ? `${totalLeads} total leads • Last updated ${metaTime}` : `${totalLeads} total leads`}
          size="lg"
        />

        <div className="w-full min-h-screen flex flex-col">
          <div className="w-full flex-1 space-y-8">
            {/* Enhanced Filter Bar */}
            <div className="w-full mb-4 sm:mb-8">
              <div className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl shadow-lg border border-gray-200/60 dark:border-gray-700/60 p-3 sm:p-6">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 sm:gap-4">
                  {/* Left side - Search and Filters */}
                  <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 flex-1">
                    {/* Search Input */}
                    <div className="relative flex-1 max-w-md">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <svg className="h-4 w-4 sm:h-5 sm:w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                      </div>
                      <input
                        type="text"
                        placeholder="Search leads..."
                        value={filterQuery}
                        onChange={(e) => setFilterQuery(e.target.value)}
                        className="w-full pl-9 sm:pl-10 pr-3 sm:pr-4 py-2 sm:py-3 border border-gray-200 dark:border-gray-600 rounded-lg sm:rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent transition-all duration-200 text-sm sm:text-base"
                      />
                    </div>

                    {/* Filter Dropdown */}
                    <div className="relative">
                      <button
                        onClick={() => setShowFilterField(!showFilterField)}
                        className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 sm:py-3 bg-gradient-to-r from-[#D4AF37] to-[#BF9B63] hover:from-[#BF9B63] hover:to-[#D4AF37] text-white rounded-lg sm:rounded-xl shadow-lg hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:ring-offset-2 transition-all duration-300 font-medium text-sm sm:text-base"
                      >
                        <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.207A1 1 0 013 6.5V4z" />
                        </svg>
                        <span className="hidden sm:inline">Filters</span>
                        <span className="sm:hidden">Filter</span>
                        <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </button>
                    </div>

                    {/* Timeline Filter */}
                    <div className="relative">
                      <select
                        value={timelineFilter}
                        onChange={(e) => {
                          setTimelineFilter(e.target.value);
                          setShowCustomPopover(e.target.value === 'custom');
                        }}
                        className="appearance-none bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg sm:rounded-xl px-3 sm:px-4 py-2 sm:py-3 pr-6 sm:pr-8 text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent transition-all duration-200 font-medium cursor-pointer text-sm sm:text-base"
                      >
                        <option value="all">All Time</option>
                        <option value="today">Today</option>
                        <option value="yesterday">Yesterday</option>
                        <option value="thisweek">This Week</option>
                        <option value="thismonth">This Month</option>
                        <option value="lastweek">Last Week</option>
                        <option value="lastmonth">Last Month</option>
                        <option value="custom">Custom Range</option>
                      </select>
                      <div className="absolute inset-y-0 right-0 flex items-center pr-2 sm:pr-3 pointer-events-none">
                        <svg className="w-3 h-3 sm:w-4 sm:h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  {/* Right side - Action Buttons */}
                  <div className="flex items-center gap-2 sm:gap-3">
                    {/* Upload Button */}
                    <button
                      onClick={handleUploadClick}
                      disabled={isUploading}
                      className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 sm:py-3 bg-gradient-to-r from-[#D4AF37] to-[#BF9B63] hover:from-[#BF9B63] hover:to-[#D4AF37] disabled:bg-gray-400 disabled:cursor-not-allowed text-white rounded-lg sm:rounded-xl shadow-lg hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:ring-offset-2 transition-all duration-300 hover:-translate-y-0.5 disabled:hover:translate-y-0 disabled:hover:shadow-none text-sm sm:text-base"
                    >
                      {isUploading ? (
                        <>
                          <div className="w-4 h-4 sm:w-5 sm:h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          <span className="hidden sm:inline">Uploading... ({uploadProgress}%)</span>
                          <span className="sm:hidden">Uploading</span>
                        </>
                      ) : (
                        <>
                          <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                          </svg>
                          <span className="hidden sm:inline">Upload</span>
                        </>
                      )}
                    </button>

                    {/* Hidden file input */}
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".csv,.xlsx,.xls,.json"
                      onChange={handleFileUpload}
                      className="hidden"
                    />

                    {/* Refresh Button */}
                    <button className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 sm:py-3 bg-gradient-to-r from-[#D4AF37] to-[#BF9B63] hover:from-[#BF9B63] hover:to-[#D4AF37] text-white rounded-lg sm:rounded-xl shadow-lg hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:ring-offset-2 transition-all duration-300 hover:-translate-y-0.5 text-sm sm:text-base">
                      <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                      </svg>
                      <span className="hidden sm:inline">Refresh</span>
                    </button>
                  </div>
                </div>

                {/* Advanced Filters Panel */}
                {showFilterField && (
                  <div className="mt-4 sm:mt-6 pt-4 sm:pt-6 border-t border-gray-200 dark:border-gray-700">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Lead Source</label>
                        <select className="w-full px-3 py-2 border border-gray-200 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#D4AF37]">
                          <option value="">All Sources</option>
                          <option value="website">Website</option>
                          <option value="social">Social Media</option>
                          <option value="email">Email</option>
                          <option value="referral">Referral</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Lead Status</label>
                        <select className="w-full px-3 py-2 border border-gray-200 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#D4AF37]">
                          <option value="">All Statuses</option>
                          <option value="new">New</option>
                          <option value="pending">Pending</option>
                          <option value="qualified">Qualified</option>
                          <option value="closed">Closed</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Lead Score</label>
                        <select className="w-full px-3 py-2 border border-gray-200 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#D4AF37]">
                          <option value="">All Scores</option>
                          <option value="high">High (80-100)</option>
                          <option value="medium">Medium (50-79)</option>
                          <option value="low">Low (0-49)</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Assigned Agent</label>
                        <select className="w-full px-3 py-2 border border-gray-200 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#D4AF37]">
                          <option value="">All Agents</option>
                          <option value="unassigned">Unassigned</option>
                          <option value="john">John Doe</option>
                          <option value="jane">Jane Smith</option>
                        </select>
                      </div>
                    </div>
                    <div className="mt-4 flex justify-end gap-3">
                      <button
                        onClick={() => setShowFilterField(false)}
                        className="px-4 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 transition-colors duration-200"
                      >
                        Cancel
                      </button>
                      <button className="px-6 py-2 bg-gradient-to-r from-[#D4AF37] to-[#BF9B63] hover:from-[#BF9B63] hover:to-[#D4AF37] text-white rounded-lg font-medium shadow-lg hover:shadow-xl transition-all duration-300">
                        Apply Filters
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
            {loading ? (
              <div className="text-center py-10">
                <Loader />
                <p className="mt-4 text-gray-500 dark:text-white">Loading leads...</p>
              </div>
            ) : error ? (
              <div className="text-center py-10 text-[#D4AF37]">{error}</div>
            ) : (
              <>
                {/* Enhanced Summary Cards */}
                {totalLeads > 0 ? (
                  <>
                    {/* Mobile: 2x2 grid */}
                    <div className="sm:hidden mb-4 grid grid-cols-2 gap-2 w-full">
                      <Link href="/crm-leads" className="block group">
                        <div className="group relative overflow-hidden bg-white dark:bg-gray-800 border border-gray-200/60 dark:border-gray-700/60 rounded-2xl p-4 shadow-lg hover:shadow-2xl hover:shadow-[#D4AF37]/10 transition-all duration-500 hover:-translate-y-2 cursor-pointer min-h-[120px]">
                          {/* Professional gradient overlay */}
                          <div className="absolute inset-0 bg-gradient-to-br from-[#F5E6BE]/50 to-[#F5E6BE]/30 dark:from-[#D4AF37]/10 dark:to-[#BF9B63]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                          {/* Animated background pattern */}
                          <div className="absolute inset-0 opacity-5 group-hover:opacity-10 transition-opacity duration-500">
                            <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/20 to-[#BF9B63]/20 rounded-2xl"></div>
                          </div>

                          {/* Card content */}
                          <div className="relative z-10 flex flex-col items-center justify-center text-center h-full">
                            <div className="flex items-start justify-between mb-3 w-full">
                              <div className="relative">
                                <div className="w-10 h-10 bg-gradient-to-br from-[#D4AF37] to-[#BF9B63] rounded-xl flex items-center justify-center shadow-lg shadow-[#D4AF37]/25 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M16 4c0-1.11.89-2 2-2s2 .89 2 2-.89 2-2 2-2-.89-2-2zm4 18v-6h2.5l-2.54-7.63A1.5 1.5 0 0 0 18.54 8H17c-.8 0-1.54.37-2.01.99L14 10.5c-.47-.62-1.21-.99-2.01-.99H9.46c-.8 0-1.54.37-2.01.99L6 10.5c-.47-.62-1.21-.99-2.01-.99H2.46c-.8 0-1.54.37-2.01.99L0 10.5v7.5h2v6h4v-6h2v6h4v-6h2v6h4zM12.5 11.5c.83 0 1.5-.67 1.5-1.5s-.67-1.5-1.5-1.5S11 9.17 11 10s.67 1.5 1.5 1.5z" />
                                  </svg>
                                </div>
                                {/* Glow effect */}
                                <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/30 to-[#BF9B63]/30 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
                              </div>
                            </div>

                            <div className="text-center">
                              <div className="flex items-center gap-2 mb-1">
                                <span className="text-2xl font-bold text-gray-900 dark:text-white group-hover:text-[#D4AF37] dark:group-hover:text-[#F5E6BE] transition-colors duration-300">
                                  {totalLeads.toLocaleString()}
                                </span>
                              </div>
                              <p className="text-gray-500 dark:text-gray-400 text-xs font-medium">Total Leads</p>
                            </div>
                          </div>
                        </div>
                      </Link>
                      <Link href="/crm-leads" className="block group">
                        <div className="group relative overflow-hidden bg-white dark:bg-gray-800 border border-gray-200/60 dark:border-gray-700/60 rounded-3xl p-6 shadow-lg hover:shadow-2xl hover:shadow-[#D4AF37]/10 transition-all duration-500 hover:-translate-y-2 cursor-pointer min-h-[140px]">
                          {/* Professional gradient overlay */}
                          <div className="absolute inset-0 bg-[#F5E6BE]/50 dark:bg-[#D4AF37]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                          {/* Animated background pattern */}
                          <div className="absolute inset-0 opacity-5 group-hover:opacity-10 transition-opacity duration-500">
                            <div className="absolute inset-0 bg-[#D4AF37]/20 rounded-3xl"></div>
                          </div>

                          {/* Card content */}
                          <div className="relative z-10 flex flex-col items-center justify-center text-center h-full">
                            <div className="flex items-start justify-between mb-4 w-full">
                              <div className="relative">
                                <div className="w-12 h-12 bg-[#D4AF37] rounded-2xl flex items-center justify-center shadow-lg shadow-[#D4AF37]/25 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" />
                                  </svg>
                                </div>
                                {/* Glow effect */}
                                <div className="absolute inset-0 bg-[#D4AF37]/30 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
                              </div>
                            </div>

                            <div className="text-center">
                              <div className="flex items-center gap-2 mb-1">
                                <span className="text-3xl font-bold text-gray-900 dark:text-white group-hover:text-[#D4AF37] dark:group-hover:text-[#F5E6BE] transition-colors duration-300">
                                  {todaysLeadsCount.toLocaleString()}
                                </span>
                              </div>
                              <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">Today&apos;s Leads</p>
                            </div>
                          </div>
                        </div>
                      </Link>
                      <Link href="/crm-leads" className="block group">
                        <div className="group relative overflow-hidden bg-white dark:bg-gray-800 border border-gray-200/60 dark:border-gray-700/60 rounded-3xl p-6 shadow-lg hover:shadow-2xl hover:shadow-[#D4AF37]/10 transition-all duration-500 hover:-translate-y-2 cursor-pointer min-h-[140px]">
                          {/* Professional gradient overlay */}
                          <div className="absolute inset-0 bg-[#F5E6BE]/50 dark:bg-[#D4AF37]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                          {/* Animated background pattern */}
                          <div className="absolute inset-0 opacity-5 group-hover:opacity-10 transition-opacity duration-500">
                            <div className="absolute inset-0 bg-[#D4AF37]/20 rounded-3xl"></div>
                          </div>

                          {/* Card content */}
                          <div className="relative z-10 flex flex-col items-center justify-center text-center h-full">
                            <div className="flex items-start justify-between mb-4 w-full">
                              <div className="relative">
                                <div className="w-12 h-12 bg-[#D4AF37] rounded-2xl flex items-center justify-center shadow-lg shadow-[#D4AF37]/25 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z" />
                                    <path d="M12.5 7H11v6l5.25 3.15.75-1.23-4.5-2.67z" />
                                  </svg>
                                </div>
                                {/* Glow effect */}
                                <div className="absolute inset-0 bg-[#D4AF37]/30 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
                              </div>
                            </div>

                            <div className="text-center">
                              <div className="flex items-center gap-2 mb-1">
                                <span className="text-3xl font-bold text-gray-900 dark:text-white group-hover:text-[#D4AF37] dark:group-hover:text-[#F5E6BE] transition-colors duration-300">
                                  {pendingLeads.toLocaleString()}
                                </span>
                              </div>
                              <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">Pending Leads</p>
                            </div>
                          </div>
                        </div>
                      </Link>
                      <Link href="/crm-leads" className="block group">
                        <div className="group relative overflow-hidden bg-white dark:bg-gray-800 border border-gray-200/60 dark:border-gray-700/60 rounded-3xl p-6 shadow-lg hover:shadow-2xl hover:shadow-[#D4AF37]/10 transition-all duration-500 hover:-translate-y-2 cursor-pointer min-h-[140px]">
                          {/* Professional gradient overlay */}
                          <div className="absolute inset-0 bg-[#F5E6BE]/50 dark:bg-[#D4AF37]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                          {/* Animated background pattern */}
                          <div className="absolute inset-0 opacity-5 group-hover:opacity-10 transition-opacity duration-500">
                            <div className="absolute inset-0 bg-[#D4AF37]/20 rounded-3xl"></div>
                          </div>

                          {/* Card content */}
                          <div className="relative z-10 flex flex-col items-center justify-center text-center h-full">
                            <div className="flex items-start justify-between mb-4 w-full">
                              <div className="relative">
                                <div className="w-12 h-12 bg-[#D4AF37] rounded-2xl flex items-center justify-center shadow-lg shadow-[#D4AF37]/25 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                                  </svg>
                                </div>
                                {/* Glow effect */}
                                <div className="absolute inset-0 bg-[#D4AF37]/30 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
                              </div>
                            </div>

                            <div className="text-center">
                              <div className="flex items-center gap-2 mb-1">
                                <span className="text-3xl font-bold text-gray-900 dark:text-white group-hover:text-[#D4AF37] dark:group-hover:text-[#F5E6BE] transition-colors duration-300">
                                  {qualifiedLeads.toLocaleString()}
                                </span>
                              </div>
                              <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">Qualified Leads</p>
                            </div>
                          </div>
                        </div>
                      </Link>
                    </div>

                    {/* Enhanced Tablet: 2x2 grid */}
                    <div className="hidden sm:grid md:hidden mb-4 sm:mb-6 grid grid-cols-2 gap-3 sm:gap-4 w-full">
                      <Link href="/crm-leads" className="block group">
                        <div className="group relative overflow-hidden bg-white dark:bg-gray-800 border border-gray-200/60 dark:border-gray-700/60 rounded-3xl p-8 shadow-lg hover:shadow-2xl hover:shadow-[#D4AF37]/10 transition-all duration-500 hover:-translate-y-2 cursor-pointer min-h-[180px]">
                          {/* Professional gradient overlay */}
                          <div className="absolute inset-0 bg-gradient-to-br from-[#F5E6BE]/50 to-[#F5E6BE]/30 dark:from-[#D4AF37]/10 dark:to-[#BF9B63]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                          {/* Animated background pattern */}
                          <div className="absolute inset-0 opacity-5 group-hover:opacity-10 transition-opacity duration-500">
                            <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/20 to-[#BF9B63]/20 rounded-3xl"></div>
                          </div>

                          {/* Card content */}
                          <div className="relative z-10 flex flex-col items-center justify-center text-center h-full">
                            <div className="flex items-start justify-between mb-6 w-full">
                              <div className="relative">
                                <div className="w-16 h-16 bg-gradient-to-br from-[#D4AF37] to-[#BF9B63] rounded-2xl flex items-center justify-center shadow-lg shadow-[#D4AF37]/25 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                                  <Users className="w-8 h-8 text-white" />
                                </div>
                                {/* Glow effect */}
                                <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/30 to-[#BF9B63]/30 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
                              </div>
                            </div>

                            <div className="text-center">
                              <div className="flex items-center gap-2 mb-2">
                                <span className="text-4xl font-bold text-gray-900 dark:text-white group-hover:text-[#D4AF37] dark:group-hover:text-[#F5E6BE] transition-colors duration-300">
                                  {totalLeads.toLocaleString()}
                                </span>
                                <div className="flex items-center gap-1 text-[#D4AF37] dark:text-[#F5E6BE]">
                                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                                  </svg>
                                  <span className="text-sm font-medium">+12%</span>
                                </div>
                              </div>
                              <p className="text-gray-500 dark:text-gray-400 text-base font-medium">Total Leads</p>
                            </div>
                          </div>
                        </div>
                      </Link>
                      <Link href="/crm-leads" className="block group">
                        <div className="group relative overflow-hidden bg-white dark:bg-gray-800 border border-gray-200/60 dark:border-gray-700/60 rounded-3xl p-8 shadow-lg hover:shadow-2xl hover:shadow-[#D4AF37]/10 transition-all duration-500 hover:-translate-y-2 cursor-pointer min-h-[180px]">
                          {/* Professional gradient overlay */}
                          <div className="absolute inset-0 bg-gradient-to-br from-[#F5E6BE]/50 to-[#F5E6BE]/50 dark:from-[#D4AF37]/10 dark:to-[#D4AF37]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                          {/* Animated background pattern */}
                          <div className="absolute inset-0 opacity-5 group-hover:opacity-10 transition-opacity duration-500">
                            <div className="absolute inset-0 rounded-3xl" style={{ background: `radial-gradient(circle, ${GLAMOUR_COLORS.gold}20 0%, transparent 70%)` }}></div>
                          </div>

                          {/* Card content */}
                          <div className="relative z-10 flex flex-col items-center justify-center text-center h-full">
                            <div className="flex items-start justify-between mb-6 w-full">
                              <div className="relative">
                                <div className="w-16 h-16 bg-gradient-to-br from-[#D4AF37] to-[#BF9B63] rounded-2xl flex items-center justify-center shadow-lg shadow-[#D4AF37]/25 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                                  <PlusCircle className="w-8 h-8 text-white" />
                                </div>
                                {/* Glow effect */}
                                <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/30 to-[#BF9B63]/30 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
                              </div>
                            </div>

                            <div className="text-center">
                              <div className="flex items-center gap-2 mb-2">
                                <span className="text-4xl font-bold text-gray-900 dark:text-white group-hover:text-[#D4AF37] dark:group-hover:text-[#F5E6BE] transition-colors duration-300">
                                  {todaysLeadsCount.toLocaleString()}
                                </span>
                                <div className="flex items-center gap-1 text-[#D4AF37] dark:text-[#F5E6BE]">
                                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                                  </svg>
                                  <span className="text-sm font-medium">+12%</span>
                                </div>
                              </div>
                              <p className="text-gray-500 dark:text-gray-400 text-base font-medium">Today&apos;s Leads</p>
                            </div>
                          </div>
                        </div>
                      </Link>
                      <Link href="/crm-leads" className="block group">
                        <div className="group relative overflow-hidden bg-white dark:bg-gray-800 border border-gray-200/60 dark:border-gray-700/60 rounded-3xl p-8 shadow-lg hover:shadow-2xl hover:shadow-[#D4AF37]/10 transition-all duration-500 hover:-translate-y-2 cursor-pointer min-h-[180px]">
                          {/* Professional gradient overlay */}
                          <div className="absolute inset-0 bg-gradient-to-br from-[#F5E6BE]/50 to-[#F5E6BE]/50 dark:from-[#D4AF37]/10 dark:to-[#D4AF37]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                          {/* Animated background pattern */}
                          <div className="absolute inset-0 opacity-5 group-hover:opacity-10 transition-opacity duration-500">
                            <div className="absolute inset-0 rounded-3xl" style={{ background: `radial-gradient(circle, ${GLAMOUR_COLORS.gold}20 0%, transparent 70%)` }}></div>
                          </div>

                          {/* Card content */}
                          <div className="relative z-10 flex flex-col items-center justify-center text-center h-full">
                            <div className="flex items-start justify-between mb-6 w-full">
                              <div className="relative">
                                <div className="w-16 h-16 bg-gradient-to-br from-[#D4AF37] to-[#BF9B63] rounded-2xl flex items-center justify-center shadow-lg shadow-[#D4AF37]/25 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                                  <Clock className="w-8 h-8 text-white" />
                                </div>
                                {/* Glow effect */}
                                <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/30 to-[#BF9B63]/30 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
                              </div>
                            </div>

                            <div className="text-center">
                              <div className="flex items-center gap-2 mb-2">
                                <span className="text-4xl font-bold text-gray-900 dark:text-white group-hover:text-[#D4AF37] dark:group-hover:text-[#F5E6BE] transition-colors duration-300">
                                  {pendingLeads.toLocaleString()}
                                </span>
                                <div className="flex items-center gap-1 text-[#D4AF37] dark:text-[#F5E6BE]">
                                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                                  </svg>
                                  <span className="text-sm font-medium">+12%</span>
                                </div>
                              </div>
                              <p className="text-gray-500 dark:text-gray-400 text-base font-medium">Pending Leads</p>
                            </div>
                          </div>
                        </div>
                      </Link>
                      <Link href="/crm-leads" className="block group">
                        <div className="group relative overflow-hidden bg-white dark:bg-gray-800 border border-gray-200/60 dark:border-gray-700/60 rounded-3xl p-8 shadow-lg hover:shadow-2xl hover:shadow-[#D4AF37]/10 transition-all duration-500 hover:-translate-y-2 cursor-pointer min-h-[180px]">
                          {/* Professional gradient overlay */}
                          <div className="absolute inset-0 bg-gradient-to-br from-[#F5E6BE]/50 to-[#F5E6BE]/50 dark:from-[#D4AF37]/10 dark:to-[#D4AF37]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                          {/* Animated background pattern */}
                          <div className="absolute inset-0 opacity-5 group-hover:opacity-10 transition-opacity duration-500">
                            <div className="absolute inset-0 rounded-3xl" style={{ background: `radial-gradient(circle, ${GLAMOUR_COLORS.gold}20 0%, transparent 70%)` }}></div>
                          </div>

                          {/* Card content */}
                          <div className="relative z-10 flex flex-col items-center justify-center text-center h-full">
                            <div className="flex items-start justify-between mb-6 w-full">
                              <div className="relative">
                                <div className="w-16 h-16 bg-gradient-to-br from-[#D4AF37] to-[#BF9B63] rounded-2xl flex items-center justify-center shadow-lg shadow-[#D4AF37]/25 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                                  <CheckCircle className="w-8 h-8 text-white" />
                                </div>
                                {/* Glow effect */}
                                <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/30 to-[#BF9B63]/30 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
                              </div>
                            </div>

                            <div className="text-center">
                              <div className="flex items-center gap-2 mb-2">
                                <span className="text-4xl font-bold text-gray-900 dark:text-white group-hover:text-[#D4AF37] dark:group-hover:text-[#F5E6BE] transition-colors duration-300">
                                  {qualifiedLeads.toLocaleString()}
                                </span>
                                <div className="flex items-center gap-1 text-[#D4AF37] dark:text-[#F5E6BE]">
                                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                                  </svg>
                                  <span className="text-sm font-medium">+12%</span>
                                </div>
                              </div>
                              <p className="text-gray-500 dark:text-gray-400 text-base font-medium">Qualified Leads</p>
                            </div>
                          </div>
                        </div>
                      </Link>
                    </div>

                    {/* Enhanced Desktop: 4-column grid */}
                    <div className="hidden md:grid mb-6 sm:mb-8 grid-cols-4 gap-3 sm:gap-4 w-full">
                      <Link href="/crm-leads" className="block group">
                        <div className="group relative overflow-hidden bg-white dark:bg-gray-800 border border-gray-200/60 dark:border-gray-700/60 rounded-3xl p-8 shadow-lg hover:shadow-2xl hover:shadow-[#D4AF37]/10 transition-all duration-500 hover:-translate-y-2 cursor-pointer min-h-[200px]">
                          {/* Professional gradient overlay */}
                          <div className="absolute inset-0 bg-gradient-to-br from-[#F5E6BE]/50 to-[#F5E6BE]/30 dark:from-[#D4AF37]/10 dark:to-[#BF9B63]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                          {/* Animated background pattern */}
                          <div className="absolute inset-0 opacity-5 group-hover:opacity-10 transition-opacity duration-500">
                            <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/20 to-[#BF9B63]/20 rounded-3xl"></div>
                          </div>

                          {/* Card content */}
                          <div className="relative z-10 flex flex-col items-center justify-center text-center h-full">
                            <div className="flex items-start justify-between mb-6 w-full">
                              <div className="relative">
                                <div className="w-16 h-16 bg-gradient-to-br from-[#D4AF37] to-[#BF9B63] rounded-2xl flex items-center justify-center shadow-lg shadow-[#D4AF37]/25 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                                  <Users className="w-8 h-8 text-white" />
                                </div>
                                {/* Glow effect */}
                                <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/30 to-[#BF9B63]/30 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
                              </div>
                            </div>

                            <div className="text-center">
                              <div className="flex items-center gap-2 mb-2">
                                <span className="text-4xl font-bold text-gray-900 dark:text-white group-hover:text-[#D4AF37] dark:group-hover:text-[#F5E6BE] transition-colors duration-300">
                                  {totalLeads.toLocaleString()}
                                </span>
                                <div className="flex items-center gap-1 text-[#D4AF37] dark:text-[#F5E6BE]">
                                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                                  </svg>
                                  <span className="text-sm font-medium">+12%</span>
                                </div>
                              </div>
                              <p className="text-gray-500 dark:text-gray-400 text-base font-medium">Total Leads</p>
                            </div>
                          </div>
                        </div>
                      </Link>
                      <Link href="/crm-leads" className="block group">
                        <div className="group relative overflow-hidden bg-white dark:bg-gray-800 border border-gray-200/60 dark:border-gray-700/60 rounded-3xl p-8 shadow-lg hover:shadow-2xl hover:shadow-[#D4AF37]/10 transition-all duration-500 hover:-translate-y-2 cursor-pointer min-h-[200px]">
                          {/* Professional gradient overlay */}
                          <div className="absolute inset-0 bg-gradient-to-br from-[#F5E6BE]/50 to-[#F5E6BE]/50 dark:from-[#D4AF37]/10 dark:to-[#D4AF37]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                          {/* Animated background pattern */}
                          <div className="absolute inset-0 opacity-5 group-hover:opacity-10 transition-opacity duration-500">
                            <div className="absolute inset-0 rounded-3xl" style={{ background: `radial-gradient(circle, ${GLAMOUR_COLORS.gold}20 0%, transparent 70%)` }}></div>
                          </div>

                          {/* Card content */}
                          <div className="relative z-10 flex flex-col items-center justify-center text-center h-full">
                            <div className="flex items-start justify-between mb-6 w-full">
                              <div className="relative">
                                <div className="w-16 h-16 bg-gradient-to-br from-[#D4AF37] to-[#BF9B63] rounded-2xl flex items-center justify-center shadow-lg shadow-[#D4AF37]/25 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                                  <PlusCircle className="w-8 h-8 text-white" />
                                </div>
                                {/* Glow effect */}
                                <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/30 to-[#BF9B63]/30 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
                              </div>
                            </div>

                            <div className="text-center">
                              <div className="flex items-center gap-2 mb-2">
                                <span className="text-4xl font-bold text-gray-900 dark:text-white group-hover:text-[#D4AF37] dark:group-hover:text-[#F5E6BE] transition-colors duration-300">
                                  {todaysLeadsCount.toLocaleString()}
                                </span>
                                <div className="flex items-center gap-1 text-[#D4AF37] dark:text-[#F5E6BE]">
                                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                                  </svg>
                                  <span className="text-sm font-medium">+12%</span>
                                </div>
                              </div>
                              <p className="text-gray-500 dark:text-gray-400 text-base font-medium">Today&apos;s Leads</p>
                            </div>
                          </div>
                        </div>
                      </Link>
                      <Link href="/crm-leads" className="block group">
                        <div className="group relative overflow-hidden bg-white dark:bg-gray-800 border border-gray-200/60 dark:border-gray-700/60 rounded-3xl p-8 shadow-lg hover:shadow-2xl hover:shadow-[#D4AF37]/10 transition-all duration-500 hover:-translate-y-2 cursor-pointer min-h-[200px]">
                          {/* Professional gradient overlay */}
                          <div className="absolute inset-0 bg-gradient-to-br from-[#F5E6BE]/50 to-[#F5E6BE]/50 dark:from-[#D4AF37]/10 dark:to-[#D4AF37]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                          {/* Animated background pattern */}
                          <div className="absolute inset-0 opacity-5 group-hover:opacity-10 transition-opacity duration-500">
                            <div className="absolute inset-0 rounded-3xl" style={{ background: `radial-gradient(circle, ${GLAMOUR_COLORS.gold}20 0%, transparent 70%)` }}></div>
                          </div>

                          {/* Card content */}
                          <div className="relative z-10 flex flex-col items-center justify-center text-center h-full">
                            <div className="flex items-start justify-between mb-6 w-full">
                              <div className="relative">
                                <div className="w-16 h-16 bg-gradient-to-br from-[#D4AF37] to-[#BF9B63] rounded-2xl flex items-center justify-center shadow-lg shadow-[#D4AF37]/25 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                                  <Clock className="w-8 h-8 text-white" />
                                </div>
                                {/* Glow effect */}
                                <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/30 to-[#BF9B63]/30 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
                              </div>
                            </div>

                            <div className="text-center">
                              <div className="flex items-center gap-2 mb-2">
                                <span className="text-4xl font-bold text-gray-900 dark:text-white group-hover:text-[#D4AF37] dark:group-hover:text-[#F5E6BE] transition-colors duration-300">
                                  {pendingLeads.toLocaleString()}
                                </span>
                                <div className="flex items-center gap-1 text-[#D4AF37] dark:text-[#F5E6BE]">
                                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                                  </svg>
                                  <span className="text-sm font-medium">+12%</span>
                                </div>
                              </div>
                              <p className="text-gray-500 dark:text-gray-400 text-base font-medium">Pending Leads</p>
                            </div>
                          </div>
                        </div>
                      </Link>
                      <Link href="/crm-leads" className="block group">
                        <div className="group relative overflow-hidden bg-white dark:bg-gray-800 border border-gray-200/60 dark:border-gray-700/60 rounded-3xl p-8 shadow-lg hover:shadow-2xl hover:shadow-[#D4AF37]/10 transition-all duration-500 hover:-translate-y-2 cursor-pointer min-h-[200px]">
                          {/* Professional gradient overlay */}
                          <div className="absolute inset-0 bg-gradient-to-br from-[#F5E6BE]/50 to-[#F5E6BE]/50 dark:from-[#D4AF37]/10 dark:to-[#D4AF37]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                          {/* Animated background pattern */}
                          <div className="absolute inset-0 opacity-5 group-hover:opacity-10 transition-opacity duration-500">
                            <div className="absolute inset-0 rounded-3xl" style={{ background: `radial-gradient(circle, ${GLAMOUR_COLORS.gold}20 0%, transparent 70%)` }}></div>
                          </div>

                          {/* Card content */}
                          <div className="relative z-10 flex flex-col items-center justify-center text-center h-full">
                            <div className="flex items-start justify-between mb-6 w-full">
                              <div className="relative">
                                <div className="w-16 h-16 bg-gradient-to-br from-[#D4AF37] to-[#BF9B63] rounded-2xl flex items-center justify-center shadow-lg shadow-[#D4AF37]/25 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                                  <CheckCircle className="w-8 h-8 text-white" />
                                </div>
                                {/* Glow effect */}
                                <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/30 to-[#BF9B63]/30 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
                              </div>
                            </div>

                            <div className="text-center">
                              <div className="flex items-center gap-2 mb-2">
                                <span className="text-4xl font-bold text-gray-900 dark:text-white group-hover:text-[#D4AF37] dark:group-hover:text-[#F5E6BE] transition-colors duration-300">
                                  {qualifiedLeads.toLocaleString()}
                                </span>
                                <div className="flex items-center gap-1 text-[#D4AF37] dark:text-[#F5E6BE]">
                                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                                  </svg>
                                  <span className="text-sm font-medium">+12%</span>
                                </div>
                              </div>
                              <p className="text-gray-500 dark:text-gray-400 text-base font-medium">Qualified Leads</p>
                            </div>
                          </div>
                        </div>
                      </Link>
                    </div>
                  </>
                ) : (
                  <div className="bg-gradient-to-br from-white via-white to-gray-50/30 dark:from-gray-800 dark:via-gray-800 dark:to-gray-900/50 rounded-2xl shadow-xl border-0 p-8 sm:p-12 mb-6 sm:mb-8 backdrop-blur-sm overflow-hidden relative">
                    <div className="absolute top-0 right-0 w-32 h-32 rounded-full -translate-y-16 translate-x-16" style={{ background: `radial-gradient(circle, ${GLAMOUR_COLORS.gold}1A 0%, transparent 70%)` }}></div>
                    <div className="absolute bottom-0 left-0 w-24 h-24 rounded-full translate-y-12 -translate-x-12" style={{ background: `radial-gradient(circle, ${GLAMOUR_COLORS.gold}1A 0%, transparent 70%)` }}></div>
                    <div className="relative z-10 text-center">
                      <div className="text-4xl sm:text-6xl mb-4">📊</div>
                      <div className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-200 bg-clip-text text-transparent mb-2">No Data Available</div>
                      <div className="text-sm sm:text-base text-gray-500 dark:text-gray-400">No leads found matching your current filters</div>
                    </div>
                  </div>
                )}
                {/* Charts */}
                {totalLeads > 0 ? (
                  <>
                    {/* Enhanced Heatmap */}
                    <div className="mb-8 w-full">
                      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-200/60 dark:border-gray-700/60 p-8 overflow-hidden relative w-full">
                        {/* Enhanced Header */}
                        <div className="flex items-center gap-4 mb-8">
                          <div className="w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg" style={{ background: GLAMOUR_COLORS.gold }}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-white">
                              <path d="M3 3v18h18"></path>
                              <path d="M18.7 8l-5.1 5.2-2.8-2.7L7 14.3"></path>
                            </svg>
                          </div>
                          <div>
                            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Leads by Source & Date</h3>
                            <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">Visualize lead activity patterns across different sources and time periods.</p>
                          </div>
                        </div>

                        {/* Enhanced Heatmap Content */}
                        <div className="bg-gradient-to-br from-gray-50 to-gray-100/50 dark:from-gray-900/50 dark:to-gray-800/50 rounded-xl p-6 border border-gray-200/50 dark:border-gray-700/50">
                          {filteredLeads.length > 0 ? (
                            <LeadsHeatmap leads={filteredLeads} />
                          ) : (
                            <div className="flex items-center justify-center h-64 text-gray-500">
                              <div className="text-center">
                                <div className="w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-2xl flex items-center justify-center mx-auto mb-4">
                                  <svg className="w-8 h-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                                  </svg>
                                </div>
                                <h4 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-2">No Data Available</h4>
                                <p className="text-sm text-gray-500 dark:text-gray-400">No leads found for the selected criteria</p>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                    {/* Charts Grid - Enhanced with modern styling and better space utilization */}
                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-3 sm:gap-4 w-full">
                      {/* Enhanced Leads by Interest */}
                      <div className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl shadow-xl border border-gray-200/60 dark:border-gray-700/60 p-4 sm:p-8 overflow-hidden relative">
                        {/* Enhanced Header */}
                        <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-8">
                          <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-[#D4AF37] to-[#BF9B63] rounded-xl sm:rounded-2xl flex items-center justify-center shadow-lg">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-white">
                              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path>
                            </svg>
                          </div>
                          <div>
                            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Leads by Interest</h3>
                            <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">Distribution of leads across different interest categories.</p>
                          </div>
                        </div>

                        {/* Enhanced Chart Content */}
                        <div
                          className="rounded-xl p-6 border"
                          style={{
                            background: theme === "dark"
                              ? "rgba(212,175,55,0.15)"
                              : "rgba(212,175,55,0.1)",
                            borderColor: colors.borderGold,
                          }}
                        >
                          <div className="w-full">
                            {interestLabels.length > 0 && interestSeries.some((v) => v > 0) ? (
                              <>
                                {/* Donut using all interests */}
                                {(() => {
                                  const displayPairs = sortedInterests.filter(([, v]) => v > 0);
                                  const displayLabels = displayPairs.map(([k]) => k);
                                  const displaySeries = displayPairs.map(([, v]) => v);
                                  return (
                                    <div className="flex justify-center items-center">
                                      <div className="w-full max-w-[340px]">
                                        <ReactApexChart
                                          options={{
                                            labels: displayLabels,
                                            legend: { position: 'bottom' },
                                            chart: { type: 'donut' },
                                            plotOptions: { pie: { donut: { size: '65%' } } },
                                            dataLabels: { enabled: false },
                                            tooltip: { y: { formatter: function (value: number) { return "" + value; } } },
                                            responsive: [
                                              { breakpoint: 768, options: { chart: { width: 280 }, plotOptions: { pie: { donut: { size: '60%' } } }, dataLabels: { enabled: false } } },
                                              { breakpoint: 480, options: { chart: { width: 250 }, plotOptions: { pie: { donut: { size: '58%' } } }, dataLabels: { enabled: false } } }
                                            ]
                                          }}
                                          series={displaySeries}
                                          type="donut"
                                          width="100%"
                                          height={300}
                                        />
                                      </div>
                                    </div>
                                  );
                                })()}
                              </>
                            ) : (
                              <div className="flex items-center justify-center h-64 text-gray-500">
                                <div className="text-center">
                                  <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                                  </svg>
                                  <p className="mt-2 text-sm">No interest data available</p>
                                  <p className="text-xs text-gray-400">No interests found for the selected criteria</p>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                      {/* Enhanced Leads by Agent */}
                      <div className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl shadow-xl border border-gray-200/60 dark:border-gray-700/60 p-4 sm:p-8 overflow-hidden relative">
                        {/* Enhanced Header */}
                        <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-8">
                          <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-[#D4AF37] to-[#BF9B63] rounded-xl sm:rounded-2xl flex items-center justify-center shadow-lg">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-white">
                              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
                              <circle cx="9" cy="7" r="4"></circle>
                              <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
                              <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                            </svg>
                          </div>
                          <div>
                            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Leads by Agent</h3>
                            <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">Lead distribution and performance across team members.</p>
                          </div>
                        </div>

                        {/* Enhanced Chart Content */}
                        <div
                          className="rounded-xl p-6 border"
                          style={{
                            background: theme === "dark"
                              ? "rgba(212,175,55,0.15)"
                              : "rgba(212,175,55,0.1)",
                            borderColor: colors.borderGold,
                          }}
                        >
                          <div className="w-full">
                            {sortedAgents.length > 0 ? (
                              <>
                                <div className="mb-3 grid grid-cols-2 gap-2 text-[11px] sm:text-xs text-gray-600 dark:text-gray-400">
                                  <div>Agents: <span className="font-medium text-gray-800 dark:text-gray-200">{sortedAgents.length}</span></div>
                                  <div className="text-right">Assigned Leads: <span className="font-medium text-gray-800 dark:text-gray-200">{totalAgentLeads}</span></div>
                                </div>
                                <div className="space-y-4 max-h-80 overflow-y-auto pr-1">
                                  {sortedAgents.map(([agent, count]) => {
                                    const pct = Math.round((count / totalAgentLeads) * 100);
                                    const isUnassigned = agent === 'Unassigned';
                                    return (
                                      <div
                                        key={agent}
                                        className="group p-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 shadow-sm hover:shadow-lg hover:border-[#D4AF37] dark:hover:border-[#BF9B63] transition-all duration-300"
                                      >
                                        <div className="flex items-center justify-between mb-3">
                                          <div className="flex items-center gap-3 min-w-0">
                                            <div
                                              className={`w-12 h-12 rounded-xl flex items-center justify-center text-sm font-bold shadow-lg ${isUnassigned
                                                ? 'bg-gradient-to-br from-gray-400 to-gray-500 text-white'
                                                : 'bg-gradient-to-br from-[#D4AF37] to-[#BF9B63] text-white'
                                                }`}
                                              title={agent}
                                            >
                                              {isUnassigned ? '?' : (agent || '').charAt(0).toUpperCase()}
                                            </div>
                                            <div className="min-w-0">
                                              <div className="flex items-center gap-2 min-w-0">
                                                <div className="truncate text-sm font-semibold text-gray-900 dark:text-white" title={agent}>{agent}</div>
                                                {!isUnassigned && (
                                                  <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: GLAMOUR_COLORS.gold }}></div>
                                                )}
                                              </div>
                                              <div className="text-xs text-gray-500 dark:text-gray-400">{pct}% of assigned leads</div>
                                            </div>
                                          </div>
                                          <div className="flex items-center gap-2 flex-shrink-0">
                                            <span
                                              className="inline-flex items-center justify-center px-3 py-1 rounded-full text-xs font-bold border"
                                              style={{
                                                background: theme === "dark"
                                                  ? "rgba(212,175,55,0.2)"
                                                  : "rgba(212,175,55,0.15)",
                                                color: colors.iconGold,
                                                borderColor: colors.borderGold,
                                              }}
                                            >
                                              {count} leads
                                            </span>
                                          </div>
                                        </div>

                                        {/* Enhanced Progress Bar */}
                                        <div className="relative">
                                          <div className="h-3 w-full bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                                            <div
                                              className={`h-full transition-all duration-700 ease-out ${isUnassigned
                                                ? 'bg-gradient-to-r from-gray-400 to-gray-500'
                                                : GLAMOUR_COLORS.gold
                                                }`}
                                              style={{ width: `${pct}%` }}
                                            >
                                              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent rounded-full animate-pulse"></div>
                                            </div>
                                          </div>
                                          <div className="mt-1 flex justify-between text-xs text-gray-500 dark:text-gray-400">
                                            <span>0</span>
                                            <span className="font-medium">{pct}%</span>
                                            <span>{totalAgentLeads}</span>
                                          </div>
                                        </div>
                                      </div>
                                    );
                                  })}
                                </div>
                              </>
                            ) : (
                              <div className="text-center py-6 text-gray-500 dark:text-gray-400 text-sm">No agent assignment data</div>
                            )}
                          </div>
                        </div>
                      </div>
                      {/* Enhanced Leads by Type */}
                      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-200/60 dark:border-gray-700/60 p-8 overflow-hidden relative">
                        {/* Enhanced Header */}
                        <div className="flex items-center gap-4 mb-8">
                          <div className="w-12 h-12 bg-[#D4AF37] rounded-2xl flex items-center justify-center shadow-lg">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-white">
                              <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path>
                              <rect width="8" height="4" x="8" y="2" rx="1" ry="1"></rect>
                            </svg>
                          </div>
                          <div>
                            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Leads by Type</h3>
                            <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">Categorization of leads by their type and classification.</p>
                          </div>
                        </div>

                        {/* Enhanced Chart Content */}
                        <div
                          className="rounded-xl p-6 border"
                          style={{
                            background: theme === "dark"
                              ? "rgba(212,175,55,0.15)"
                              : "rgba(212,175,55,0.1)",
                            borderColor: colors.borderGold,
                          }}
                        >
                          <div className="w-full flex justify-center items-center">
                            <div className="w-full max-w-[300px] sm:max-w-[340px] flex justify-center">
                              {loading ? (
                                <div className="text-center py-6">
                                  <Loader />
                                  <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">Loading lead type data...</p>
                                </div>
                              ) : error ? (
                                <div className="text-center py-6" style={{ color: colors.iconGold }}>{error}</div>
                              ) : pieSeries.some(value => value > 0) ? (
                                <ReactApexChart
                                  options={{
                                    labels: pieLabels,
                                    legend: { position: "bottom" },
                                    chart: { type: "pie" },
                                    dataLabels: {
                                      enabled: false
                                    },
                                    tooltip: {
                                      y: {
                                        formatter: function (value: number, opts: any) {
                                          try {
                                            // Show raw count instead of percentage
                                            return "" + value;
                                          } catch {
                                            return "" + value;
                                          }
                                        }
                                      }
                                    },
                                    responsive: [
                                      {
                                        breakpoint: 768,
                                        options: {
                                          chart: { width: 280 },
                                          legend: { position: "bottom" },

                                          dataLabels: { enabled: false }
                                        }
                                      },
                                      {
                                        breakpoint: 480,
                                        options: {
                                          chart: { width: 250 },
                                          legend: { position: "bottom" },
                                          dataLabels: { enabled: false }
                                        }
                                      }
                                    ],
                                  }}
                                  series={pieSeries}
                                  type="pie"
                                  width="100%"
                                  height={300}
                                />
                              ) : (
                                <div className="flex items-center justify-center h-64 text-gray-500">
                                  <div className="text-center">
                                    <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                                    </svg>
                                    <p className="mt-2 text-sm">No data available</p>
                                    <p className="text-xs text-gray-400">No lead type data found</p>
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                      {/* Enhanced Lead Status Breakdown */}
                      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-200/60 dark:border-gray-700/60 p-8 overflow-hidden relative">
                        {/* Enhanced Header */}
                        <div className="flex items-center gap-4 mb-8">
                          <div className="w-12 h-12 bg-[#D4AF37] rounded-2xl flex items-center justify-center shadow-lg">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-white">
                              <path d="M9 11H5a2 2 0 0 0-2 2v3c0 1.1.9 2 2 2h4l3 3V8l-3 3z"></path>
                              <path d="M22 12c0-3-2-5-2-5s-2 2-2 5 2 5 2 5 2-2 2-5z"></path>
                            </svg>
                          </div>
                          <div>
                            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Lead Status Breakdown</h3>
                            <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">Current status distribution of leads in your pipeline.</p>
                          </div>
                        </div>

                        {/* Enhanced Chart Content */}
                        <div
                          className="rounded-xl p-6 border"
                          style={{
                            background: theme === "dark"
                              ? "rgba(212,175,55,0.15)"
                              : "rgba(212,175,55,0.1)",
                            borderColor: colors.borderGold,
                          }}
                        >
                          <div className="w-full flex justify-center items-center">
                            <div className="w-full max-w-[300px] sm:max-w-[340px] flex justify-center">
                              {donutSeries.some(value => value > 0) ? (
                                <ReactApexChart
                                  options={{
                                    labels: donutLabels,
                                    legend: { position: "bottom" },
                                    chart: { type: "donut" },
                                    plotOptions: {
                                      pie: {
                                        donut: { size: '65%' }
                                      }
                                    },
                                    dataLabels: {
                                      enabled: false
                                    },
                                    tooltip: {
                                      y: {
                                        formatter: function (value: number, opts: any) {
                                          try {
                                            // Show raw count instead of percentage
                                            return "" + value;
                                          } catch {
                                            return "" + value;
                                          }
                                        }
                                      }
                                    },
                                    responsive: [
                                      {
                                        breakpoint: 768,
                                        options: {
                                          chart: { width: 280 },
                                          plotOptions: { pie: { donut: { size: '60%' } } },
                                          dataLabels: { enabled: false }
                                        }
                                      },
                                      {
                                        breakpoint: 480,
                                        options: {
                                          chart: { width: 250 },
                                          plotOptions: { pie: { donut: { size: '58%' } } },
                                          dataLabels: { enabled: false }
                                        }
                                      }
                                    ],
                                  }}
                                  series={donutSeries}
                                  type="donut"
                                  width="100%"
                                  height={300}
                                />
                              ) : (
                                <div className="flex items-center justify-center h-64 text-gray-500">
                                  <div className="text-center">
                                    <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                                    </svg>
                                    <p className="mt-2 text-sm">No data available</p>
                                    <p className="text-xs text-gray-400">No status data found</p>
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="bg-gradient-to-br from-white via-white to-gray-50/30 dark:from-gray-800 dark:via-gray-800 dark:to-gray-900/50 rounded-2xl shadow-xl border-0 p-8 sm:p-12 backdrop-blur-sm overflow-hidden relative">
                    <div className="absolute top-0 right-0 w-32 h-32 rounded-full -translate-y-16 translate-x-16" style={{ background: `radial-gradient(circle, ${GLAMOUR_COLORS.gold}1A 0%, transparent 70%)` }}></div>
                    <div className="absolute bottom-0 left-0 w-24 h-24 rounded-full translate-y-12 -translate-x-12" style={{ background: `radial-gradient(circle, ${GLAMOUR_COLORS.gold}1A 0%, transparent 70%)` }}></div>
                    <div className="relative z-10 text-center">
                      <div className="text-4xl sm:text-6xl mb-4">📈</div>
                      <div className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-200 bg-clip-text text-transparent mb-2">No Charts to Display</div>
                      <div className="text-sm sm:text-base text-gray-500 dark:text-gray-400">Charts will appear when lead data is available</div>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
const LeadsDashboardWithProvider = () => {
  return (
    <SourceOptionsProvider>
      <LeadsDashboard />
    </SourceOptionsProvider>
  );
};

export default LeadsDashboardWithProvider;
