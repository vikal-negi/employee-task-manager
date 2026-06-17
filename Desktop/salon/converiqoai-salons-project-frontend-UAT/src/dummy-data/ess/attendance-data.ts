// Dummy data for ESS Attendance sub-module
// This file can be easily deleted when no longer needed

export interface AttendanceRecord {
  id: string;
  employee_id: string;
  employee_name: string;
  date: string;
  check_in?: string;
  check_out?: string;
  total_hours?: number;
  status: "Present" | "Absent" | "Half Day" | "Leave" | "Holiday";
  late_entry?: boolean;
  early_exit?: boolean;
  overtime_hours?: number;
  location?: string;
  notes?: string;
}

export interface AttendanceSummary {
  employee_id: string;
  employee_name: string;
  total_days: number;
  present_days: number;
  absent_days: number;
  leave_days: number;
  half_days: number;
  total_hours: number;
  overtime_hours: number;
  attendance_percentage: number;
}

export interface LeaveRequest {
  id: string;
  employee_id: string;
  employee_name: string;
  leave_type: "Sick Leave" | "Casual Leave" | "Earned Leave" | "Comp Off" | "Emergency Leave";
  start_date: string;
  end_date: string;
  days: number;
  reason: string;
  status: "Pending" | "Approved" | "Rejected";
  applied_at: string;
  approved_by?: string;
  approved_at?: string;
  rejection_reason?: string;
}

export const sampleAttendanceRecords: AttendanceRecord[] = [
  {
    id: "att-001",
    employee_id: "EMP001",
    employee_name: "Priya Sharma",
    date: "2025-01-20",
    check_in: "09:15",
    check_out: "18:30",
    total_hours: 9.25,
    status: "Present",
    late_entry: true,
    overtime_hours: 0.5,
    location: "Main Branch",
  },
  {
    id: "att-002",
    employee_id: "EMP002",
    employee_name: "Amit Verma",
    date: "2025-01-20",
    check_in: "09:00",
    check_out: "18:00",
    total_hours: 9.0,
    status: "Present",
    location: "Main Branch",
  },
  {
    id: "att-003",
    employee_id: "EMP003",
    employee_name: "Neha Gupta",
    date: "2025-01-20",
    check_in: "09:05",
    check_out: "17:45",
    total_hours: 8.67,
    status: "Present",
    early_exit: true,
    location: "Main Branch",
  },
  {
    id: "att-004",
    employee_id: "EMP004",
    employee_name: "Rajesh Kumar",
    date: "2025-01-20",
    status: "Leave",
    notes: "Sick Leave",
  },
  {
    id: "att-005",
    employee_id: "EMP005",
    employee_name: "Sneha Patel",
    date: "2025-01-20",
    check_in: "10:00",
    check_out: "14:00",
    total_hours: 4.0,
    status: "Half Day",
    notes: "Personal work",
  },
  {
    id: "att-006",
    employee_id: "EMP001",
    employee_name: "Priya Sharma",
    date: "2025-01-19",
    check_in: "09:00",
    check_out: "18:00",
    total_hours: 9.0,
    status: "Present",
    location: "Main Branch",
  },
  {
    id: "att-007",
    employee_id: "EMP002",
    employee_name: "Amit Verma",
    date: "2025-01-19",
    check_in: "09:00",
    check_out: "19:00",
    total_hours: 10.0,
    status: "Present",
    overtime_hours: 1.0,
    location: "Main Branch",
  },
  {
    id: "att-008",
    employee_id: "EMP006",
    employee_name: "Divya Rao",
    date: "2025-01-20",
    check_in: "09:00",
    check_out: "18:00",
    total_hours: 9.0,
    status: "Present",
    location: "Spa Area",
  },
];

