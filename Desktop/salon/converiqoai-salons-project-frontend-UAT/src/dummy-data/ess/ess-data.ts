// Dummy data for ESS (Employee Self-Service) module
// This file can be easily deleted when no longer needed

export interface LeaveRequest {
  id: string;
  employee_id: string;
  employee_name: string;
  leave_type: "Sick Leave" | "Casual Leave" | "Earned Leave" | "Compensatory Off";
  start_date: string;
  end_date: string;
  days: number;
  status: "Pending" | "Approved" | "Rejected";
  reason: string;
  applied_at: string;
  approved_by?: string;
  comments?: string;
}

export interface AttendanceRecord {
  id: string;
  employee_id: string;
  employee_name: string;
  date: string;
  check_in: string;
  check_out?: string;
  status: "Present" | "Absent" | "Half Day" | "Leave";
  hours_worked?: number;
  late_entry?: boolean;
  early_exit?: boolean;
}

export interface ExpenseClaim {
  id: string;
  employee_id: string;
  employee_name: string;
  expense_type: "Travel" | "Meal" | "Accommodation" | "Other";
  amount: number;
  date: string;
  description: string;
  status: "Pending" | "Approved" | "Rejected";
  receipt_url?: string;
  applied_at: string;
  approved_by?: string;
}

export const sampleLeaveRequests: LeaveRequest[] = [
  {
    id: "1",
    employee_id: "EMP001",
    employee_name: "Priya Sharma",
    leave_type: "Sick Leave",
    start_date: "2025-01-20",
    end_date: "2025-01-21",
    days: 2,
    status: "Pending",
    reason: "Fever and cold",
    applied_at: "2025-01-15T10:00:00Z",
  },
  {
    id: "2",
    employee_id: "EMP002",
    employee_name: "Amit Verma",
    leave_type: "Casual Leave",
    start_date: "2025-01-25",
    end_date: "2025-01-25",
    days: 1,
    status: "Approved",
    reason: "Personal work",
    applied_at: "2025-01-10T09:00:00Z",
    approved_by: "Manager",
  },
  {
    id: "3",
    employee_id: "EMP003",
    employee_name: "Neha Gupta",
    leave_type: "Earned Leave",
    start_date: "2025-02-01",
    end_date: "2025-02-05",
    days: 5,
    status: "Pending",
    reason: "Family vacation",
    applied_at: "2025-01-14T11:30:00Z",
  },
  {
    id: "4",
    employee_id: "EMP004",
    employee_name: "Rajesh Kumar",
    leave_type: "Compensatory Off",
    start_date: "2025-01-28",
    end_date: "2025-01-29",
    days: 2,
    status: "Approved",
    reason: "Worked weekend shift",
    applied_at: "2025-01-16T13:45:00Z",
    approved_by: "Operations Lead",
    comments: "Enjoy the break!",
  },
  {
    id: "5",
    employee_id: "EMP005",
    employee_name: "Sneha Patel",
    leave_type: "Sick Leave",
    start_date: "2025-02-10",
    end_date: "2025-02-11",
    days: 2,
    status: "Pending",
    reason: "Dental procedure",
    applied_at: "2025-01-18T09:15:00Z",
  },
];

export const sampleAttendanceRecords: AttendanceRecord[] = [
  {
    id: "1",
    employee_id: "EMP001",
    employee_name: "Priya Sharma",
    date: "2025-01-15",
    check_in: "09:00",
    check_out: "18:00",
    status: "Present",
    hours_worked: 9,
  },
  {
    id: "2",
    employee_id: "EMP002",
    employee_name: "Amit Verma",
    date: "2025-01-15",
    check_in: "09:15",
    check_out: "18:30",
    status: "Present",
    hours_worked: 9.25,
    late_entry: true,
  },
  {
    id: "3",
    employee_id: "EMP003",
    employee_name: "Neha Gupta",
    date: "2025-01-15",
    check_in: "09:00",
    check_out: "14:00",
    status: "Half Day",
    hours_worked: 5,
    early_exit: true,
  },
  {
    id: "4",
    employee_id: "EMP004",
    employee_name: "Rajesh Kumar",
    date: "2025-01-15",
    check_in: "08:45",
    check_out: "18:15",
    status: "Present",
    hours_worked: 9.5,
  },
  {
    id: "5",
    employee_id: "EMP006",
    employee_name: "Divya Rao",
    date: "2025-01-15",
    check_in: "09:10",
    check_out: "17:30",
    status: "Present",
    hours_worked: 8.33,
    late_entry: true,
  },
  {
    id: "6",
    employee_id: "EMP007",
    employee_name: "Karishma Gill",
    date: "2025-01-15",
    check_in: "09:00",
    status: "Leave",
  },
];

export const sampleExpenseClaims: ExpenseClaim[] = [
  {
    id: "1",
    employee_id: "EMP001",
    employee_name: "Priya Sharma",
    expense_type: "Travel",
    amount: 2500,
    date: "2025-01-10",
    description: "Taxi fare for client visit",
    status: "Approved",
    applied_at: "2025-01-11T10:00:00Z",
    approved_by: "Manager",
  },
  {
    id: "2",
    employee_id: "EMP002",
    employee_name: "Amit Verma",
    expense_type: "Meal",
    amount: 800,
    date: "2025-01-12",
    description: "Lunch with client",
    status: "Pending",
    applied_at: "2025-01-13T09:00:00Z",
  },
  {
    id: "3",
    employee_id: "EMP003",
    employee_name: "Neha Gupta",
    expense_type: "Accommodation",
    amount: 5000,
    date: "2025-01-08",
    description: "Hotel stay for training",
    status: "Approved",
    applied_at: "2025-01-09T11:00:00Z",
    approved_by: "HR Manager",
  },
  {
    id: "4",
    employee_id: "EMP004",
    employee_name: "Rajesh Kumar",
    expense_type: "Travel",
    amount: 3200,
    date: "2025-01-09",
    description: "Cab for client meeting",
    status: "Pending",
    applied_at: "2025-01-10T08:00:00Z",
  },
  {
    id: "5",
    employee_id: "EMP005",
    employee_name: "Sneha Patel",
    expense_type: "Other",
    amount: 1500,
    date: "2025-01-05",
    description: "Workshop materials",
    status: "Approved",
    applied_at: "2025-01-06T10:00:00Z",
    approved_by: "Education Lead",
  },
];





