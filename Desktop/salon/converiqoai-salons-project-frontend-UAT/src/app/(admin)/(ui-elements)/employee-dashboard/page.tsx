'use client';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
// Removed unused PageHeader import
import { Users, Activity, Power } from 'lucide-react';
import DonutChart from '@/components/charts/donut/donut';
import BarChartOne from '@/components/charts/bar/BarChartOne';
import { Modal } from '@/components/ui/modal';
import DashboardHeader from '@/components/header/DashboardHeader';
import { useTheme } from '@/context/ThemeContext';
import { getGlamourColors, getGlassCard, getBackgroundStyle } from '@/utils/glamourTheme';
// Dashboard cards grid import removed (unused)
import Pagination from '@/components/tables/Pagination';
import { DUMMY_EMPLOYEES, DUMMY_LIVE_STATUS, buildDummyDetail } from '@/dummy-data/employee/attendance-data';
import { BACKEND_URL, getAuthHeaders } from '@/utils/api';
// Removed unused ActionBar import
type LiveStatus = {
  timestamp: string;
  total_employees: number;
  currently_working: number;
  currently_offline: number;
  active_employees: Array<{
    emp_id?: string;
    full_name?: string;
    employee_email?: string;
  }>;
};
type EmployeeEntry = {
  clock_in: string | null;
  clock_out: string | null;
  location_in: string | null;
  location_out: string | null;
  is_flagged: boolean;
  flag_reason: string | null;
};
type EmployeeTime = {
  employee_email: string;
  emp_id: string;
  full_name: string;
  department?: string;
  total_hours: number;
  total_entries: number;
  current_status: string;
  last_clock_in: string | null;
  last_clock_out: string | null;
  entries: EmployeeEntry[];
};

 

 

 