export const sampleAttendanceSummaries: AttendanceSummary[] = [
  {
    employee_id: "EMP001",
    employee_name: "Priya Sharma",
    total_days: 22,
    present_days: 20,
    absent_days: 1,
    leave_days: 1,
    half_days: 0,
    total_hours: 180,
    overtime_hours: 5,
    attendance_percentage: 90.9,
  },
  {
    employee_id: "EMP002",
    employee_name: "Amit Verma",
    total_days: 22,
    present_days: 21,
    absent_days: 0,
    leave_days: 1,
    half_days: 0,
    total_hours: 189,
    overtime_hours: 8,
    attendance_percentage: 95.5,
  },
  {
    employee_id: "EMP003",
    employee_name: "Neha Gupta",
    total_days: 22,
    present_days: 19,
    absent_days: 2,
    leave_days: 1,
    half_days: 0,
    total_hours: 171,
    overtime_hours: 2,
    attendance_percentage: 86.4,
  },
  {
    employee_id: "EMP004",
    employee_name: "Rajesh Kumar",
    total_days: 22,
    present_days: 18,
    absent_days: 3,
    leave_days: 1,
    half_days: 0,
    total_hours: 162,
    overtime_hours: 0,
    attendance_percentage: 81.8,
  },
  {
    employee_id: "EMP005",
    employee_name: "Sneha Patel",
    total_days: 22,
    present_days: 20,
    absent_days: 1,
    leave_days: 0,
    half_days: 1,
    total_hours: 178,
    overtime_hours: 3,
    attendance_percentage: 90.9,
  },
];

export const sampleLeaveRequests: LeaveRequest[] = [
  {
    id: "leave-001",
    employee_id: "EMP001",
    employee_name: "Priya Sharma",
    leave_type: "Casual Leave",
    start_date: "2025-01-25",
    end_date: "2025-01-26",
    days: 2,
    reason: "Family function",
    status: "Pending",
    applied_at: "2025-01-20T10:00:00Z",
  },
  {
    id: "leave-002",
    employee_id: "EMP002",
    employee_name: "Amit Verma",
    leave_type: "Sick Leave",
    start_date: "2025-01-21",
    end_date: "2025-01-21",
    days: 1,
    reason: "Fever and cold",
    status: "Approved",
    applied_at: "2025-01-20T08:00:00Z",
    approved_by: "Manager",
    approved_at: "2025-01-20T09:00:00Z",
  },
  {
    id: "leave-003",
    employee_id: "EMP003",
    employee_name: "Neha Gupta",
    leave_type: "Earned Leave",
    start_date: "2025-02-01",
    end_date: "2025-02-05",
    days: 5,
    reason: "Vacation",
    status: "Pending",
    applied_at: "2025-01-19T14:00:00Z",
  },
  {
    id: "leave-004",
    employee_id: "EMP004",
    employee_name: "Rajesh Kumar",
    leave_type: "Comp Off",
    start_date: "2025-01-22",
    end_date: "2025-01-22",
    days: 1,
    reason: "Worked on Sunday",
    status: "Approved",
    applied_at: "2025-01-20T11:00:00Z",
    approved_by: "HR Manager",
    approved_at: "2025-01-20T12:00:00Z",
  },
  {
    id: "leave-005",
    employee_id: "EMP005",
    employee_name: "Sneha Patel",
    leave_type: "Emergency Leave",
    start_date: "2025-01-20",
    end_date: "2025-01-20",
    days: 1,
    reason: "Medical emergency in family",
    status: "Approved",
    applied_at: "2025-01-20T07:00:00Z",
    approved_by: "Manager",
    approved_at: "2025-01-20T07:30:00Z",
  },
];

export const sampleLeaveBalances = [
  {
    employee_id: "EMP001",
    employee_name: "Priya Sharma",
    sick_leave: 8,
    casual_leave: 10,
    earned_leave: 15,
    comp_off: 2,
    emergency_leave: 3,
  },
  {
    employee_id: "EMP002",
    employee_name: "Amit Verma",
    sick_leave: 7,
    casual_leave: 8,
    earned_leave: 12,
    comp_off: 1,
    emergency_leave: 2,
  },
  {
    employee_id: "EMP003",
    employee_name: "Neha Gupta",
    sick_leave: 6,
    casual_leave: 9,
    earned_leave: 14,
    comp_off: 0,
    emergency_leave: 3,
  },
];

export const sampleHolidays = [
  { date: "2025-01-26", name: "Republic Day", type: "National Holiday" },
  { date: "2025-03-08", name: "Holi", type: "Festival" },
  { date: "2025-04-14", name: "Ambedkar Jayanti", type: "National Holiday" },
  { date: "2025-08-15", name: "Independence Day", type: "National Holiday" },
  { date: "2025-10-02", name: "Gandhi Jayanti", type: "National Holiday" },
];

