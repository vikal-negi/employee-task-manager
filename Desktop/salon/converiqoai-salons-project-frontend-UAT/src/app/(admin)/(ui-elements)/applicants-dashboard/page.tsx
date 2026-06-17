"use client";
/*
  Applicants Dashboard Page
  - Fetches applicants, categories and daily application stats from API
  - Provides timeline filtering via shared ActionBar and renders:
    - KPI cards (totals and averages)
    - Bar chart by job category
    - Pie chart by years of experience
    - Line chart of daily application volume
    - Donut chart of priority levels
  - Keep edits scoped to this file; do not change shared components from here
*/
import React, { useEffect, useState, useRef, useMemo, useCallback } from "react";
import dynamic from "next/dynamic";
import BarChartOne from "@/components/charts/bar/BarChartOne";
import DashboardHeader from "@/components/header/DashboardHeader";
import Loader from "@/components/Loader";
import { useTheme } from "@/context/ThemeContext";
import {
  getGlamourColors,
  getGlassCard,
  getBackgroundStyle,
  getIconWrapper,
  getGoldDivider,
  getMutedText,
  playfair,
  inter,
} from "@/utils/glamourTheme";
import { Sparkles, ArrowUpRight, ArrowDownRight, Download } from "lucide-react";
import { getAuthHeaders } from "@/utils/api";
import { exportService } from "@/utils/exportService";
import { useAuth } from "@/hooks/useAuth";
const ReactApexChart = dynamic(() => import("react-apexcharts"), { ssr: false });
const BACKEND_URL = process.env.NEXT_PUBLIC_API_URL;
if (!BACKEND_URL) {
  throw new Error('NEXT_PUBLIC_API_URL environment variable is not set');
}
const APPLICANTS_URL = BACKEND_URL + "/api/v1/jobs";
const CATEGORIES_URL = BACKEND_URL + "/api/v1/jobs/categories";
const DAILY_APPLICATIONS_URL = BACKEND_URL + "/api/v1/jobs/daily-applications";
type Applicant = {
  experience?: number | string;
  priority?: number;
  ats_score?: number;
  job_category?: string;
  date?: string;
  created_at?: string; // Added this field for proper date handling
  name?: string;
  email?: string;
  phone?: string;
};
type Category = { name: string };
export default function ApplicantsDashboard() {
  const { user } = useAuth();
  const { theme } = useTheme();
  const colors = getGlamourColors(theme);
  // const router = useRouter();
  const [allApplicants, setAllApplicants] = useState<Applicant[]>([]); // Store all applicants
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [todayApplicants, setTodayApplicants] = useState<number | null>(null);
  // const [showHelp, setShowHelp] = useState(false);

  // File upload functionality
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  // Helper to convert hex to rgba
  const hexToRgba = (hex: string, alpha: number) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r},${g},${b},${alpha})`;
  };

  // Card hover utilities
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



  // Filters
  const [timelineFilter, setTimelineFilter] = useState('');
  const [showFilterField, setShowFilterField] = useState(false);
  const [filterQuery, setFilterQuery] = useState("");



  // Improved filtering logic
  function filterApplicants(applicants: Applicant[], timeline: string, customRange: [Date | null, Date | null]) {
    let filtered = [...applicants];



    // Timeline filter
    if (timeline && timeline !== 'all' && timeline !== '') {
      const now = new Date();
      const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

      filtered = filtered.filter(applicant => {
        // Try both date fields
        const dateStr = applicant.created_at || applicant.date;
        if (!dateStr) return false;



        const appDate = new Date(dateStr);
        // Validate date
        if (isNaN(appDate.getTime())) return false;



        switch (timeline.toLowerCase()) {
          case 'today':
            const todayEnd = new Date(today);
            todayEnd.setHours(23, 59, 59, 999);
            return appDate >= today && appDate <= todayEnd;

          case 'yesterday':
            const yesterday = new Date(today);
            yesterday.setDate(today.getDate() - 1);
            const yesterdayEnd = new Date(yesterday);
            yesterdayEnd.setHours(23, 59, 59, 999);
            return appDate >= yesterday && appDate <= yesterdayEnd;

          case 'thisweek':
            const weekStart = new Date(today);
            weekStart.setDate(today.getDate() - today.getDay());
            weekStart.setHours(0, 0, 0, 0);
            const weekEnd = new Date(today);
            weekEnd.setHours(23, 59, 59, 999);
            return appDate >= weekStart && appDate <= weekEnd;

          case 'thismonth':
            const monthStart = new Date(today.getFullYear(), today.getMonth(), 1);
            monthStart.setHours(0, 0, 0, 0);
            const monthEnd = new Date(today);
            monthEnd.setHours(23, 59, 59, 999);
            return appDate >= monthStart && appDate <= monthEnd;

          case 'custom':
            if (customRange[0] && customRange[1]) {
              const startDate = new Date(customRange[0]);
              startDate.setHours(0, 0, 0, 0);
              const endDate = new Date(customRange[1]);
              endDate.setHours(23, 59, 59, 999);
              return appDate >= startDate && appDate <= endDate;
            }
            return true;

          default:
            return true;
        }
      });
    }
    return filtered;
  }
  // Apply filtering
  const filteredApplicants = filterApplicants(allApplicants, timelineFilter, [null, null]);

  // Upload functionality
  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file type
    const allowedTypes = ['.csv', '.xlsx', '.xls', '.json'];
    const fileExtension = '.' + file.name.split('.').pop()?.toLowerCase();
    if (!allowedTypes.includes(fileExtension)) {
      alert('Please select a valid file type (CSV, XLSX, XLS, or JSON)');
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

      const response = await fetch(`${BACKEND_URL}/api/v1/jobs/upload`, {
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

  // Export functionality
  const handleExportClick = () => {
    if (filteredApplicants.length === 0) {
      alert('No data to export');
      return;
    }

    const exportData = filteredApplicants.map(applicant => ({
      'Name': applicant.name || '',
      'Email': applicant.email || '',
      'Phone': applicant.phone || '',
      'Job Category': applicant.job_category || '',
      'Experience (Years)': applicant.experience || '',
      'Priority': applicant.priority || '',
      'ATS Score': applicant.ats_score || '',
      'Date Applied': applicant.created_at || applicant.date || ''
    }));

    exportService.exportData({
      data: exportData,
      format: 'csv', // Default to CSV as per previous implementation
      meta: {
        tenant: "GlamourSalon",
        module: "Candidates",
        scope: timelineFilter && timelineFilter !== 'all' ? "filtered" : "all",
        exportedBy: user?.full_name || user?.email || 'Admin',
        environment: process.env.NODE_ENV || 'production',
        filters: { timeline: timelineFilter }
      }
    });
  };
  // Fetch data on component mount and when no timeline filter is active
  useEffect(() => {
    const fetchInitialData = async () => {
      setLoading(true);
      try {
        // Always fetch all data initially
        const [applicantsResponse, categoriesResponse, dailyResponse] = await Promise.all([
          fetch(APPLICANTS_URL, { headers: getAuthHeaders() }),
          fetch(CATEGORIES_URL, { headers: getAuthHeaders() }),
          fetch(DAILY_APPLICATIONS_URL, { headers: getAuthHeaders() }),
        ]);



        const applicantsData = await applicantsResponse.json();
        const categoriesData = await categoriesResponse.json();
        const dailyData = await dailyResponse.json();



        setAllApplicants(Array.isArray(applicantsData) ? applicantsData : []);
        setCategories(Array.isArray(categoriesData) ? categoriesData : []);
        setTodayApplicants(typeof dailyData.count === 'number' ? dailyData.count : null);
        setError(null);
      } catch (err: unknown) {
        console.error('Fetch error:', err);
        const message = err instanceof Error ? err.message : String(err);
        setError("Failed to fetch data: " + message);
      } finally {
        setLoading(false);
      }
    };



    fetchInitialData();
  }, []); // Only run once on mount



  // --- SUMMARY CARDS DATA ---
  const totalApplications = filteredApplicants.length;

  const highPriority = filteredApplicants.filter(a => typeof a.priority === 'number' && a.priority > 5).length;

  // Calculate average ATS score, only using numeric values
  const atsScoreValues = filteredApplicants
    .map(a => typeof a.ats_score === 'string' ? parseFloat(a.ats_score as string) : a.ats_score)
    .filter((score): score is number => typeof score === 'number' && !isNaN(score));

  const avgAtsScore = atsScoreValues.length > 0
    ? (atsScoreValues.reduce((sum, val) => sum + val, 0) / atsScoreValues.length).toFixed(1)
    : '0';

  // KPI Cards data structure matching reference dashboard
  const kpiCards = useMemo(
    () => [
      {
        label: "Total Applications",
        value: totalApplications,
        descriptor: "Total Applicants",
        trend: 0, // Can be calculated from historical data if available
      },
      {
        label: "Today's Applicants",
        value: todayApplicants !== null ? todayApplicants : 0,
        descriptor: "Today's Applicants",
        trend: 0,
      },
      {
        label: "High Priority",
        value: highPriority,
        descriptor: "High Priority Applicants",
        trend: 0,
      },
      {
        label: "Average Score",
        value: avgAtsScore,
        descriptor: "Average Score",
        trend: 0,
      },
    ],
    [totalApplications, todayApplicants, highPriority, avgAtsScore]
  );





  // --- BAR CHART: Applications by Job Category ---
  const barData = categories.map((cat, index) => {
    const catName = cat.name;
    // Count applicants where job_category matches category name (case-insensitive)
    const value = filteredApplicants.filter(a =>
      typeof a.job_category === 'string' &&
      a.job_category.trim().toLowerCase() === catName.trim().toLowerCase()
    ).length;

    // Gold theme color palette - uniform gold theme
    const goldPalette = [
      "#D4AF37", "#BF9B63", "#C8A45A", "#C3A878", "#F5E6BE",
      "#D4AF37", "#BF9B63", "#C8A45A", "#C3A878", "#F5E6BE",
      "#D4AF37", "#BF9B63", "#C8A45A", "#C3A878", "#F5E6BE"
    ];

    // Assign gold theme color based on index
    const color = goldPalette[index % goldPalette.length];

    return { label: catName, value, color };
  });
  // --- PIE CHART: Distribution by Years of Experience ---
  const expBuckets = [
    { label: "0–1", range: [0, 1] },
    { label: "2–3", range: [2, 3] },
    { label: "4–5", range: [4, 5] },
    { label: "6+", range: [6, 100] },
  ];
  const pieLabels = expBuckets.map(b => b.label);
  const pieSeries = expBuckets.map(b => filteredApplicants.filter(a => {
    let exp = typeof a.experience === 'string' ? parseFloat(a.experience) : a.experience;
    exp = typeof exp === 'number' && !isNaN(exp) ? exp : 0;
    return exp >= b.range[0] && exp <= b.range[1];
  }).length);



  // --- DONUT CHART: Priority levels ---
  const priorityBuckets = [
    { label: "0–3", range: [0, 3] },
    { label: "4–7", range: [4, 7] },
    { label: "8–10", range: [8, 10] },
  ];
  const donutLabels = priorityBuckets.map(b => b.label);
  const donutSeries = priorityBuckets.map(b =>
    filteredApplicants.filter(a => (a.priority || 0) >= b.range[0] && (a.priority || 0) <= b.range[1]).length
  );

  if (loading) {
    return (
      <div className="relative min-h-screen overflow-hidden" style={getBackgroundStyle(theme)}>
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex items-center justify-center">
          <Loader />
        </div>
      </div>
    );
  }
  if (error) {
    return (
      <div className="relative min-h-screen overflow-hidden" style={getBackgroundStyle(theme)}>
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center text-red-600">
          {error}
        </div>
      </div>
    );
  }
  return (
    <div className="relative min-h-screen overflow-hidden" style={getBackgroundStyle(theme)}>
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
        {/* Header */}
        <DashboardHeader
          title="Applicants Dashboard"
          subtitle="Visualize and manage applications with filters, insights, and fit scores"
          icon={() => (
            <svg className="w-6 h-6 sm:w-8 sm:h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M14 6V4h-4v2H5v14h14V6h-5zm-4 0h4v2h-4V6zm10-2h-3V2h-2v2H9V2H7v2H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2z" />
            </svg>
          )}
          breadcrumbs={[
            { label: 'Home', href: '/Home' },
            { label: 'Applicants Dashboard' }
          ]}
          badges={["Recruitment Analytics", "ATS Scoring"]}
          meta={`${totalApplications} total applicants • ${todayApplicants || 0} today`}
        />

        <div className="w-full flex-1 space-y-8">
          {/* Enhanced Filter Bar */}
          <div className="w-full mb-8">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200/60 dark:border-gray-700/60 p-6">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                {/* Left side - Search and Filters */}
                <div className="flex flex-col sm:flex-row gap-4 flex-1">
                  {/* Search Input */}
                  <div className="relative flex-1 max-w-md">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                    </div>
                    <input
                      type="text"
                      placeholder="Search applicants..."
                      value={filterQuery}
                      onChange={(e) => setFilterQuery(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent transition-all duration-200"
                    />
                  </div>

                  {/* Filter Dropdown */}
                  <div className="relative">
                    <button
                      onClick={() => setShowFilterField(!showFilterField)}
                      className="flex items-center gap-2 px-4 py-3 bg-gradient-to-r from-[#F5E6BE] to-[#F5E6BE]/80 dark:from-[#D4AF37]/20 dark:to-[#D4AF37]/30 border border-[#D4AF37]/40 dark:border-[#D4AF37]/50 rounded-xl text-[#D4AF37] dark:text-[#F5E6BE] hover:from-[#F5E6BE]/80 hover:to-[#F5E6BE] dark:hover:from-[#D4AF37]/30 dark:hover:to-[#D4AF37]/40 transition-all duration-200 font-medium"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.207A1 1 0 013 6.5V4z" />
                      </svg>
                      Filters
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
                      }}
                      className="appearance-none bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-600 border border-gray-200 dark:border-gray-600 rounded-xl px-4 py-3 pr-8 text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent transition-all duration-200 font-medium cursor-pointer"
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
                    <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                      <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Right side - Action Buttons */}
                <div className="flex items-center gap-3">
                  {/* Upload Button */}
                  <button
                    onClick={handleUploadClick}
                    disabled={isUploading}
                    className="flex items-center gap-2 px-4 py-3 bg-gradient-to-r from-[#D4AF37] to-[#BF9B63] hover:from-[#BF9B63] hover:to-[#D4AF37] disabled:bg-gray-400 disabled:cursor-not-allowed text-white rounded-xl font-medium transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 disabled:hover:translate-y-0"
                  >
                    {isUploading ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        Uploading... ({uploadProgress}%)
                      </>
                    ) : (
                      <>
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                        </svg>
                        Upload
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

                  {/* Export Button */}
                  <button
                    onClick={handleExportClick}
                    className="flex items-center gap-2 px-4 py-3 bg-gradient-to-r from-[#D4AF37] to-[#BF9B63] hover:from-[#BF9B63] hover:to-[#D4AF37] text-white rounded-xl font-medium transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5"
                    aria-label="Export Data"
                  >
                    <Download className="w-4 h-4" />
                    Export
                  </button>


                  {/* Refresh Button */}
                  <button
                    onClick={() => { if (typeof window !== 'undefined') window.location.reload(); }}
                    className="flex items-center gap-2 px-4 py-3 bg-gradient-to-r from-[#D4AF37] to-[#BF9B63] hover:from-[#BF9B63] hover:to-[#D4AF37] text-white rounded-xl font-medium transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                    Refresh
                  </button>
                </div>
              </div>

              {/* Advanced Filters Panel */}
              {showFilterField && (
                <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Job Category</label>
                      <select className="w-full px-3 py-2 border border-gray-200 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#D4AF37]">
                        <option value="">All Categories</option>
                        <option value="software-developer">Software Developer</option>
                        <option value="hr">Human Resources</option>
                        <option value="designer">UI/UX Designer</option>
                        <option value="manager">Project Manager</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Experience Level</label>
                      <select className="w-full px-3 py-2 border border-gray-200 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#D4AF37]">
                        <option value="">All Levels</option>
                        <option value="0-1">0-1 years</option>
                        <option value="2-3">2-3 years</option>
                        <option value="4-5">4-5 years</option>
                        <option value="6+">6+ years</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Priority Level</label>
                      <select className="w-full px-3 py-2 border border-gray-200 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#D4AF37]">
                        <option value="">All Priorities</option>
                        <option value="high">High (8-10)</option>
                        <option value="medium">Medium (4-7)</option>
                        <option value="low">Low (0-3)</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">ATS Score</label>
                      <select className="w-full px-3 py-2 border border-gray-200 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#D4AF37]">
                        <option value="">All Scores</option>
                        <option value="high">High (80-100)</option>
                        <option value="medium">Medium (50-79)</option>
                        <option value="low">Low (0-49)</option>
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
                    <button className="px-6 py-2 bg-gradient-to-r from-[#D4AF37] to-[#BF9B63] hover:from-[#BF9B63] hover:to-[#D4AF37] text-white rounded-lg font-medium transition-all duration-200">
                      Apply Filters
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
          {/* KPI Cards - Matching Reference Dashboard */}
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
                    ...getGlassCard(theme),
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
          {/* Enhanced Charts Section */}
          {/* Bar chart full width */}
          <div className="mb-6 w-full">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-200/60 dark:border-gray-700/60 p-8 overflow-hidden relative">
              {/* Enhanced Header */}
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 bg-[#D4AF37] rounded-2xl flex items-center justify-center shadow-lg">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M3 13h2v-2H3v2zm0 4h2v-2H3v2zm0-8h2V7H3v2zm4 4h14v-2H7v2zm0 4h14v-2H7v2zM7 7v2h14V7H7z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">Applications by Job Category</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Distribution of applications across different job categories</p>
                </div>
              </div>
              {barData.length > 0 && barData.some(item => item.value > 0) ? (
                <BarChartOne data={barData} />
              ) : (
                <div className="flex items-center justify-center h-48 sm:h-64 text-gray-500">
                  <div className="text-center">
                    <svg className="mx-auto h-8 w-8 sm:h-12 sm:w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2z" />
                    </svg>
                    <p className="mt-2 text-sm">No data available</p>
                    <p className="text-xs text-gray-400">No applications found for the selected criteria</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
        {/* Enhanced Pie and Donut charts side by side */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-200/60 dark:border-gray-700/60 p-8 overflow-hidden relative">
            {/* Enhanced Header */}
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-[#D4AF37] rounded-2xl flex items-center justify-center shadow-lg">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">Applicants Experience</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">Distribution by years of experience</p>
              </div>
            </div>
            <div className="w-full flex justify-center">
              <div className="w-full max-w-xs sm:max-w-[320px] h-64 sm:h-80">
                {pieSeries.some(value => value > 0) ? (
                  <ReactApexChart
                    options={{
                      labels: pieLabels,
                      legend: { position: "bottom" },
                      chart: { type: "pie", toolbar: { show: false }, height: 300 },
                      colors: ["#D4AF37", "#BF9B63", "#C8A45A", "#C3A878"],
                      dataLabels: {
                        enabled: true,
                        style: { fontSize: '10px', fontWeight: '500' },
                        dropShadow: { enabled: false },
                        formatter: (val: number) => (val < 3 ? '' : val.toFixed(1) + '%'),
                      },
                      responsive: [{
                        breakpoint: 480,
                        options: {
                          chart: { width: '100%', height: 250 },
                          legend: { position: "bottom" }
                        }
                      }],
                      tooltip: { enabled: true },
                    }}
                    series={pieSeries}
                    type="pie"
                    width="100%"
                    height={300}
                  />
                ) : (
                  <div className="flex items-center justify-center h-full text-gray-500">
                    <div className="text-center">
                      <svg className="mx-auto h-8 w-8 sm:h-12 sm:w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2z" />
                      </svg>
                      <p className="mt-2 text-sm">No data available</p>
                      <p className="text-xs text-gray-400">No experience data found</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-200/60 dark:border-gray-700/60 p-8 overflow-hidden relative">
          {/* Enhanced Header */}
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 bg-[#D4AF37] rounded-2xl flex items-center justify-center shadow-lg">
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z" />
              </svg>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">Priority Wise Applicants</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">Distribution by priority levels</p>
            </div>
          </div>
          <div className="w-full flex justify-center">
            <div className="w-full max-w-xs sm:max-w-[320px] h-64 sm:h-80">
              {donutSeries.some(value => value > 0) ? (
                <ReactApexChart
                  options={{
                    labels: donutLabels,
                    legend: { position: "bottom" },
                    chart: { type: "donut", toolbar: { show: false }, height: 300 },
                    colors: ["#D4AF37", "#BF9B63", "#C8A45A"],
                    dataLabels: {
                      enabled: true,
                      style: { fontSize: '10px', fontWeight: '500' },
                      dropShadow: { enabled: false },
                      formatter: (val: number) => (val < 3 ? '' : val.toFixed(1) + '%'),
                    },
                    responsive: [{
                      breakpoint: 480,
                      options: {
                        chart: { width: '100%', height: 250 },
                        legend: { position: "bottom" }
                      }
                    }],
                    tooltip: { enabled: true },
                  }}
                  series={donutSeries}
                  type="donut"
                  width="100%"
                  height={300}
                />
              ) : (
                <div className="flex items-center justify-center h-full text-gray-500">
                  <div className="text-center">
                    <svg className="mx-auto h-8 w-8 sm:h-12 sm:w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2z" />
                    </svg>
                    <p className="mt-2 text-sm">No data available</p>
                    <p className="text-xs text-gray-400">No priority data found</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div >
  );
}
