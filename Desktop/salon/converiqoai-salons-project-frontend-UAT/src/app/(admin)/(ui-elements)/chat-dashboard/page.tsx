'use client';
import React, { useEffect, useState, useRef, useMemo, useCallback } from 'react';
import {
  MessageCircle,
  Bot,
  User,
  AlertCircle,
  ArrowLeft,
} from 'lucide-react';
// Removed unused PageHeader import
import LineChartOne from '@/components/charts/line/LineChartOne';
import BarChartOne from '@/components/charts/bar/BarChartOne';
import DashboardHeader from '@/components/header/DashboardHeader';
import { useTheme } from '@/context/ThemeContext';
import { getGlamourColors, getBackgroundStyle, getGlassCard, playfair, inter } from '@/utils/glamourTheme';
// Removed unused ActionBar import
// --- TYPE DEFINITIONS ---
type Message = {
  id: string;
  sender: 'user' | 'bot' | 'system';
  text: string;
  timestamp: string;
  responseTime?: number;
};



type ChatSession = {
  session_id: string;
  title: string;
  created_at: string;
  updated_at?: string;
  last_modified?: string;
  timestamp?: string;
  date?: string;
  latest_timestamp?: string; // Latest timestamp from conversation history
  messages: Message[];
  tags: string[];
  domain: string; // <-- Add domain property
};
// --- FILTER STATE AND LOGIC ---
const useChatFilters = () => {
  const [filterQuery, setFilterQuery] = useState("");
  const [timelineFilter, setTimelineFilter] = useState('');
  const [pendingCustomRange, setPendingCustomRange] = useState<[Date | null, Date | null]>([null, null]);
  const [showFilterField, setShowFilterField] = useState(false);
  const [showCustomPopover, setShowCustomPopover] = useState(false);
  const customPopoverRef = useRef<HTMLDivElement | null>(null);
  // Click outside to close custom popover (like overview dashboard)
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
  return {
    filterQuery,
    setFilterQuery,
    timelineFilter,
    setTimelineFilter,
    pendingCustomRange,
    setPendingCustomRange,
    showFilterField,
    setShowFilterField,
    showCustomPopover,
    setShowCustomPopover,
    customPopoverRef,
  };
};
const BACKEND_URL = process.env.NEXT_PUBLIC_API_URL;
if (!BACKEND_URL) {
  throw new Error('NEXT_PUBLIC_API_URL environment variable is not set');
}
const ChatVolumeOverTimeChart: React.FC<{ timelineFilter: string; pendingCustomRange: [Date | null, Date | null] }> = ({ timelineFilter, pendingCustomRange }) => {
  const { theme } = useTheme();
  const [series] = useState<{ name: string; data: number[] }[]>([]);
  const [data, setData] = useState<{ duration: number; timestamp: string }[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  useEffect(() => {
    setIsLoading(true);
    // Use multiple endpoints for line chart to get data from different domains
    const endpoints = [
      BACKEND_URL + "/dashboard/domain/hair_salon/chat-volume-over-time",
      BACKEND_URL + "/dashboard/domain/domain_1/chat-volume-over-time",
      BACKEND_URL + "/dashboard/domain/domain_2/chat-volume-over-time",
      BACKEND_URL + "/dashboard/domain/domain_3/chat-volume-over-time"
    ];
    const tryEndpoint = async (url: string) => {
      try {
        const response = await fetch(url, { headers: { 'accept': 'application/json' } });
        if (response.ok) {
          const data = await response.json();
          return data;
        }
      } catch {
        // ignore
      }
      return null;
    };
    // Helper function to get date range based on filter
    const getDateRange = (filter: string) => {
      const now = new Date();
      let start: Date | null = null;
      let end: Date | null = null;
      switch (filter) {
        case 'today':
          start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
          end = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
          break;
        case 'yesterday':
          start = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
          end = new Date(now.getFullYear(), now.getMonth(), now.getDate());
          break;
        case 'thisweek':
          const dayOfWeek = now.getDay();
          const diff = now.getDate() - dayOfWeek + (dayOfWeek === 0 ? -6 : 1);
          start = new Date(now.getFullYear(), now.getMonth(), diff);
          end = new Date(now.getFullYear(), now.getMonth(), diff + 7);
          break;
        case 'thismonth':
          start = new Date(now.getFullYear(), now.getMonth(), 1);
          end = new Date(now.getFullYear(), now.getMonth() + 1, 1);
          break;
        case 'lastweek':
          const lastWeekDayOfWeek = now.getDay();
          const lastWeekDiff = now.getDate() - lastWeekDayOfWeek - 6;
          start = new Date(now.getFullYear(), now.getMonth(), lastWeekDiff);
          end = new Date(now.getFullYear(), now.getMonth(), lastWeekDiff + 7);
          break;
        case 'custom':
          if (pendingCustomRange[0] && pendingCustomRange[1]) {
            start = new Date(pendingCustomRange[0]);
            end = new Date(pendingCustomRange[1]);
            end.setHours(23, 59, 59, 999);
          }
          break;
        default:
          return { start: null, end: null };
      }
      return { start, end };
    };
    const isDateInRange = (dateStr: string, start: Date | null, end: Date | null) => {
      if (!start || !end) return true;
      try {
        const itemDate = new Date(dateStr);
        return itemDate >= start && itemDate < end;
      } catch {
        return false;
      }
    };
    const fetchData = async () => {
      const successfulResponses: Array<{ data: Array<{ count: number; date: string;[key: string]: unknown }> }> = [];
      for (const endpoint of endpoints) {
        const data = await tryEndpoint(endpoint);
        if (data && Array.isArray(data.data)) {
          successfulResponses.push(data);
        }
      }
      if (successfulResponses.length > 0) {
        const { start, end } = getDateRange(timelineFilter);
        const aggregatedData: { [key: string]: number } = {};
        successfulResponses.forEach(response => {
          response.data.forEach((item: { count: number; date: string;[key: string]: unknown }) => {
            if (isDateInRange(item.date, start, end)) {
              const date = new Date(item.date);
              const month = String(date.getMonth() + 1).padStart(2, '0');
              const day = String(date.getDate()).padStart(2, '0');
              const timestamp = month + "-" + day;
              aggregatedData[timestamp] = (aggregatedData[timestamp] || 0) + item.count;
            }
          });
        });
        const chartData = Object.entries(aggregatedData)
          .map(([timestamp, count]) => ({ duration: count, timestamp }))
          .sort((a, b) => new Date("2024-" + a.timestamp).getTime() - new Date("2024-" + b.timestamp).getTime());
        setData(chartData);
      } else {
        setData([]);
      }
      setIsLoading(false);
    };
    fetchData();
  }, [timelineFilter, pendingCustomRange]);
  return (
    <div className="col-span-12 rounded-2xl bg-gradient-to-br from-white via-white to-gray-50/30 p-6 shadow-xl border-0 overflow-hidden backdrop-blur-sm relative xl:col-span-12 w-full" style={theme === "dark" ? getGlassCard(theme, "soft") : {}}>
      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 rounded-lg bg-[#F5E6BE] dark:bg-[#D4AF37]/30">
            <svg className="w-5 h-5 text-[#D4AF37] dark:text-[#F5E6BE]" fill="currentColor" viewBox="0 0 24 24">
              <path d="M3 13h2v-2H3v2zm0 4h2v-2H3v2zm0-8h2V7H3v2zm4 4h14v-2H7v2zm0 4h14v-2H7v2zM7 7v2h14V7H7z" />
            </svg>
          </div>
          <h5 className="text-lg sm:text-xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent" style={theme === "dark" ? { background: "linear-gradient(to right, #F5E6BE, #C8B89A)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" } : {}}>Chat Volume</h5>
        </div>
        {isLoading ? (
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#D4AF37]"></div>
          </div>
        ) : data.length > 0 ? (
          <LineChartOne data={data} series={series} />
        ) : (
          <div className="flex flex-col items-center justify-center p-8 bg-gray-50 dark:bg-gray-800 rounded-xl border border-dashed border-gray-300 dark:border-gray-700 h-64">
            <svg className="w-12 h-12 text-gray-400 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-gray-500 font-medium">No chat volume data available</p>
            <p className="text-sm text-gray-400 mt-1">Check your API connection or filters</p>
          </div>
        )}
      </div>
    </div>
  );
};
const ChatVolumeBarChart: React.FC<{ timelineFilter: string; pendingCustomRange: [Date | null, Date | null] }> = ({ timelineFilter, pendingCustomRange }) => {
  const { theme } = useTheme();
  const [barData, setBarData] = useState<{ label: string; value: number }[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  useEffect(() => {
    setIsLoading(true);
    // Use multiple endpoints for bar chart to get data from different domains
    const endpoints = [
      BACKEND_URL + "/dashboard/domain/domain_1/chat-volume-heatmap",
      BACKEND_URL + "/dashboard/domain/domain_2/chat-volume-heatmap",
      BACKEND_URL + "/dashboard/domain/domain_3/chat-volume-heatmap"
    ];
    const tryEndpoint = async (url: string) => {
      try {
        const response = await fetch(url, { headers: { 'accept': 'application/json' } });
        if (response.ok) {
          const data = await response.json();
          console.log(`Bar chart API response from ${url}:`, data);
          return data;
        }
      } catch (error) {
        console.log(`Failed to fetch from ${url}:`, error);
      }
      return null;
    };
    // Helper function to get hour range based on filter for bar chart
    const getHourRange = (filter: string) => {
      switch (filter) {
        case 'today':
          // Show business hours for today (9 AM to 6 PM)
          return { start: 9, end: 18 };
        case 'yesterday':
          // Show business hours for yesterday (9 AM to 6 PM)
          return { start: 9, end: 18 };
        case 'last12':
          // Show peak hours for last 12 hours (7 AM to 9 PM)
          return { start: 7, end: 22 };
        case 'custom':
          // For custom range, show business hours (9 AM to 6 PM)
          return { start: 9, end: 18 };
        default:
          // For 'all' or empty filter, show all hours
          return { start: 0, end: 24 };
      }
    };
    // Try each endpoint and aggregate data from all successful responses
    const fetchData = async () => {
      const successfulResponses: Array<{
        data: Array<{
          hour?: number;
          hour_label?: string;
          count?: number;
          intensity?: number;
          label?: string;
          value?: number;
          date?: string;
          [key: string]: unknown;
        }>
      }> = [];

      // Fetch from all endpoints
      for (const endpoint of endpoints) {
        const data = await tryEndpoint(endpoint);
        if (data && Array.isArray(data.data)) {
          successfulResponses.push(data);
          console.log(`Successfully fetched bar chart data from ${endpoint}:`, data);
        } else {
          console.log(`No valid bar chart data from ${endpoint}:`, data);
        }
      }
      if (successfulResponses.length > 0) {
        // Get hour range based on current filter
        const { start: hourStart, end: hourEnd } = getHourRange(timelineFilter);
        console.log(`Filtering bar chart data with hour range:`, {
          filter: timelineFilter,
          start: hourStart,
          end: hourEnd
        });
        // The API response contains hourly data with hour, hour_label, count, and intensity
        const aggregatedData: { [key: string]: number } = {};

        successfulResponses.forEach(response => {
          response.data.forEach((item: {
            hour?: number;
            hour_label?: string;
            count?: number;
            intensity?: number;
            label?: string;
            value?: number;
            date?: string;
            [key: string]: unknown;
          }) => {
            // If custom selected and item has a date, filter by selected range
            if (timelineFilter === 'custom' && pendingCustomRange[0] && pendingCustomRange[1] && item.date) {
              try {
                const d = new Date(item.date);
                const startD = new Date(pendingCustomRange[0]);
                const endD = new Date(pendingCustomRange[1]);
                endD.setHours(23, 59, 59, 999);
                if (!(d >= startD && d <= endD)) {
                  return; // skip out-of-range items
                }
              } catch { }
            }
            // Filter by hour range
            const hour = item.hour || 0;
            let isInHourRange = false;

            if (hourStart <= hourEnd) {
              // Normal range (e.g., 9-18 for business hours)
              isInHourRange = hour >= hourStart && hour < hourEnd;
            } else {
              // Wrapped range (e.g., 22-7 for off hours)
              isInHourRange = hour >= hourStart || hour < hourEnd;
            }

            if (isInHourRange) {
              const label = item.hour_label || ("Hour " + item.hour) || item.label || '';
              const value = item.count || item.value || 0;

              if (aggregatedData[label]) {
                aggregatedData[label] += value;
              } else {
                aggregatedData[label] = value;
              }
            }
          });
        });
        // Convert aggregated data to chart format
        const chartData = Object.entries(aggregatedData).map(([label, value]) => ({
          label: label,
          value: value,
        }));
        console.log('Filtered bar chart data:', chartData);
        console.log("Filter applied: " + timelineFilter + ", Data points: " + chartData.length);
        setBarData(chartData);
      } else {
        console.log('No successful responses from any endpoint for bar chart');
        setBarData([]);
      }

      setIsLoading(false);
    };
    fetchData();
  }, [timelineFilter, pendingCustomRange]);
  return (
    <div className="col-span-12 rounded-2xl bg-gradient-to-br from-white via-white to-gray-50/30 p-6 shadow-xl border-0 overflow-hidden backdrop-blur-sm relative xl:col-span-12 w-full" style={theme === "dark" ? getGlassCard(theme, "soft") : {}}>
      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 rounded-lg bg-[#F5E6BE] dark:bg-[#D4AF37]/30">
            <svg className="w-5 h-5 text-[#D4AF37] dark:text-[#F5E6BE]" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z" />
            </svg>
          </div>
          <h5 className="text-lg sm:text-xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent" style={theme === "dark" ? { background: "linear-gradient(to right, #F5E6BE, #C8B89A)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" } : {}}>Volume by Hours</h5>
        </div>
        {isLoading ? (
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#D4AF37]"></div>
          </div>
        ) : barData.length > 0 ? (
          <div className="w-full h-48 sm:h-56 md:h-64 lg:h-72 xl:h-80">
            <BarChartOne data={barData} hideLegend={true} />
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center p-8 bg-gray-50 dark:bg-gray-800 rounded-xl border border-dashed border-gray-300 dark:border-gray-700 h-48 sm:h-56 md:h-64 lg:h-72 xl:h-80">
            <svg className="w-12 h-12 text-gray-400 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
            <p className="text-gray-500 font-medium">No hourly data available</p>
          </div>
        )}
      </div>
    </div>
  );
};
// --- MAIN DASHBOARD COMPONENT ---
export default function ChatDashboardPage() {
  const { theme } = useTheme();
  const themeColors = getGlamourColors(theme);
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
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [filteredSessions, setFilteredSessions] = useState<ChatSession[]>([]);
  const [activeSession, setActiveSession] = useState<ChatSession | null>(null);
  const [loading, setLoading] = useState(true);
  const [showChatOnMobile, setShowChatOnMobile] = useState(false);
  const [showHelp] = useState(false);

  // Defer dynamic time to client to avoid hydration mismatch
  const [mounted, setMounted] = useState(false);
  const [metaTime, setMetaTime] = useState<string>("");
  useEffect(() => {
    setMounted(true);
    const update = () => setMetaTime(new Date().toLocaleTimeString());
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  // File upload functionality
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  // Use the filter hook
  const filterState = useChatFilters();
  // Filter sessions based on current filter state
  useEffect(() => {
    let filtered = [...sessions];
    // Timeline filter
    if (filterState.timelineFilter && filterState.timelineFilter !== 'all') {
      const now = new Date();
      let start: Date | null = null;
      let end: Date | null = null;
      if (filterState.timelineFilter === 'today') {
        start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        end = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
      } else if (filterState.timelineFilter === 'yesterday') {
        start = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
        end = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      } else if (filterState.timelineFilter === 'thisweek') {
        const dayOfWeek = now.getDay();
        const diff = now.getDate() - dayOfWeek + (dayOfWeek === 0 ? -6 : 1);
        start = new Date(now.getFullYear(), now.getMonth(), diff);
        end = new Date(now.getFullYear(), now.getMonth(), diff + 7);
      } else if (filterState.timelineFilter === 'thismonth') {
        start = new Date(now.getFullYear(), now.getMonth(), 1);
        end = new Date(now.getFullYear(), now.getMonth() + 1, 1);
      } else if (filterState.timelineFilter === 'lastweek') {
        const dayOfWeek = now.getDay();
        const diff = now.getDate() - dayOfWeek - 6;
        start = new Date(now.getFullYear(), now.getMonth(), diff);
        end = new Date(now.getFullYear(), now.getMonth(), diff + 7);
      } else if (filterState.timelineFilter === 'custom' && filterState.pendingCustomRange[0] && filterState.pendingCustomRange[1]) {
        start = new Date(filterState.pendingCustomRange[0]);
        end = new Date(filterState.pendingCustomRange[1]);
        end.setHours(23, 59, 59, 999);
      }
      if (start && end) {
        filtered = filtered.filter(session => {
          // Try to get the latest date from available fields
          const possibleDates = [
            session.latest_timestamp,
            session.created_at,
            session.updated_at,
            session.last_modified,
            session.timestamp,
            session.date
          ].filter(Boolean);

          if (possibleDates.length === 0) return false;

          // Find the most recent date
          let latestDate = null;
          let latestTimestamp = 0;

          for (const dateStr of possibleDates) {
            try {
              if (typeof dateStr === 'string') {
                const date = new Date(dateStr);
                if (!isNaN(date.getTime())) {
                  const timestamp = date.getTime();
                  if (timestamp > latestTimestamp) {
                    latestTimestamp = timestamp;
                    latestDate = date;
                  }
                } else {
                  // Try parsing as timestamp
                  const timestamp = parseInt(dateStr);
                  if (!isNaN(timestamp) && timestamp > latestTimestamp) {
                    latestTimestamp = timestamp;
                    latestDate = new Date(timestamp);
                  }
                }
              }
            } catch (error) {
              console.log('Error parsing date:', dateStr, error);
            }
          }

          if (latestDate) {
            return latestDate >= start && latestDate < end;
          }

          return false;
        });
      }
    }
    // Field filter
    if (filterState.filterQuery.trim()) {
      const q = filterState.filterQuery.trim().toLowerCase();
      filtered = filtered.filter((session) => {
        // Search in title by default since we removed specific filter options
        return session.title?.toLowerCase().includes(q);
      });
    }
    setFilteredSessions(filtered);
  }, [sessions, filterState.filterQuery, filterState.timelineFilter, filterState.pendingCustomRange]);
  // Fetch all sessions from all domains on mount
  useEffect(() => {
    setLoading(true);
    Promise.all([
      fetch(BACKEND_URL + "/dashboard/domain/hair_salon/sessions", { headers: { 'accept': 'application/json' } }).then(res => res.json()).catch((err) => { console.error('hair_salon error', err); return { sessions: [] }; }),
      fetch(BACKEND_URL + "/dashboard/domain/domain_1/sessions", { headers: { 'accept': 'application/json' } }).then(res => res.json()).catch((err) => { console.error('domain_1 error', err); return { sessions: [] }; }),
      fetch(BACKEND_URL + "/dashboard/domain/domain_2/sessions", { headers: { 'accept': 'application/json' } }).then(res => res.json()).catch((err) => { console.error('domain_2 error', err); return { sessions: [] }; }),
      fetch(BACKEND_URL + "/dashboard/domain/domain_3/sessions", { headers: { 'accept': 'application/json' } }).then(res => res.json()).catch((err) => { console.error('domain_3 error', err); return { sessions: [] }; }),
    ])
      .then(async ([sessionsHair, sessions1, sessions2, sessions3]) => {
        const allSessions = [
          ...(Array.isArray(sessionsHair?.sessions) ? sessionsHair.sessions.map((s: Record<string, unknown>) => ({ ...s, domain: 'hair_salon' })) : []),
          ...(Array.isArray(sessions1?.sessions) ? sessions1.sessions.map((s: Record<string, unknown>) => ({ ...s, domain: 'domain_1' })) : []),
          ...(Array.isArray(sessions2?.sessions) ? sessions2.sessions.map((s: Record<string, unknown>) => ({ ...s, domain: 'domain_2' })) : []),
          ...(Array.isArray(sessions3?.sessions) ? sessions3.sessions.map((s: Record<string, unknown>) => ({ ...s, domain: 'domain_3' })) : []),
        ];

        const finalSessions = allSessions;

        // Fetch conversation details for each session to get the latest timestamp
        const sessionsWithDates = await Promise.allSettled(
          finalSessions.map(async (session) => {
            try {
              // Add timeout to prevent hanging requests
              const controller = new AbortController();
              const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 second timeout

              const response = await fetch(BACKEND_URL + "/dashboard/domain/" + session.domain + "/session/" + encodeURIComponent(session.session_id), {
                headers: { 'accept': 'application/json' },
                signal: controller.signal
              });

              clearTimeout(timeoutId);

              if (!response.ok) {
                console.warn("Failed to fetch session details for " + session.session_id + ": " + response.status);
                return {
                  ...session,
                  latest_timestamp: null
                };
              }

              const data = await response.json();

              // Get the latest timestamp from conversation history
              let latestTimestamp = null;
              if (data.conversation?.history && Array.isArray(data.conversation.history)) {
                const timestamps = data.conversation.history
                  .map((item: { timestamp: string }) => item.timestamp)
                  .filter(Boolean);

                if (timestamps.length > 0) {
                  // Find the latest timestamp
                  let latestTime = 0;
                  for (const timestamp of timestamps) {
                    try {
                      const date = new Date(timestamp);
                      if (!isNaN(date.getTime()) && date.getTime() > latestTime) {
                        latestTime = date.getTime();
                        latestTimestamp = timestamp;
                      }
                    } catch (error) {
                      console.log('Error parsing timestamp:', timestamp, error);
                    }
                  }
                }
              }

              return {
                ...session,
                latest_timestamp: latestTimestamp
              };
            } catch (error) {
              if (error instanceof Error && error.name === 'AbortError') {
                console.warn("Timeout fetching details for session " + session.title);
              } else {
                console.warn(`Error fetching details for session ${session.title}:`, error);
              }
              return {
                ...session,
                latest_timestamp: null
              };
            }
          })
        );

        // Extract successful results and filter out failed ones
        const successfulSessions = sessionsWithDates
          .filter((result): result is PromiseFulfilledResult<ChatSession> => result.status === 'fulfilled')
          .map(result => result.value);

        const failedSessions = sessionsWithDates
          .filter((result): result is PromiseRejectedResult => result.status === 'rejected')
          .map(result => result.reason);

        if (failedSessions.length > 0) {
          console.warn('Some session details failed to fetch:', failedSessions.length);
        }

        // Debug: Log the first session to see the date format
        if (successfulSessions.length > 0) {
          console.log('First session data:', successfulSessions[0]);
          console.log('latest_timestamp value:', successfulSessions[0].latest_timestamp);
        }

        // Reverse the order of sessions to show newest first
        const reversedSessions = successfulSessions.length > 0 ? successfulSessions.reverse() : [];
        setSessions(reversedSessions);
      })
      .catch(err => {
        console.error("Failed to fetch sessions:", err);
        setSessions([]);
      })
      .finally(() => setLoading(false));
  }, []);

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

      const response = await fetch(`${BACKEND_URL}/domain/domain_3/upload`, {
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

  // Fetch details for a specific session
  const fetchSessionDetails = (session: ChatSession) => {
    setLoading(true);

    // Add timeout to prevent hanging requests
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 second timeout


    fetch(BACKEND_URL + "/dashboard/domain/" + session.domain + "/session/" + encodeURIComponent(session.session_id), {
      headers: { 'accept': 'application/json' },
      signal: controller.signal
    })
      .then(async res => {
        clearTimeout(timeoutId);
        if (!res || !res.ok) {
          return null; // defer to fallback below
        }
        try {
          return await res.json();
        } catch {
          return null;
        }
      })
      .then(data => {
        console.log('Session details response:', data); // Debug log

        // Map backend response to frontend format
        if (!data) {
          setActiveSession({
            session_id: session.session_id,
            title: session.title,
            created_at: session.created_at,
            messages: [],
            tags: [],
            domain: session.domain,
          });
          return;
        }
        const conversation = data.conversation || data;
        const messages: Message[] = [];

        // Handle different possible response structures
        const history = conversation?.history || conversation?.messages || [];

        if (Array.isArray(history)) {
          history.forEach((item: Record<string, unknown>, idx: number) => {
            // Handle different message formats
            const query = String(item.query || item.message || item.user_message || item.text || '');
            const response = String(item.response || item.bot_message || item.reply || '');
            const timestamp = String(item.timestamp || new Date().toISOString());

            // Only add user message if there's content
            if (query && query.trim()) {
              messages.push({
                id: `${idx}-user`,
                sender: 'user',
                text: query,
                timestamp: timestamp,
              });
            }

            // Only add bot message if there's content
            if (response && response.trim()) {
              messages.push({
                id: `${idx}-bot`,
                sender: 'bot',
                text: response,
                timestamp: timestamp,
              });
            }
          });
        }

        console.log('Processed messages:', messages); // Debug log

        setActiveSession({
          session_id: session.session_id,
          title: conversation?.title || session.title || 'Chat Session',
          created_at: session.created_at,
          messages,
          tags: conversation?.tags || [],
          domain: conversation?.domain || session.domain,
        });
      })
      .catch(err => {
        clearTimeout(timeoutId);
        if (err instanceof Error && err.name === 'AbortError') {
          console.warn("Session details fetch timed out");
        } else {
          console.error("Failed to fetch session details:", err);
        }

        // Set a fallback session with empty messages instead of null
        setActiveSession({
          session_id: session.session_id,
          title: session.title,
          created_at: session.created_at,
          messages: [],
          tags: [],
          domain: session.domain,
        });
      })
      .finally(() => setLoading(false));
  };

  const getSenderIcon = (sender: Message['sender']) => {
    switch (sender) {
      case 'user':
        return <User className="h-6 w-6 text-[#D4AF37]" />;
      case 'bot':
        return <Bot className="h-6 w-6 text-[#BF9B63]" />;
      case 'system':
        return <AlertCircle className="h-6 w-6 text-gray-500" />;
      default:
        return null;
    }
  };
  // Handle session selection with mobile view management
  const handleSessionSelect = (session: ChatSession) => {
    fetchSessionDetails(session);
    // On mobile, show the chat view
    if (window.innerWidth < 768) {
      setShowChatOnMobile(true);
    }
  };
  // Handle back button on mobile
  const handleBackToThreads = () => {
    setShowChatOnMobile(false);
  };
  // removed duplicate metaTime/mounted (handled above)

  return (
    <div className="relative min-h-screen overflow-hidden" style={getBackgroundStyle(theme)}>
      <div className="relative z-10 w-full p-4 md:p-6 space-y-6">
        {/* Chat Dashboard Header */}
        <div className="mb-8">
          <DashboardHeader
            title="Chat Intelligence Dashboard"
            subtitle="Monitor conversations, resolution speed, and AI agent performance in one luxury console."
            icon={() => (
              <svg className="w-6 h-6 sm:w-8 sm:h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20 2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h4l4 4 4-4h4c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z" />
              </svg>
            )}
            size="lg"
            breadcrumbs={[
              { label: 'Home', href: '/Home' },
              { label: 'Chat Dashboard' }
            ]}
            badges={["Conversational AI", "Guest Inbox"]}
            meta={mounted ? `Monitoring ${filteredSessions.length} sessions • ${metaTime}` : `Monitoring ${filteredSessions.length} sessions`}
          />
        </div>

        {/* Enhanced Help Panel */}
        {showHelp && (
          <div className="bg-white/90 backdrop-blur-md border border-gray-200 rounded-2xl p-6 shadow-xl mt-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Quick Tips</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Use search to find specific chat sessions quickly</li>
                  <li>• Filter by timeline to analyze conversations by date ranges</li>
                  <li>• Monitor response times to optimize chatbot performance</li>
                  <li>• Track conversation patterns across different domains</li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Features</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Real-time chat session monitoring</li>
                  <li>• Advanced filtering and search capabilities</li>
                  <li>• Performance analytics and insights</li>
                  <li>• Multi-domain conversation tracking</li>
                </ul>
              </div>
            </div>
          </div>
        )}

        <div className="w-full max-w-7xl mx-auto space-y-8">
          {/* Enhanced Filters Section */}
          <div className="w-full mb-8">
            <div className="bg-white rounded-2xl shadow-lg border border-gray-200/60 p-6" style={theme === "dark" ? getGlassCard(theme, "soft") : {}}>
              <div className="flex flex-col lg:flex-row gap-4 items-center">
                {/* Search Input */}
                <div className="flex-1 w-full lg:w-auto">
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                    </div>
                    <input
                      type="text"
                      value={filterState.filterQuery}
                      onChange={(e) => filterState.setFilterQuery(e.target.value)}
                      placeholder="Search sessions"
                      className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent transition-all duration-200 shadow-sm"
                      style={theme === "dark" ? {
                        borderColor: themeColors.border,
                        background: themeColors.panel,
                        color: themeColors.text,
                      } : {}}
                      onFocus={(e) => {
                        if (theme === "dark") {
                          e.target.style.borderColor = themeColors.borderGold;
                        }
                      }}
                      onBlur={(e) => {
                        if (theme === "dark") {
                          e.target.style.borderColor = themeColors.border;
                        }
                      }}
                    />
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  {/* Filters Button - Gold */}
                  <button
                    onClick={() => filterState.setShowFilterField(!filterState.showFilterField)}
                    className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#D4AF37] to-[#BF9B63] hover:from-[#BF9B63] hover:to-[#D4AF37] text-white rounded-xl shadow-lg hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:ring-offset-2 transition-all duration-300"
                  >
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.707A1 1 0 013 7V4z" />
                    </svg>
                    <span className="font-medium">Filters</span>
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  {/* Upload Button - Gold */}
                  <button
                    onClick={handleUploadClick}
                    disabled={isUploading}
                    className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#D4AF37] to-[#BF9B63] hover:from-[#BF9B63] hover:to-[#D4AF37] disabled:bg-gray-400 disabled:cursor-not-allowed text-white rounded-xl shadow-lg hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:ring-offset-2 transition-all duration-300"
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

                  {/* Refresh Button - Gold */}
                  <button
                    onClick={() => { if (typeof window !== 'undefined') window.location.reload(); }}
                    className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#D4AF37] to-[#BF9B63] hover:from-[#BF9B63] hover:to-[#D4AF37] text-white rounded-xl shadow-lg hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:ring-offset-2 transition-all duration-300"
                  >
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                    <span className="font-medium">Refresh</span>
                  </button>
                </div>
              </div>

              {/* Timeline Filter - Enhanced */}
              {filterState.showFilterField && (
                <div className="mt-6 pt-6 border-t border-gray-200" style={theme === "dark" ? { borderTopColor: themeColors.border } : {}}>
                  <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                    <label className="text-sm font-medium text-gray-700 whitespace-nowrap" style={theme === "dark" ? { color: themeColors.text } : {}}>
                      Timeline Filter:
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {['all', 'today', 'yesterday', 'thisweek', 'thismonth', 'lastweek', 'custom'].map((option, index) => {
                        const colors = [
                          'from-[#D4AF37] to-[#BF9B63] hover:from-[#BF9B63] hover:to-[#D4AF37] shadow-[#D4AF37]/25',
                          'from-[#D4AF37] to-[#C8A45A] hover:from-[#C8A45A] hover:to-[#D4AF37] shadow-[#D4AF37]/25',
                          'from-[#BF9B63] to-[#D4AF37] hover:from-[#D4AF37] hover:to-[#BF9B63] shadow-[#BF9B63]/25',
                          'from-[#C8A45A] to-[#D4AF37] hover:from-[#D4AF37] hover:to-[#C8A45A] shadow-[#C8A45A]/25',
                          'from-[#D4AF37] to-[#F5E6BE] hover:from-[#F5E6BE] hover:to-[#D4AF37] shadow-[#D4AF37]/25',
                          'from-[#BF9B63] to-[#C8A45A] hover:from-[#C8A45A] hover:to-[#BF9B63] shadow-[#BF9B63]/25',
                          'from-[#D4AF37] to-[#BF9B63] hover:from-[#BF9B63] hover:to-[#D4AF37] shadow-[#D4AF37]/25'
                        ];
                        const colorClass = colors[index % colors.length];

                        return (
                          <button
                            key={option}
                            onClick={() => {
                              filterState.setTimelineFilter(option);
                              filterState.setShowCustomPopover(option === 'custom');
                            }}
                            className={`group relative overflow-hidden px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 hover:-translate-y-1 ${filterState.timelineFilter === option
                              ? `bg-gradient-to-r ${colorClass} text-white shadow-lg hover:shadow-xl`
                              : theme === "dark"
                                ? 'text-gray-700 hover:shadow-md'
                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200 hover:shadow-md'
                              }`}
                          >
                            {filterState.timelineFilter === option && (
                              <div className={`absolute inset-0 bg-gradient-to-r ${colorClass.replace('hover:', '')} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
                            )}
                            <span className="relative z-10">{option.charAt(0).toUpperCase() + option.slice(1).replace(/([A-Z])/g, ' $1')}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* KPI Cards Section */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div
              className="relative overflow-hidden rounded-2xl p-6 border transition-all duration-300 min-h-[180px]"
              onMouseEnter={(e) => handleCardHover(e.currentTarget, true)}
              onMouseLeave={(e) => handleCardHover(e.currentTarget, false)}
              style={{
                ...(theme === "dark" ? getGlassCard(theme, "soft") : { background: "#FFFFFF" }),
                borderColor: theme === "dark" ? themeColors.border : "rgba(191,155,99,0.25)",
                boxShadow: cardGlow.base,
              }}
            >
              <div className="flex items-center justify-between mb-6">
                <div className="p-4 rounded-2xl bg-[#F5E6BE] dark:bg-[#D4AF37]/30">
                  <svg className="w-8 h-8 text-[#D4AF37] dark:text-[#F5E6BE]" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20 2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h4l4 4 4-4h4c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z" />
                  </svg>
                </div>
                <div className="text-right">
                  <div className={`text-3xl font-bold ${playfair.className}`} style={theme === "dark" ? { color: themeColors.text } : { color: "#1C1917" }}>
                    {filteredSessions.length}
                  </div>
                  <div className={`text-base sm:text-lg font-medium mt-1 ${inter.className}`} style={theme === "dark" ? { color: themeColors.textMuted } : { color: "#6B6B6B" }}>
                    Total Sessions
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm" style={theme === "dark" ? { color: themeColors.textLabel } : { color: "#6B6B6B" }}>All time</span>
                <div className="flex items-center text-green-500 text-base">
                  <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                  +12%
                </div>
              </div>
            </div>

            <div
              className="relative overflow-hidden rounded-2xl p-6 border transition-all duration-300 min-h-[180px]"
              onMouseEnter={(e) => handleCardHover(e.currentTarget, true)}
              onMouseLeave={(e) => handleCardHover(e.currentTarget, false)}
              style={{
                ...(theme === "dark" ? getGlassCard(theme, "soft") : { background: "#FFFFFF" }),
                borderColor: theme === "dark" ? themeColors.border : "rgba(191,155,99,0.25)",
                boxShadow: cardGlow.base,
              }}
            >
              <div className="flex items-center justify-between mb-6">
                <div className="p-4 rounded-2xl bg-[#F5E6BE] dark:bg-[#D4AF37]/30">
                  <svg className="w-8 h-8 text-[#D4AF37] dark:text-[#F5E6BE]" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                  </svg>
                </div>
                <div className="text-right">
                  <div className={`text-3xl font-bold ${playfair.className}`} style={theme === "dark" ? { color: themeColors.text } : { color: "#1C1917" }}>
                    {activeSession ? '1' : '0'}
                  </div>
                  <div className={`text-base sm:text-lg font-medium mt-1 ${inter.className}`} style={theme === "dark" ? { color: themeColors.textMuted } : { color: "#6B6B6B" }}>
                    Active Chats
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm" style={theme === "dark" ? { color: themeColors.textLabel } : { color: "#6B6B6B" }}>Currently</span>
                <div className="flex items-center text-green-500 text-base">
                  <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                  Live
                </div>
              </div>
            </div>

            <div
              className="relative overflow-hidden rounded-2xl p-6 border transition-all duration-300 min-h-[180px]"
              onMouseEnter={(e) => handleCardHover(e.currentTarget, true)}
              onMouseLeave={(e) => handleCardHover(e.currentTarget, false)}
              style={{
                ...(theme === "dark" ? getGlassCard(theme, "soft") : { background: "#FFFFFF" }),
                borderColor: theme === "dark" ? themeColors.border : "rgba(191,155,99,0.25)",
                boxShadow: cardGlow.base,
              }}
            >
              <div className="flex items-center justify-between mb-6">
                <div className="p-4 rounded-2xl bg-[#F5E6BE] dark:bg-[#D4AF37]/30">
                  <svg className="w-8 h-8 text-[#D4AF37] dark:text-[#F5E6BE]" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm4.2 14.2L11 13V7h1.5v5.2l4.5 2.7-.8 1.3z" />
                  </svg>
                </div>
                <div className="text-right">
                  <div className={`text-3xl font-bold ${playfair.className}`} style={theme === "dark" ? { color: themeColors.text } : { color: "#1C1917" }}>
                    2.3s
                  </div>
                  <div className={`text-base sm:text-lg font-medium mt-1 ${inter.className}`} style={theme === "dark" ? { color: themeColors.textMuted } : { color: "#6B6B6B" }}>
                    Avg Response
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm" style={theme === "dark" ? { color: themeColors.textLabel } : { color: "#6B6B6B" }}>This week</span>
                <div className="flex items-center text-green-500 text-base">
                  <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                  -15%
                </div>
              </div>
            </div>

            <div
              className="relative overflow-hidden rounded-2xl p-6 border transition-all duration-300 min-h-[180px]"
              onMouseEnter={(e) => handleCardHover(e.currentTarget, true)}
              onMouseLeave={(e) => handleCardHover(e.currentTarget, false)}
              style={{
                ...(theme === "dark" ? getGlassCard(theme, "soft") : { background: "#FFFFFF" }),
                borderColor: theme === "dark" ? themeColors.border : "rgba(191,155,99,0.25)",
                boxShadow: cardGlow.base,
              }}
            >
              <div className="flex items-center justify-between mb-6">
                <div className="p-4 rounded-2xl bg-[#F5E6BE] dark:bg-[#D4AF37]/30">
                  <svg className="w-8 h-8 text-[#D4AF37] dark:text-[#F5E6BE]" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                  </svg>
                </div>
                <div className="text-right">
                  <div className={`text-3xl font-bold ${playfair.className}`} style={theme === "dark" ? { color: themeColors.text } : { color: "#1C1917" }}>
                    98%
                  </div>
                  <div className={`text-base sm:text-lg font-medium mt-1 ${inter.className}`} style={theme === "dark" ? { color: themeColors.textMuted } : { color: "#6B6B6B" }}>
                    Satisfaction
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm" style={theme === "dark" ? { color: themeColors.textLabel } : { color: "#6B6B6B" }}>This month</span>
                <div className="flex items-center text-green-500 text-base">
                  <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                  +5%
                </div>
              </div>
            </div>
          </div>
          {/* Main Chat Layout - Fully Responsive */}
          <div className="flex flex-col md:flex-row h-[calc(100vh-180px)] gap-4 md:gap-6 overflow-x-hidden">
            {/* Chat Sessions List - Responsive Sidebar */}
            <div className={"w-full md:w-1/2 lg:w-1/2 h-screen md:h-auto flex flex-col rounded-2xl bg-gradient-to-br from-white via-white to-gray-50/30 shadow-xl border-0 overflow-hidden backdrop-blur-sm relative " + (showChatOnMobile ? 'hidden md:flex' : 'flex')} style={theme === "dark" ? getGlassCard(theme, "soft") : {}}>
              <div className="relative z-10 border-b border-gray-200/50 px-4 md:px-6 py-4" style={theme === "dark" ? { borderBottomColor: themeColors.border, background: themeColors.panel } : {}}>
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-[#F5E6BE] dark:bg-[#D4AF37]/30">
                    <svg className="w-5 h-5 text-[#D4AF37] dark:text-[#F5E6BE]" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20 2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h4l4 4 4-4h4c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z" />
                    </svg>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent" style={theme === "dark" ? { background: "linear-gradient(to right, #F5E6BE, #C8B89A)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" } : {}}>Chat Threads ({filteredSessions.length})</h3>
                </div>
              </div>
              <div className="flex-grow overflow-y-auto enhanced-scrollbar" style={theme === "dark" ? { background: themeColors.background } : {}}>
                {loading ? (
                  <div className="flex items-center justify-center h-32">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#D4AF37]"></div>
                  </div>
                ) : (
                  Array.isArray(filteredSessions) ? filteredSessions.map((session, idx) => (
                    <div
                      key={session.session_id + '-' + idx}
                      onClick={() => handleSessionSelect(session)}
                      className={"group relative cursor-pointer items-center gap-3 md:gap-4 p-4 md:p-5 border-b border-gray-200/50 hover:bg-gradient-to-r hover:from-[#F5E6BE]/50 hover:to-[#F5E6BE]/30 transition-all duration-300 hover:scale-[1.02] " + (activeSession?.session_id === session.session_id ? 'bg-gradient-to-r from-[#F5E6BE]/50 to-[#F5E6BE]/30' : '')}
                      style={theme === "dark" ? {
                        borderBottomColor: themeColors.border,
                        ...(activeSession?.session_id === session.session_id ? {
                          background: "rgba(212,175,55,0.15)",
                        } : {})
                      } : {}}
                      onMouseEnter={(e) => {
                        if (theme === "dark") {
                          e.currentTarget.style.background = "rgba(212,175,55,0.1)";
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (theme === "dark" && activeSession?.session_id !== session.session_id) {
                          e.currentTarget.style.background = "transparent";
                        }
                      }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg" style={theme === "dark" ? { background: "linear-gradient(to right, transparent, rgba(18,18,20,0.2), transparent)" } : {}}></div>
                      <div className="relative z-10 flex items-center gap-3 md:gap-4">
                        <div className="flex-shrink-0 p-2 rounded-xl bg-gradient-to-br from-[#F5E6BE] to-[#F5E6BE]/80 dark:from-[#D4AF37]/30 dark:to-[#D4AF37]/20 group-hover:scale-110 transition-transform duration-300">
                          <MessageCircle className="h-5 w-5 md:h-6 md:w-6 text-[#D4AF37] dark:text-[#F5E6BE]" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <h4 className="font-semibold text-gray-900 text-sm md:text-base truncate group-hover:text-gray-700 transition-colors duration-300" style={theme === "dark" ? { color: themeColors.text } : {}}>{session.title}</h4>
                          <p className="text-xs md:text-sm text-gray-500 truncate group-hover:text-gray-600 transition-colors duration-300" style={theme === "dark" ? { color: themeColors.textMuted } : {}}>
                            {(() => {
                              // Try to get the latest date from available fields
                              const possibleDates = [
                                session.latest_timestamp, // Use the latest timestamp from conversation history
                                session.created_at,
                                session.updated_at,
                                session.last_modified,
                                session.timestamp,
                                session.date
                              ].filter(Boolean);

                              if (possibleDates.length === 0) {
                                return 'No date available';
                              }

                              // Find the most recent date
                              let latestDate = null;
                              let latestTimestamp = 0;

                              for (const dateStr of possibleDates) {
                                try {
                                  if (typeof dateStr === 'string') {
                                    const date = new Date(dateStr);
                                    if (!isNaN(date.getTime())) {
                                      const timestamp = date.getTime();
                                      if (timestamp > latestTimestamp) {
                                        latestTimestamp = timestamp;
                                        latestDate = date;
                                      }
                                    } else {
                                      // Try parsing as timestamp
                                      const timestamp = parseInt(dateStr);
                                      if (!isNaN(timestamp) && timestamp > latestTimestamp) {
                                        latestTimestamp = timestamp;
                                        latestDate = new Date(timestamp);
                                      }
                                    }
                                  }
                                } catch (error) {
                                  console.log('Error parsing date:', dateStr, error);
                                }
                              }

                              if (latestDate) {
                                return latestDate.toLocaleString();
                              }

                              return 'No valid date found';
                            })()}
                          </p>
                        </div>
                        <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#D4AF37]/10 via-[#BF9B63]/10 to-[#C8A45A]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 blur-xl"></div>
                      </div>
                    </div>
                  )) : <div className="flex items-center justify-center h-32">
                    <div className="text-center">
                      <div className="text-gray-400 text-lg font-medium mb-2" style={theme === "dark" ? { color: themeColors.textMuted } : {}}>No Sessions Found</div>
                      <div className="text-gray-400 text-sm" style={theme === "dark" ? { color: themeColors.textMuted } : {}}>No chat sessions available</div>
                    </div>
                  </div>
                )}
              </div>
            </div>
            {/* Chat Thread Viewer - Responsive Main Content */}
            <div className={"w-full md:w-1/2 lg:w-1/2 h-screen md:h-auto flex flex-col rounded-2xl bg-gradient-to-br from-white via-white to-gray-50/30 shadow-xl border-0 overflow-hidden backdrop-blur-sm relative " + (showChatOnMobile ? 'flex' : 'hidden md:flex')} style={theme === "dark" ? getGlassCard(theme, "soft") : {}}>
              {activeSession ? (
                <>
                  <div className="relative z-10 border-b border-gray-200/50 px-4 md:px-6 py-4" style={theme === "dark" ? { borderBottomColor: themeColors.border, background: themeColors.panel } : {}}>
                    <div className="flex items-center gap-3">
                      {/* Back button for mobile */}
                      <button
                        onClick={handleBackToThreads}
                        className="md:hidden flex items-center justify-center w-8 h-8 rounded-lg hover:bg-gray-100 transition-colors"
                        style={theme === "dark" ? {
                          color: themeColors.icon,
                        } : {}}
                        onMouseEnter={(e) => {
                          if (theme === "dark") {
                            e.currentTarget.style.background = "rgba(212,175,55,0.1)";
                          }
                        }}
                        onMouseLeave={(e) => {
                          if (theme === "dark") {
                            e.currentTarget.style.background = "transparent";
                          }
                        }}
                      >
                        <ArrowLeft className="h-5 w-5 text-gray-600" style={theme === "dark" ? { color: themeColors.icon } : {}} />
                      </button>
                      <div className="flex items-center gap-3 flex-1">
                        <div className="p-2 rounded-lg bg-[#F5E6BE] dark:bg-[#D4AF37]/30">
                          <svg className="w-5 h-5 text-[#D4AF37] dark:text-[#F5E6BE]" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M20 2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h4l4 4 4-4h4c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z" />
                          </svg>
                        </div>
                        <h3 className="font-semibold text-gray-900 text-sm md:text-base lg:text-lg truncate" style={theme === "dark" ? { color: themeColors.text } : {}}>{activeSession.title}</h3>
                      </div>
                    </div>
                  </div>
                  <div className="relative z-10 flex-grow space-y-3 md:space-y-4 overflow-y-auto p-4 md:p-6 enhanced-scrollbar">
                    {Array.isArray(activeSession.messages) && activeSession.messages.length > 0 ? (
                      activeSession.messages.map(msg => (
                        <div key={msg.id} className={"flex items-start gap-2 md:gap-3 " + (msg.sender === 'user' ? 'justify-end' : '')}>
                          {msg.sender !== 'user' && (
                            <div className="flex-shrink-0 p-2 rounded-xl bg-gradient-to-br from-gray-50 to-gray-100 shadow-md" style={theme === "dark" ? { background: themeColors.panel, borderWidth: "1px", borderStyle: "solid", borderColor: themeColors.border } : {}}>
                              {getSenderIcon(msg.sender)}
                            </div>
                          )}
                          <div className={"max-w-full md:max-w-md rounded-2xl p-4 shadow-lg transition-all duration-300 hover:scale-[1.02] " + (msg.sender === 'user' ? 'bg-gradient-to-br from-[#D4AF37] to-[#BF9B63] text-white' : 'bg-gradient-to-br from-gray-100 to-gray-200 text-gray-900')} style={theme === "dark" && msg.sender !== 'user' ? { background: themeColors.panel, color: themeColors.text, borderWidth: "1px", borderStyle: "solid", borderColor: themeColors.border } : {}}>
                            <p className="text-sm md:text-base break-words leading-relaxed">{msg.text || 'Empty message'}</p>
                            <p className="mt-2 text-right text-xs opacity-70">
                              {msg.timestamp ? new Date(msg.timestamp).toLocaleTimeString() : 'No timestamp'}
                            </p>
                          </div>
                          {msg.sender === 'user' && (
                            <div className="flex-shrink-0 p-2 rounded-xl bg-gradient-to-br from-[#F5E6BE] to-[#F5E6BE]/80 dark:from-[#D4AF37]/30 dark:to-[#D4AF37]/20 shadow-md">
                              {getSenderIcon(msg.sender)}
                            </div>
                          )}
                        </div>
                      ))
                    ) : (
                      <div className="flex items-center justify-center h-full">
                        <div className="text-center">
                          <div className="mx-auto h-16 w-16 rounded-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center mb-4" style={theme === "dark" ? { background: themeColors.panel, borderWidth: "1px", borderStyle: "solid", borderColor: themeColors.border } : {}}>
                            <svg className="h-8 w-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                            </svg>
                          </div>
                          <h3 className="text-lg font-semibold text-gray-900 mb-2" style={theme === "dark" ? { color: themeColors.text } : {}}>No Messages</h3>
                          <p className="text-sm text-gray-500" style={theme === "dark" ? { color: themeColors.textMuted } : {}}>The conversation history is empty</p>
                        </div>
                      </div>
                    )}
                  </div>
                </>
              ) : (
                <div className="relative z-10 flex h-full items-center justify-center p-4 md:p-6" style={theme === "dark" ? { background: themeColors.background } : {}}>
                  <div className="text-center">
                    <div className="mx-auto h-20 w-20 rounded-full bg-gradient-to-br from-[#F5E6BE] to-[#F5E6BE]/80 dark:from-[#D4AF37]/30 dark:to-[#BF9B63]/30 flex items-center justify-center mb-6">
                      <svg className="h-10 w-10 text-[#D4AF37] dark:text-[#F5E6BE]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2" style={theme === "dark" ? { color: themeColors.text } : {}}>No Chat Selected</h3>
                    <p className="text-sm text-gray-500 mb-4" style={theme === "dark" ? { color: themeColors.textMuted } : {}}>Select a chat thread from the left panel to view the conversation</p>
                    <div className="flex items-center justify-center">
                      <div className="flex items-center space-x-2 text-xs text-gray-400 bg-gray-100 px-3 py-2 rounded-full" style={theme === "dark" ? { background: themeColors.panel, color: themeColors.textMuted, borderWidth: "1px", borderStyle: "solid", borderColor: themeColors.border } : {}}>
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span>Click on any chat thread to start viewing</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Analytics Section */}
          <div className="mt-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-[#F5E6BE] dark:bg-[#D4AF37]/30">
                <svg className="w-5 h-5 text-[#D4AF37] dark:text-[#F5E6BE]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z" />
                </svg>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-200 bg-clip-text text-transparent">
                Chat Analytics
              </h3>
            </div>

            {/* Charts Grid - Enhanced */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              <ChatVolumeOverTimeChart timelineFilter={filterState.timelineFilter} pendingCustomRange={filterState.pendingCustomRange} />
              <ChatVolumeBarChart timelineFilter={filterState.timelineFilter} pendingCustomRange={filterState.pendingCustomRange} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