type EmployeeDetail = {
  employee: { email: string; emp_id: string; full_name: string };
  period_start: string | null;
  period_end: string | null;
  current_status: string;
  total_hours_worked: number;
  current_working_hours: number;
  total_entries: number;
  completed_entries: number;
  flagged_entries: number;
  last_clock_in: string | null;
  last_clock_out: string | null;
  compliance_rate: number;
  entries: EmployeeEntry[];
};
export default function EmployeeDashboardPage() {
  const { theme } = useTheme();
  const router = useRouter();
  const colors = getGlamourColors(theme);
  // Removed unused summary state
  const [live, setLive] = useState<LiveStatus | null>(null);
  const [employees, setEmployees] = useState<EmployeeTime[]>([]);
  const [entriesAllMap, setEntriesAllMap] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);
  const [selectedEmail, setSelectedEmail] = useState<string | null>(null);
  const [detail, setDetail] = useState<EmployeeDetail | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [detailError, setDetailError] = useState<string | null>(null);
  const [activeView, setActiveView] = useState<'dashboard' | 'attendance'>('dashboard');
  // Pagination state for attendance
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [rowsPerPage, setRowsPerPage] = useState<number>(10);
  // Filters (reuse ActionBar)
  const [filterQuery, setFilterQuery] = useState('');
  const [showFilterField, setShowFilterField] = useState(false);
  const [filterField] = useState<'name' | 'email' | 'department' | 'emp_id'>('name');
  const [timelineFilter, setTimelineFilter] = useState('today');
  const [customStart, setCustomStart] = useState<string>(''); // YYYY-MM-DD
  const [customEnd, setCustomEnd] = useState<string>('');     // YYYY-MM-DD
  // Removed unused refs and state variables
  // Removed unused isMounted state (local flags used inside effects)
  const startDateRef = React.useRef<HTMLInputElement | null>(null);
  const endDateRef = React.useRef<HTMLInputElement | null>(null);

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

  // Download functionality
  const handleExport = (format?: 'csv' | 'excel') => {
    if (!filteredEmployees || filteredEmployees.length === 0) {
      alert("No data to download");
      return;
    }

    // Default to CSV if no format specified
    const exportFormat = format || 'csv';
    const headers = ["Name", "Email", "Emp ID", "Department", "Status", "Total Hours", "Entries", "Clock In", "Clock Out"];
    const dateStr = new Date().toISOString().split('T')[0];
    
    if (exportFormat === 'csv') {
      const csvRows = [
        headers.join(','),
        ...filteredEmployees.map(emp => {
          const row = [
            emp.full_name || 'Unknown',
            emp.employee_email || '',
            emp.emp_id || '',
            emp.department || 'Unknown',
            emp.current_status || 'offline',
            Number(emp.total_hours || 0).toFixed(2),
            getEntriesAllCount(emp),
            formatIST(getLatestClockIn(emp)),
            formatIST(getLatestClockOut(emp))
          ];
          return row.map(field => `"${String(field).replace(/"/g, '""')}"`).join(",");
        })
      ];

      const csvContent = csvRows.join("\r\n");
      const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `employee-attendance-${dateStr}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else if (exportFormat === 'excel') {
      // For Excel, we'll create a CSV file with proper formatting that Excel can read
      const excelRows = [
        headers.join(','),
        ...filteredEmployees.map(emp => {
          const row = [
            emp.full_name || 'Unknown',
            emp.employee_email || '',
            emp.emp_id || '',
            emp.department || 'Unknown',
            emp.current_status || 'offline',
            Number(emp.total_hours || 0).toFixed(2),
            getEntriesAllCount(emp),
            formatIST(getLatestClockIn(emp)),
            formatIST(getLatestClockOut(emp))
          ];
          return row.map(field => `"${String(field).replace(/"/g, '""')}"`).join(",");
        })
      ];

      const excelContent = excelRows.join("\r\n");
      // Use CSV MIME type but with .xlsx extension for better Excel compatibility
      const blob = new Blob([excelContent], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `employee-attendance-${dateStr}.xlsx`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

 

 

 

  const formatIST = (dateStr: string | null): string => {
    if (!dateStr) return '-';
    const date = new Date(dateStr);
    if (isNaN(date.getTime())) return '-';
    try {
      return date.toLocaleString('en-IN', {
        timeZone: 'Asia/Kolkata',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      });
    } catch {
      return date.toLocaleString();
    }
  };

 

 

 

 

 

 

 

  // Format only time in IST, e.g., 10:35 AM
  const formatTimeIST = (dateStr: string | null): string => {
    if (!dateStr) return '-';
    const date = new Date(dateStr);
    if (isNaN(date.getTime())) return '-';
    try {
      return date.toLocaleString('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      });
    } catch {
      return '-';
    }
  };
  // Removed unused getISTMinutesFromDateStr

 

  // Removed unused formatMinutesTo12h
  // Helpers: derive latest clock-in/out from entries (fallback to top-level fields)
  type TimeSource = { entries?: EmployeeEntry[]; last_clock_in?: string | null; last_clock_out?: string | null } | null | undefined;
  const getLatestClockIn = useCallback((emp: TimeSource): string | null => {
    if (!emp) return null;
    const entries = emp.entries;
    let latest: string | null = null;
    if (Array.isArray(entries)) {
      for (const en of entries) {
        if (en?.clock_in) {
          if (!latest || new Date(en.clock_in).getTime() > new Date(latest).getTime()) {
            latest = en.clock_in;
          }
        }
      }
    }
    return latest || emp.last_clock_in || null;
  }, []);
  const getLatestClockOut = useCallback((emp: TimeSource): string | null => {
    if (!emp) return null;
    const entries = emp.entries;
    let latest: string | null = null;
    if (Array.isArray(entries)) {
      for (const en of entries) {
        if (en?.clock_out) {
          if (!latest || new Date(en.clock_out).getTime() > new Date(latest).getTime()) {
            latest = en.clock_out;
          }
        }
      }
    }
    return latest || emp.last_clock_out || null;
  }, []);
  const getEntriesAllCount = useCallback((emp: { employee_email?: string; entries?: EmployeeEntry[]; total_entries?: number } | null | undefined): number => {
    if (!emp) return 0;
    const email = emp.employee_email || '';
    if (email && typeof entriesAllMap[email] === 'number') return entriesAllMap[email];
    if (Array.isArray(emp.entries)) return emp.entries.length;
    return typeof emp.total_entries === 'number' ? emp.total_entries : 0;
  }, [entriesAllMap]);
  // Determine the most relevant date for filtering for an employee
  const getEmployeeReferenceDate = useCallback((emp: EmployeeTime): Date | null => {
    const inStr = getLatestClockIn(emp);
    const outStr = getLatestClockOut(emp);
    const dates: Date[] = [];
    if (inStr) {
      const d = new Date(inStr);
      if (!isNaN(d.getTime())) dates.push(d);
    }
    if (outStr) {
      const d = new Date(outStr);
      if (!isNaN(d.getTime())) dates.push(d);
    }
    if (dates.length === 0) return null;
    return new Date(Math.max(...dates.map((d) => d.getTime())));
  }, [getLatestClockIn, getLatestClockOut]);
  // Timeline filter helper (checks overlap of any entry with the target range)
  const employeeMatchesTimeline = useCallback((emp: EmployeeTime): boolean => {
    if (!timelineFilter || timelineFilter === 'all') return true;

    const now = new Date();
    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    let rangeStart: Date | null = null;
    let rangeEndExclusive: Date | null = null; // end is exclusive for easier comparisons

    switch (timelineFilter) {
      case 'today': {
        rangeStart = startOfToday;
        rangeEndExclusive = new Date(startOfToday);
        rangeEndExclusive.setDate(startOfToday.getDate() + 1);
        break;
      }
      case 'yesterday': {
        rangeEndExclusive = startOfToday;
        rangeStart = new Date(startOfToday);
        rangeStart.setDate(startOfToday.getDate() - 1);
        break;
      }
      case 'thisweek': {
        const weekStart = new Date(startOfToday);
        weekStart.setDate(startOfToday.getDate() - startOfToday.getDay());
        rangeStart = weekStart;
        rangeEndExclusive = new Date(weekStart);
        rangeEndExclusive.setDate(weekStart.getDate() + 7);
        break;
      }
      case 'thismonth': {
        const monthStart = new Date(startOfToday.getFullYear(), startOfToday.getMonth(), 1);
        rangeStart = monthStart;
        rangeEndExclusive = new Date(monthStart.getFullYear(), monthStart.getMonth() + 1, 1);
        break;
      }
      case 'lastweek': {
        const thisWeekStart = new Date(startOfToday);
        thisWeekStart.setDate(startOfToday.getDate() - startOfToday.getDay());
        const lastWeekStart = new Date(thisWeekStart);
        lastWeekStart.setDate(thisWeekStart.getDate() - 7);
        rangeStart = lastWeekStart;
        rangeEndExclusive = thisWeekStart;
        break;
      }
      case 'lastmonth': {
        const start = new Date(startOfToday.getFullYear(), startOfToday.getMonth() - 1, 1);
        const end = new Date(startOfToday.getFullYear(), startOfToday.getMonth(), 1);
        rangeStart = start;
        rangeEndExclusive = end;
        break;
      }
      case 'last30': {
        rangeStart = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
        rangeEndExclusive = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
        break;
      }
      case 'custom': {
        const start = customStart ? new Date(customStart) : null;
        const end = customEnd ? new Date(customEnd) : null;
        if (!start && !end) return true;
        rangeStart = start ?? null;
        if (end) {
          const endDay = new Date(end);
          endDay.setHours(23, 59, 59, 999);
          rangeEndExclusive = new Date(endDay.getTime() + 1);
        } else {
          rangeEndExclusive = null;
        }
        break;
      }
      default:
        return true;
    }

    const overlaps = (startA: Date | null, endA: Date | null, startB: Date | null, endB: Date | null): boolean => {
      const aStart = startA ? startA.getTime() : -Infinity;
      const aEnd = endA ? endA.getTime() : Infinity;
      const bStart = startB ? startB.getTime() : -Infinity;
      const bEnd = endB ? endB.getTime() : Infinity;
      return aStart < bEnd && bStart < aEnd;
    };

    // If entries available, check if any entry interval overlaps the range
    if (Array.isArray(emp.entries) && emp.entries.length > 0) {
      for (const en of emp.entries) {
        const entryStart = en?.clock_in ? new Date(en.clock_in) : null;
        const entryEnd = en?.clock_out ? new Date(en.clock_out) : null;
        if (overlaps(entryStart, entryEnd, rangeStart, rangeEndExclusive)) return true;
      }
      return false;
    }

    // Fallback: use latest ref date when entries are missing
    const ref = getEmployeeReferenceDate(emp);
    if (!ref) return false;
    return overlaps(ref, ref ? new Date(ref.getTime() + 1) : null, rangeStart, rangeEndExclusive);
  }, [timelineFilter, customStart, customEnd, getEmployeeReferenceDate]);

  const getInitial = (name?: string, email?: string): string => {
    const source = (name && name.trim()) || (email && email.trim()) || '';
    if (!source) return '?';
    const letter = source.replace(/^[^a-zA-Z]*|\s+/g, '').charAt(0);
    return letter ? letter.toUpperCase() : '?';
  };

  useEffect(() => {
    let active = true;
    const run = async () => {
      setLoading(true);
      setError(null);

      // Build date range from timeline filter
      const now = new Date();
      const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      let startDate: string | null = null;
      let endDate: string | null = null;

      const toYMD = (d: Date) => d.toISOString().split('T')[0];

      switch (timelineFilter) {
        case 'today':
          startDate = toYMD(startOfToday);
          endDate = toYMD(startOfToday);
          break;
        case 'yesterday': {
          const y = new Date(startOfToday);
          y.setDate(y.getDate() - 1);
          startDate = toYMD(y);
          endDate = toYMD(y);
          break;
        }
        case 'thisweek': {
          const ws = new Date(startOfToday);
          ws.setDate(ws.getDate() - ws.getDay());
          startDate = toYMD(ws);
          endDate = toYMD(now);
          break;
        }
        case 'thismonth':
          startDate = toYMD(new Date(now.getFullYear(), now.getMonth(), 1));
          endDate = toYMD(now);
          break;
        case 'lastweek': {
          const tws = new Date(startOfToday);
          tws.setDate(tws.getDate() - tws.getDay());
          const lws = new Date(tws);
          lws.setDate(lws.getDate() - 7);
          startDate = toYMD(lws);
          const lwe = new Date(tws);
          lwe.setDate(lwe.getDate() - 1);
          endDate = toYMD(lwe);
          break;
        }
        case 'lastmonth':
          startDate = toYMD(new Date(now.getFullYear(), now.getMonth() - 1, 1));
          endDate = toYMD(new Date(now.getFullYear(), now.getMonth(), 0));
          break;
        case 'last30':
          startDate = toYMD(new Date(now.getTime() - 30 * 86400000));
          endDate = toYMD(now);
          break;
        case 'custom':
          startDate = customStart || null;
          endDate = customEnd || null;
          break;
        default:
          break;
      }

      try {
        // Fetch live status and employee time data in parallel
        const params = new URLSearchParams();
        if (startDate) params.set('start_date', startDate);
        if (endDate) params.set('end_date', endDate);
        const qs = params.toString() ? `?${params.toString()}` : '';

        const [liveRes, empRes] = await Promise.all([
          fetch(`${BACKEND_URL}/api/v1/time/admin/live-working-status`, { headers: getAuthHeaders() }),
          fetch(`${BACKEND_URL}/api/v1/time/admin/all-employees-time${qs}`, { headers: getAuthHeaders() }),
        ]);

        if (!active) return;

        if (!liveRes.ok || !empRes.ok) {
          throw new Error(`API error: live=${liveRes.status} emp=${empRes.status}`);
        }

        const liveData = await liveRes.json();
        const empData = await empRes.json();

        if (!active) return;

        // Map live working status to LiveStatus shape
        setLive({
          timestamp: liveData.timestamp || new Date().toISOString(),
          total_employees: liveData.total_employees ?? 0,
          currently_working: liveData.currently_working ?? 0,
          currently_offline: liveData.currently_offline ?? 0,
          active_employees: (liveData.active_employees || []).map((ae: { emp_id?: string; full_name?: string; employee_email?: string }) => ({
            emp_id: ae.emp_id,
            full_name: ae.full_name,
            employee_email: ae.employee_email,
          })),
        });

        // Map employees data — backend response matches EmployeeTime shape
        const empList: EmployeeTime[] = (empData.employees || []).map((e: EmployeeTime) => ({
          employee_email: e.employee_email || '',
          emp_id: e.emp_id || '',
          full_name: e.full_name || 'Unknown',
          department: e.department || 'Unknown',
          total_hours: typeof e.total_hours === 'number' ? e.total_hours : 0,
          total_entries: typeof e.total_entries === 'number' ? e.total_entries : 0,
          current_status: e.current_status || 'offline',
          last_clock_in: e.last_clock_in || null,
          last_clock_out: e.last_clock_out || null,
          entries: Array.isArray(e.entries) ? e.entries : [],
        }));

        setEmployees(empList);

        // Build entries map
        const map: Record<string, number> = {};
        for (const emp of empList) {
          const email = emp.employee_email || '';
          if (!email) continue;
          map[email] = Array.isArray(emp.entries) ? emp.entries.length : (emp.total_entries || 0);
        }
        setEntriesAllMap(map);
        setLoading(false);
      } catch (err) {
        console.warn('Employee dashboard API call failed, falling back to dummy data:', err);
        if (!active) return;
        // Fallback to dummy data
        setLive(DUMMY_LIVE_STATUS as unknown as LiveStatus);
        setEmployees(DUMMY_EMPLOYEES as unknown as EmployeeTime[]);
        const map: Record<string, number> = {};
        for (const emp of DUMMY_EMPLOYEES) {
          const email = emp.employee_email || '';
          if (!email) continue;
          const count = Array.isArray(emp.entries)
            ? emp.entries.length
            : (typeof emp.total_entries === 'number' ? emp.total_entries : 0);
          map[email] = count;
        }
        setEntriesAllMap(map);
        setLoading(false);
      }
    };
    run();
    return () => { active = false; };
  }, [timelineFilter, customStart, customEnd]);

  // Removed unused setIsMounted effect

 
  useEffect(() => {
    let active = true;
    const run = async () => {
      if (!selectedEmail) return;
      setDetail(null);
      setDetailError(null);
      setDetailLoading(true);
      try {
        const res = await fetch(
          `${BACKEND_URL}/api/v1/time/admin/employee-time-details/${encodeURIComponent(selectedEmail)}`,
          { headers: getAuthHeaders() }
        );
        if (!active) return;
        if (!res.ok) throw new Error(`Status ${res.status}`);
        const json = await res.json();
        if (!active) return;
        setDetail(json as EmployeeDetail);
      } catch {
        console.warn(`Detail API failed for ${selectedEmail}, using fallback`);
        if (!active) return;
        try {
          const json = buildDummyDetail(selectedEmail) as unknown as EmployeeDetail;
          setDetail(json);
        } catch {
          setDetailError('Failed to load employee details');
        }
      } finally {
        if (active) setDetailLoading(false);
      }
    };
    run();
    return () => { active = false; };
  }, [selectedEmail]);

  // top performer memo not used in UI; keeping logic minimal without memo

  // Text + timeline filtered employees used by dashboard and attendance
  const filteredEmployees = useMemo(() => {
    if (!employees || employees.length === 0) return [] as EmployeeTime[];
    const q = filterQuery.trim().toLowerCase();
    return employees.filter((e) => {
      // search
      const matchesQuery = !q ||
        (filterField === 'name' && (e.full_name || '').toLowerCase().includes(q)) ||
        (filterField === 'email' && (e.employee_email || '').toLowerCase().includes(q)) ||
        (filterField === 'department' && (e.department || '').toLowerCase().includes(q)) ||
        (filterField === 'emp_id' && (e.emp_id || '').toLowerCase().includes(q));
      if (!matchesQuery) return false;
      // timeline
      return employeeMatchesTimeline(e);
    });
  }, [employees, filterQuery, filterField, employeeMatchesTimeline]);

  const barData = useMemo(() => {
    if (!filteredEmployees || filteredEmployees.length === 0) return [] as { label: string; value: number }[];
    const top = [...filteredEmployees]
      .sort((a, b) => (b.total_hours || 0) - (a.total_hours || 0))
      .slice(0, 10);
    return top.map((e) => ({ label: e.full_name || e.employee_email || e.emp_id, value: Number(e.total_hours || 0) }));
  }, [filteredEmployees]);
  // Pagination derived values for attendance
  const totalEmployees = filteredEmployees?.length || 0;
  const pageStartIndex = useMemo(() => (currentPage - 1) * rowsPerPage, [currentPage, rowsPerPage]);
  const paginatedEmployees = useMemo(() => {
    if (!filteredEmployees || filteredEmployees.length === 0) return [] as EmployeeTime[];
    return filteredEmployees.slice(pageStartIndex, pageStartIndex + rowsPerPage);
  }, [filteredEmployees, pageStartIndex, rowsPerPage]);
  // Ensure current page stays in bounds when data or page size changes
  useEffect(() => {
    const max = Math.max(1, Math.ceil((filteredEmployees?.length || 0) / Math.max(1, rowsPerPage)));
    if (currentPage > max) setCurrentPage(max);
  }, [filteredEmployees, rowsPerPage, currentPage]);
  // Reset page to 1 when switching to attendance view
  useEffect(() => {
    if (activeView === 'attendance') setCurrentPage(1);
  }, [activeView]);

 
  const departmentData = useMemo(() => {
    if (!filteredEmployees || filteredEmployees.length === 0) return [] as { label: string; value: number; color: string }[];
    
    // Count employees by department
    const deptCounts: Record<string, number> = {};
    filteredEmployees.forEach((emp) => {
      const dept = emp.department || 'Unknown';
      deptCounts[dept] = (deptCounts[dept] || 0) + 1;
    });
    
    // Convert to chart data with colors
    const colors = [
      '#10b981', // emerald
      '#D4AF37', // gold
      '#f59e0b', // amber
      '#ef4444', // red
      '#8b5cf6', // violet
      '#06b6d4', // cyan
      '#84cc16', // lime
      '#f97316', // orange
      '#22c55e', // green
      '#a855f7', // purple
    ];
    
    return Object.entries(deptCounts).map(([dept, count], index) => ({
      label: dept,
      value: count,
      color: colors[index % colors.length]
    }));
  }, [filteredEmployees]);

  const totalEmployeesAll = useMemo(() => (typeof live?.total_employees === 'number' ? live.total_employees : (employees?.length || 0)), [live, employees]);
  const onlineCountAll = useMemo(() => (typeof live?.currently_working === 'number' ? live.currently_working : employees.filter(e => e.current_status === 'online').length), [live, employees]);
  const offlineCountAll = useMemo(() => (typeof live?.currently_offline === 'number' ? live.currently_offline : employees.filter(e => e.current_status !== 'online').length), [live, employees]);
  const cards = [
    { label: 'Total Employees', value: totalEmployeesAll, icon: <Users className="w-5 h-5 text-[#D4AF37] dark:text-[#F5E6BE]" />, badgeClass: 'bg-[#F5E6BE] dark:bg-[#D4AF37]/30' },
    { label: 'Working Now', value: onlineCountAll, icon: <Activity className="w-5 h-5 text-[#D4AF37] dark:text-[#F5E6BE]" />, badgeClass: 'bg-[#F5E6BE] dark:bg-[#D4AF37]/30' },
    { label: 'Offline', value: offlineCountAll, icon: <Power className="w-5 h-5 text-[#D4AF37] dark:text-[#F5E6BE]" />, badgeClass: 'bg-[#F5E6BE] dark:bg-[#D4AF37]/30' },
  ];

 


 

  const EmptyState = ({ title = 'No Data Available', subtitle = 'Data will appear when available', icon = '📉', className = '' }: { title?: string; subtitle?: string; icon?: string; className?: string }) => (
    <div className={`flex items-center justify-center w-full ${className}`}>
      <div className="text-center py-8">
        <div className="mx-auto mb-2 text-4xl select-none">{icon}</div>
        <div className="text-base font-semibold text-gray-700 dark:text-gray-200">{title}</div>
        <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">{subtitle}</div>
      </div>
    </div>
  );

  return (
    <div className="relative min-h-screen overflow-hidden" style={getBackgroundStyle(theme)}>
      <div className="relative z-10 w-full p-4 sm:p-6 lg:p-8 space-y-8">
      {/* Employee Dashboard Header */}
      <DashboardHeader
        title="Stylist & Staff Dashboard"
        subtitle="Monitor stylist, beautician & support staff performance, attendance, and today's appointment schedules"
        icon={() => (
          <svg className="w-6 h-6 sm:w-8 sm:h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
          </svg>
        )}
        breadcrumbs={[
          { label: 'Home', href: '/Home' },
          { label: 'Employee Dashboard' }
        ]}
        badges={["Attendance Tracking", "Performance Analytics"]}
        meta={`${live?.total_employees || 0} total employees • ${live?.currently_working || 0} currently working`}
      />

      <div className="w-full max-w-7xl mx-auto space-y-8">
          {error && <div className="mt-4 text-sm text-red-600 dark:text-red-400">{error}</div>}
        
        {/* Enhanced Toggle Section */}
        <div className="mb-8">
            <div className="glamour-card rounded-2xl p-2 shadow-xl">
              <div className="inline-flex rounded-xl glamour-panel p-1 shadow">
                <button
                  type="button"
                  onClick={() => { setActiveView('dashboard'); }}
                  className={`px-6 py-2 text-sm font-semibold rounded-lg transition-all duration-200 ${activeView === 'dashboard' 
                    ? 'bg-[#D4AF37] text-white shadow' 
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'}`}
                >
                  Dashboard
                </button>
                <button
                  type="button"
                  onClick={() => { setActiveView('attendance'); }}
                  className={`px-6 py-2 text-sm font-semibold rounded-lg transition-all duration-200 ${activeView === 'attendance' 
                    ? 'bg-[#D4AF37] text-white shadow' 
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'}`}
                >
                  Attendance
                </button>
              </div>
            </div>
          </div>

        {/* Enhanced Filters Section */}
        <div className="w-full mb-8">
          <div className="glamour-card rounded-2xl shadow-lg p-6">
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
                    value={filterQuery}
                    onChange={(e) => setFilterQuery(e.target.value)}
                    placeholder="Search employees..."
                    className="glamour-input rounded-xl pl-12 pr-4 py-3 shadow-sm"
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                {/* Filters Button - Blue */}
                <button
                  onClick={() => setShowFilterField(!showFilterField)}
                  className="flex items-center gap-2 px-6 py-3 bg-[#D4AF37] hover:bg-[#BF9B63] text-white rounded-xl shadow-lg focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:ring-offset-2 transition-all duration-200"
                >
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.707A1 1 0 013 7V4z" />
                  </svg>
                  <span className="font-medium">Filters</span>
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {/* Refresh Button - Blue */}
                <button
                  onClick={() => { if (typeof window !== 'undefined') window.location.reload(); }}
                  className="flex items-center gap-2 px-6 py-3 bg-[#D4AF37] hover:bg-[#BF9B63] text-white rounded-xl shadow-lg focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:ring-offset-2 transition-all duration-200"
                >
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                  <span className="font-medium">Refresh</span>
                </button>

                {/* Download Button - Blue (only for attendance view) */}
                {activeView === 'attendance' && (
                  <button
                    onClick={() => handleExport('csv')}
                    className="flex items-center gap-2 px-6 py-3 bg-[#D4AF37] hover:bg-[#BF9B63] text-white rounded-xl shadow-lg focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:ring-offset-2 transition-all duration-200"
                  >
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <span className="font-medium">Download</span>
                  </button>
                )}

                {/* Manage Stylists Button - Dedicated Action */}
                <button
                  onClick={() => router.push('/crm-settings#category-4')}
                  className="flex items-center gap-2 px-6 py-3 bg-[#10b981] hover:bg-[#059669] text-white rounded-xl shadow-lg focus:outline-none focus:ring-2 focus:ring-[#10b981] focus:ring-offset-2 transition-all duration-200"
                >
                  <Users className="h-5 w-5" />
                  <span className="font-medium">Manage Stylists</span>
                </button>
              </div>
            </div>

            {/* Timeline Filter - Enhanced */}
            {showFilterField && (
              <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                <div className="flex flex-row items-center gap-4 flex-nowrap overflow-x-auto">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 whitespace-nowrap">
                    Timeline Filter:
                  </label>
                  <div className="flex gap-2 whitespace-nowrap shrink-0">
                    {['today', 'yesterday', 'thisweek', 'thismonth', 'custom'].map((option) => {
                      
                      return (
                        <button
                          key={option}
                          onClick={() => {
                            setTimelineFilter(option);
                            if (option === 'custom') {
                              setTimeout(() => {
                                try { startDateRef.current?.showPicker?.(); } catch {}
                              }, 0);
                            }
                          }}
                          className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                            timelineFilter === option
                              ? 'bg-[#D4AF37] text-white shadow'
                              : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                          }`}
                        >
                          <span>
                            {option === 'thisweek' ? 'This Week' : option === 'thismonth' ? 'This Month' : option.charAt(0).toUpperCase() + option.slice(1)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  {timelineFilter === 'custom' && (
                    <div className="flex flex-row gap-3 items-center w-auto whitespace-nowrap shrink-0">
                      <div className="flex items-center gap-2">
                        <label className="text-sm text-gray-600 dark:text-gray-300 whitespace-nowrap">Start</label>
                        <div className="relative">
                          <input
                          type="date"
                          value={customStart}
                          onChange={(e) => setCustomStart(e.target.value)}
                          onFocus={(e) => { try { (e.target as HTMLInputElement).showPicker?.(); } catch {} }}
                          ref={startDateRef}
                          className="pl-3 pr-9 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
                        />
                          <button
                            type="button"
                            aria-label="Open start calendar"
                            onClick={() => { try { startDateRef.current?.showPicker?.(); } catch {} }}
                            className="absolute right-1 top-1/2 -translate-y-1/2 p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-600"
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-gray-600 dark:text-gray-300">
                              <path d="M7 2a1 1 0 011 1v1h8V3a1 1 0 112 0v1h1a2 2 0 012 2v13a2 2 0 01-2 2H5a2 2 0 01-2-2V6a2 2 0 012-2h1V3a1 1 0 011-1zm13 7H4v10a1 1 0 001 1h14a1 1 0 001-1V9zM6 7h12V6H6v1z" />
                            </svg>
                          </button>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <label className="text-sm text-gray-600 dark:text-gray-300 whitespace-nowrap">End</label>
                        <div className="relative">
                          <input
                          type="date"
                          value={customEnd}
                          onChange={(e) => setCustomEnd(e.target.value)}
                          onFocus={(e) => { try { (e.target as HTMLInputElement).showPicker?.(); } catch {} }}
                          ref={endDateRef}
                          className="pl-3 pr-9 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
                        />
                          <button
                            type="button"
                            aria-label="Open end calendar"
                            onClick={() => { try { endDateRef.current?.showPicker?.(); } catch {} }}
                            className="absolute right-1 top-1/2 -translate-y-1/2 p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-600"
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-gray-600 dark:text-gray-300">
                              <path d="M7 2a1 1 0 011 1v1h8V3a1 1 0 112 0v1h1a2 2 0 012 2v13a2 2 0 01-2 2H5a2 2 0 01-2-2V6a2 2 0 012-2h1V3a1 1 0 011-1zm13 7H4v10a1 1 0 001 1h14a1 1 0 001-1V9zM6 7h12V6H6v1z" />
                            </svg>
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
          </div>
          {activeView === 'dashboard' ? (
            <>
              {/* Enhanced KPI Cards Section */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-8">
                {cards.map((card, index) => {
                  return (
                    <div
                      key={index}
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
                          {React.cloneElement(card.icon, { className: "w-8 h-8" })}
                        </div>
                        <div className="text-right">
                          <div className="text-4xl sm:text-5xl font-bold" style={theme === "dark" ? { color: colors.text } : { color: "#1C1917" }}>
                            {Number(card.value)}
                          </div>
                          <div className="text-base sm:text-lg font-medium mt-1" style={theme === "dark" ? { color: colors.textMuted } : { color: "#6B6B6B" }}>
                            {card.label}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm" style={theme === "dark" ? { color: colors.textLabel } : { color: "#6B6B6B" }}>Overall</span>
                        <div className="flex items-center text-green-500 text-base">
                          <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                          </svg>
                          +12%
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Analytics Section */}
              <div className="mt-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 rounded-lg bg-[#F5E6BE] dark:bg-[#D4AF37]/30">
                    <svg className="w-5 h-5 text-[#D4AF37] dark:text-[#F5E6BE]" fill="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                    Employee Analytics
                  </h3>
                </div>
                
                <div className="grid grid-cols-12 gap-4 2xl:gap-7.5">
                  <div className="col-span-12 glamour-card rounded-2xl p-6 shadow-xl relative w-full">
                    <div className="relative z-10">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="p-2 rounded-lg bg-[#F5E6BE] dark:bg-[#D4AF37]/30">
                          <svg className="w-5 h-5 text-[#D4AF37] dark:text-[#F5E6BE]" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M3 13h2v-2H3v2zm0 4h2v-2H3v2zm0-8h2V7H3v2zm4 4h14v-2H7v2zm0 4h14v-2H7v2zM7 7v2h14V7H7z"/>
                          </svg>
                        </div>
                        <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">Hours by Employee (Top 10)</h3>
                      </div>
                      <div className="w-full">
                        {barData.length > 0 ? (
                          <BarChartOne
                            data={barData.map((d, i) => ({
                              label: d.label,
                              value: d.value,
                              color: [
                                '#10b981',
                                '#D4AF37',
                                '#f59e0b',
                                '#ef4444',
                                '#8b5cf6',
                                '#06b6d4',
                                '#84cc16',
                                '#f97316',
                                '#22c55e',
                                '#a855f7',
                              ][i % 10],
                            }))}
                            hideLegend={true}
                          />
                        ) : (
                          <EmptyState icon="📊" title="No Charts to Display" subtitle="Charts will appear when employee data is available." className="h-64" />
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="col-span-12 lg:col-span-6 glamour-card rounded-2xl p-6 shadow-xl relative">
                    <div className="relative z-10">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="p-2 rounded-lg bg-[#F5E6BE] dark:bg-[#D4AF37]/30">
                          <svg className="w-5 h-5 text-[#D4AF37] dark:text-[#F5E6BE]" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M22 12h-4l-3 9L9 3l-3 9H2"></path>
                          </svg>
                        </div>
                        <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">Live Status</h3>
                      </div>
                      
                      {/* Working Now Section */}
                      <div className="mb-6">
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300">Currently Working</h4>
                          <span className="text-xs text-gray-500 dark:text-gray-400">
                            {live?.currently_working || 0} employees
                          </span>
                        </div>
                        
                        {employees && employees.length > 0 ? (
                          <div className="space-y-2 max-h-48 overflow-y-auto">
                            {employees
                              .filter(emp => emp.current_status === 'online')
                              .map((emp, index) => (
                                <div key={index} className="flex items-center justify-between p-2 bg-[#F5E6BE]/50 dark:bg-[#D4AF37]/20 rounded-lg border border-[#D4AF37]/30 dark:border-[#D4AF37]/40">
                                  <div className="flex items-center gap-2 min-w-0">
                                    <div className="w-2 h-2 bg-[#D4AF37] rounded-full animate-pulse"></div>
                                    <div className="min-w-0">
                                      <div className="text-sm font-medium text-gray-800 dark:text-gray-200 truncate">{emp.full_name || 'Unknown'}</div>
                                      <div className="text-[11px] text-gray-600 dark:text-gray-400 truncate">In: {formatTimeIST(emp.last_clock_in)}</div>
                                    </div>
                                  </div>
                                  <div className="text-xs text-gray-600 dark:text-gray-400">
                                    {emp.department || 'Unknown'}
                                  </div>
                                </div>
                              ))
                            }
                            {employees.filter(emp => emp.current_status === 'online').length === 0 && (
                              <div className="text-center py-4 text-gray-500 dark:text-gray-400 text-sm">
                                No employees currently working
                              </div>
                            )}
                          </div>
                        ) : (
                          <EmptyState icon="🟢" title="No one is working right now" subtitle="Active employees will appear here." className="h-32" />
                        )}
                      </div>
                      {/* Offline Section */}
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300">Offline</h4>
                          <span className="text-xs text-gray-500 dark:text-gray-400">
                            {live?.currently_offline || 0} employees
                          </span>
                        </div>
                        
                        {employees && employees.length > 0 ? (
                          <div className="space-y-2 max-h-48 overflow-y-auto">
                            {employees
                              .filter(emp => emp.current_status !== 'online')
                              .map((emp, index) => (
                                <div key={index} className="flex items-center justify-between p-2 bg-gray-50 dark:bg-gray-800/50 rounded-lg border border-gray-200 dark:border-gray-700">
                                  <div className="flex items-center gap-2 min-w-0">
                                    <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                                    <div className="min-w-0">
                                      <div className="text-sm font-medium text-gray-700 dark:text-gray-300 truncate">{emp.full_name || 'Unknown'}</div>
                                      <div className="text-[11px] text-gray-600 dark:text-gray-400 truncate">Out: {formatTimeIST(emp.last_clock_out)}</div>
                                    </div>
                                  </div>
                                  <div className="text-xs text-gray-500 dark:text-gray-400">
                                    {emp.department || 'Unknown'}
                                  </div>
                                </div>
                              ))
                            }
                            {/* All offline employees are shown in scrollable list */}
                          </div>
                        ) : (
                          <EmptyState icon="⚫" title="No Offline Employees" subtitle="Offline employees will be listed here." className="h-32" />
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="col-span-12 lg:col-span-6 glamour-card rounded-2xl p-6 shadow-xl relative">
                    <div className="relative z-10">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="p-2 rounded-lg bg-[#F5E6BE] dark:bg-[#D4AF37]/30">
                          <svg className="w-5 h-5 text-[#D4AF37] dark:text-[#F5E6BE]" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z"/>
                          </svg>
                        </div>
                        <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">Department Distribution</h3>
                      </div>
                      {departmentData.length > 0 ? (
                        <DonutChart data={departmentData} totalLabel="Employees" />
                      ) : (
                        <EmptyState icon="🧭" title="No Departments to Show" subtitle="Department breakdown will appear here." className="h-64" />
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="mt-6 glamour-card rounded-2xl p-6 shadow-xl">
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 rounded-lg bg-[#F5E6BE] dark:bg-[#D4AF37]/30">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-[#D4AF37] dark:text-[#F5E6BE]">
                      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
                      <path d="M16 3.128a4 4 0 0 1 0 7.744"></path>
                      <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
                      <circle cx="9" cy="7" r="4"></circle>
                    </svg>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-200 bg-clip-text text-transparent">Attendance</h3>
                </div>
                {/* Desktop/tablet view */}
                <div className="overflow-x-auto hidden md:block">
                  <table className="min-w-full text-left dark:text-white">
                    <thead>
                      <tr className="text-xs uppercase text-gray-500 dark:text-white border-b border-stroke dark:border-strokedark">
                        <th className="py-3 pr-4">Name</th>
                        <th className="py-3 pr-4">Email</th>
                        <th className="py-3 pr-4">Emp ID</th>
                        <th className="py-3 pr-4">Department</th>
                        <th className="py-3 pr-4">Status</th>
                        <th className="py-3 pr-4">Total Hours</th>
                        <th className="py-3 pr-4">Entries</th>
                        <th className="py-3 pr-4">Clock In</th>
                        <th className="py-3 pr-4">Clock Out</th>
                      </tr>
                    </thead>
                    <tbody>
                      {loading ? (
                        <tr>
                          <td className="py-4" colSpan={9}>
                            Loading...
                          </td>
                        </tr>
                      ) : totalEmployees > 0 ? (
                        paginatedEmployees.map((e, i) => (
                          <tr
                            key={i}
                            className="border-b border-stroke dark:border-strokedark cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800"
                            onClick={() => {
                              setSelectedEmail(e.employee_email);
                              setDetailOpen(true);
                            }}
                          >
                            <td className="py-3 pr-4 text-sm text-black dark:text-white">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#BF9B63] flex items-center justify-center text-white text-sm font-semibold shrink-0">
                                  {getInitial(e.full_name, e.employee_email)}
                                </div>
                                <span>{e.full_name || 'Unknown'}</span>
                              </div>
                            </td>
                            <td className="py-3 pr-4 text-sm text-gray-600 dark:text-white">{e.employee_email}</td>
                            <td className="py-3 pr-4 text-sm dark:text-white">{e.emp_id}</td>
                            <td className="py-3 pr-4 text-sm">
                              <span className="inline-block px-2 py-1 rounded text-xs bg-[#F5E6BE] text-[#D4AF37] dark:bg-[#D4AF37]/30 dark:text-[#F5E6BE]">
                                {e.department || 'Unknown'}
                              </span>
                            </td>
                            <td className="py-3 pr-4 text-sm">
                              <span
                                className={`inline-block px-2 py-1 rounded text-xs ${
                                  e.current_status === 'online'
                                    ? 'bg-emerald-100 text-emerald-700'
                                    : 'bg-gray-200 text-gray-700 dark:bg-gray-700 dark:text-gray-200'
                                }`}
                              >
                                {e.current_status || 'offline'}
                              </span>
                            </td>
                            <td className="py-3 pr-4 text-sm dark:text-white">{Number(e.total_hours || 0).toFixed(2)}</td>
                            <td className="py-3 pr-4 text-sm dark:text-white">{getEntriesAllCount(e)}</td>
                            <td className="py-3 pr-4 text-sm dark:text-white">{formatIST(getLatestClockIn(e))}</td>
                            <td className="py-3 pr-4 text-sm dark:text-white">{e.current_status === 'online' ? '-' : formatIST(getLatestClockOut(e))}</td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td className="py-4" colSpan={9}>
                            No employee data
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                  {totalEmployees > 0 && (
                    <Pagination
                      className="mt-4"
                      currentPage={currentPage}
                      pageSize={rowsPerPage}
                      totalItems={totalEmployees}
                      pageSizeOptions={[5, 10, 25, 50]}
                      onPageChange={(page) => setCurrentPage(page)}
                      onPageSizeChange={(size) => { setRowsPerPage(size); setCurrentPage(1); }}
                      label="employees"
                    />
                  )}
                </div>
                {/* Mobile view: responsive cards */}
                <div className="md:hidden space-y-3">
                  {loading ? (
                    <div className="py-4 text-sm">Loading...</div>
                  ) : totalEmployees > 0 ? (
                    paginatedEmployees.map((e, i) => (
                      <button
                        key={i}
                        onClick={() => { setSelectedEmail(e.employee_email); setDetailOpen(true); }}
                        className="w-full text-left rounded-lg border border-stroke dark:border-gray-700 bg-white dark:bg-gray-900 p-3 shadow-sm"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#BF9B63] flex items-center justify-center text-white text-sm font-semibold shrink-0">
                            {getInitial(e.full_name, e.employee_email)}
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-black dark:text-white truncate">{e.full_name || 'Unknown'}</p>
                            <p className="text-xs text-gray-600 dark:text-white truncate">{e.employee_email}</p>
                          </div>
                          <span className={`ml-auto inline-block px-2 py-1 rounded text-[10px] ${
                            e.current_status === 'online' ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-200 text-gray-700 dark:bg-gray-700 dark:text-gray-200'
                          }`}>{e.current_status || 'offline'}</span>
                        </div>
                        <div className="mt-2 grid grid-cols-2 gap-2 text-xs">
                          <div><span className="text-gray-500">Emp ID: </span><span className="text-gray-800 dark:text-gray-200">{e.emp_id}</span></div>
                          <div><span className="text-gray-500">Department: </span><span className="text-gray-800 dark:text-gray-200">{e.department || 'Unknown'}</span></div>
                          <div><span className="text-gray-500">Entries: </span><span className="text-gray-800 dark:text-gray-200">{getEntriesAllCount(e)}</span></div>
                          <div><span className="text-gray-500">Total Hours: </span><span className="text-gray-800 dark:text-gray-200">{Number(e.total_hours || 0).toFixed(2)}</span></div>
                          <div className="col-span-2">
                            <span className="text-gray-500">Clock In: </span>
                            <span className="text-gray-800 dark:text-gray-200">{formatIST(getLatestClockIn(e))}</span>
                          </div>
                          <div className="col-span-2">
                            <span className="text-gray-500">Clock Out: </span>
                            <span className="text-gray-800 dark:text-gray-200">{e.current_status === 'online' ? '-' : formatIST(getLatestClockOut(e))}</span>
                          </div>
                        </div>
                      </button>
                    ))
                  ) : (
                    <div className="py-4 text-sm">No employee data</div>
                  )}
                  {totalEmployees > 0 && (
                    <Pagination
                      className="mt-4"
                      currentPage={currentPage}
                      pageSize={rowsPerPage}
                      totalItems={totalEmployees}
                      pageSizeOptions={[5, 10, 25, 50]}
                      onPageChange={(page) => setCurrentPage(page)}
                      onPageSizeChange={(size) => { setRowsPerPage(size); setCurrentPage(1); }}
                      label="employees"
                    />
                  )}
                </div>
              </div>
            </div>
          )}
        <Modal isOpen={detailOpen} onClose={() => { setDetailOpen(false); }}>
            <div className="min-w-[320px] max-w-[720px] dark:text-white">
              <h3 className="text-lg font-semibold text-black dark:text-white">Employee Details</h3>
              {selectedEmail && (
                <p className="text-sm text-gray-500 dark:text-white mt-1 break-all">{selectedEmail}</p>
              )}
              {detailError && (
                <div className="mt-3 text-sm text-red-600 dark:text-red-400">{detailError}</div>
              )}
              {detailLoading ? (
                <div className="py-8">Loading...</div>
              ) : detail ? (
                <div className="mt-4 space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <p className="text-xs text-gray-500 dark:text-white">Name</p>
                      <p className="text-sm text-black dark:text-white">{detail.employee.full_name}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 dark:text-white">Emp ID</p>
                      <p className="text-sm text-black dark:text-white">{detail.employee.emp_id}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 dark:text-white">Status</p>
                      <p className="text-sm dark:text-white">{detail.current_status}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 dark:text-white">Compliance</p>
                      <p className="text-sm dark:text-white">{detail.compliance_rate}%</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 dark:text-white">Total Hours</p>
                      <p className="text-sm dark:text-white">{Number(detail.total_hours_worked || 0).toFixed(2)}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 dark:text-white">Current Working Hours</p>
                      <p className="text-sm dark:text-white">{Number(detail.current_working_hours || 0).toFixed(2)}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 dark:text-white">Entries</p>
                      <p className="text-sm dark:text-white">{detail.total_entries}</p>
                    </div>
                    {/* Removed Clock In / Clock Out summary per request */}
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-black dark:text-white mb-2">Time Entries</h4>
                    <div className="max-h-80 overflow-y-auto border border-stroke dark:border-strokedark rounded">
                      <table className="min-w-full text-left text-sm dark:text-white">
                        <thead>
                          <tr className="text-xs uppercase text-gray-500 dark:text-white border-b border-stroke dark:border-strokedark">
                            <th className="py-2 px-3">Clock In</th>
                            <th className="py-2 px-3">Clock Out</th>
                            
                          </tr>
                        </thead>
                        <tbody>
                          {detail.entries && detail.entries.length > 0 ? (
                            detail.entries.map((en, idx) => (
                              <tr key={idx} className="border-b border-stroke dark:border-strokedark">
                                <td className="py-2 px-3 dark:text-white">{formatIST(en.clock_in)}</td>
                                <td className="py-2 px-3 dark:text-white">{formatIST(en.clock_out)}</td>
                              </tr>
                            ))
                          ) : (
                            <tr>
                              <td className="py-3 px-3 dark:text-white" colSpan={2}>No entries</td>
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              ) : null}
            </div>
          </Modal>
      </div>
      </div>
    </div>
  );
}
