// Dummy-only data for Employee Dashboard (attendance/live)

export type DummyEmployeeEntry = {
  clock_in: string | null;
  clock_out: string | null;
  location_in: string | null;
  location_out: string | null;
  is_flagged: boolean;
  flag_reason: string | null;
};

export type DummyEmployeeTime = {
  employee_email: string;
  emp_id: string;
  full_name: string;
  department?: string;
  total_hours: number;
  total_entries: number;
  current_status: string;
  last_clock_in: string | null;
  last_clock_out: string | null;
  entries: DummyEmployeeEntry[];
};

export type DummyLiveStatus = {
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

export type DummyEmployeeDetail = {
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
  entries: DummyEmployeeEntry[];
};

const iso = (d: Date) => d.toISOString();
const now = new Date();
const earlier = new Date(now.getTime() - 2 * 60 * 60 * 1000);
const earlier2 = new Date(now.getTime() - 6 * 60 * 60 * 1000);

export const DUMMY_EMPLOYEES: DummyEmployeeTime[] = [
  {
    employee_email: "priya.sen@example.com",
    emp_id: "EMP1023",
    full_name: "Priya Sen",
    department: "Styling",
    total_hours: 7.8,
    total_entries: 3,
    current_status: "working",
    last_clock_in: iso(earlier),
    last_clock_out: null,
    entries: [
      { clock_in: iso(earlier2), clock_out: iso(earlier), location_in: "Studio 2", location_out: null, is_flagged: false, flag_reason: null },
      { clock_in: iso(earlier), clock_out: null, location_in: "Studio 2", location_out: null, is_flagged: false, flag_reason: null },
    ],
  },
  {
    employee_email: "aman.kapoor@example.com",
    emp_id: "EMP0999",
    full_name: "Aman Kapoor",
    department: "Guest Services",
    total_hours: 6.2,
    total_entries: 2,
    current_status: "offline",
    last_clock_in: iso(earlier2),
    last_clock_out: iso(earlier),
    entries: [
      { clock_in: iso(earlier2), clock_out: iso(earlier), location_in: "Front Desk", location_out: "Front Desk", is_flagged: false, flag_reason: null },
    ],
  },
  {
    employee_email: "noor.sheikh@example.com",
    emp_id: "EMP1071",
    full_name: "Noor Sheikh",
    department: "Color",
    total_hours: 8.9,
    total_entries: 4,
    current_status: "working",
    last_clock_in: iso(earlier),
    last_clock_out: null,
    entries: [
      { clock_in: iso(earlier2), clock_out: iso(earlier), location_in: "Studio 1", location_out: "Studio 1", is_flagged: false, flag_reason: null },
      { clock_in: iso(earlier), clock_out: null, location_in: "Studio 1", location_out: null, is_flagged: false, flag_reason: null },
    ],
  },
];

export const DUMMY_LIVE_STATUS: DummyLiveStatus = {
  timestamp: iso(now),
  total_employees: DUMMY_EMPLOYEES.length,
  currently_working: DUMMY_EMPLOYEES.filter(e => e.current_status === 'working').length,
  currently_offline: DUMMY_EMPLOYEES.filter(e => e.current_status !== 'working').length,
  active_employees: DUMMY_EMPLOYEES.filter(e => e.current_status === 'working').map(e => ({
    emp_id: e.emp_id,
    full_name: e.full_name,
    employee_email: e.employee_email,
  })),
};

export const buildDummyDetail = (email: string): DummyEmployeeDetail => {
  const base = DUMMY_EMPLOYEES.find(e => e.employee_email === email) || DUMMY_EMPLOYEES[0];
  return {
    employee: { email: base.employee_email, emp_id: base.emp_id, full_name: base.full_name },
    period_start: iso(earlier2),
    period_end: iso(now),
    current_status: base.current_status,
    total_hours_worked: base.total_hours,
    current_working_hours: base.current_status === 'working' ? 2.1 : 0,
    total_entries: base.total_entries,
    completed_entries: base.entries.filter(e => !!e.clock_out).length,
    flagged_entries: base.entries.filter(e => e.is_flagged).length,
    last_clock_in: base.last_clock_in,
    last_clock_out: base.last_clock_out,
    compliance_rate: 97,
    entries: base.entries,
  };
};
