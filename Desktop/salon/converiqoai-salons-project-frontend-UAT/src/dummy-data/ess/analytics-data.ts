// Dummy data for ESS Analytics sub-module
// This file can be easily deleted when no longer needed

export interface AttendanceAnalytics {
  total_employees: number;
  present_today: number;
  absent_today: number;
  on_leave_today: number;
  late_entries_today: number;
  early_exits_today: number;
  average_attendance_percentage: number;
  attendance_trend: {
    date: string;
    present: number;
    absent: number;
    on_leave: number;
  }[];
  department_wise_attendance: {
    department: string;
    total_employees: number;
    present: number;
    absent: number;
    attendance_percentage: number;
  }[];
  top_attenders: {
    employee_id: string;
    employee_name: string;
    attendance_percentage: number;
    total_days_present: number;
  }[];
  leave_analytics: {
    total_leave_requests: number;
    pending: number;
    approved: number;
    rejected: number;
    leave_types_distribution: {
      type: string;
      count: number;
    }[];
  };
  overtime_analytics: {
    total_overtime_hours: number;
    average_overtime_per_employee: number;
    top_overtime_employees: {
      employee_id: string;
      employee_name: string;
      overtime_hours: number;
    }[];
  };
}

export const sampleAttendanceAnalytics: AttendanceAnalytics = {
  total_employees: 50,
  present_today: 42,
  absent_today: 5,
  on_leave_today: 3,
  late_entries_today: 8,
  early_exits_today: 2,
  average_attendance_percentage: 87.5,
  attendance_trend: [
    { date: "2025-01-14", present: 45, absent: 3, on_leave: 2 },
    { date: "2025-01-15", present: 44, absent: 4, on_leave: 2 },
    { date: "2025-01-16", present: 46, absent: 2, on_leave: 2 },
    { date: "2025-01-17", present: 43, absent: 5, on_leave: 2 },
    { date: "2025-01-18", present: 45, absent: 3, on_leave: 2 },
    { date: "2025-01-19", present: 44, absent: 4, on_leave: 2 },
    { date: "2025-01-20", present: 42, absent: 5, on_leave: 3 },
  ],
  department_wise_attendance: [
    {
      department: "Styling",
      total_employees: 12,
      present: 11,
      absent: 1,
      attendance_percentage: 91.7,
    },
    {
      department: "Haircut",
      total_employees: 10,
      present: 9,
      absent: 1,
      attendance_percentage: 90.0,
    },
    {
      department: "Color Specialist",
      total_employees: 8,
      present: 7,
      absent: 1,
      attendance_percentage: 87.5,
    },
    {
      department: "Spa",
      total_employees: 6,
      present: 5,
      absent: 1,
      attendance_percentage: 83.3,
    },
    {
      department: "Makeup",
      total_employees: 5,
      present: 5,
      absent: 0,
      attendance_percentage: 100.0,
    },
    {
      department: "Customer Success",
      total_employees: 4,
      present: 3,
      absent: 1,
      attendance_percentage: 75.0,
    },
    {
      department: "Management",
      total_employees: 5,
      present: 4,
      absent: 0,
      attendance_percentage: 80.0,
    },
  ],
  top_attenders: [
    {
      employee_id: "EMP002",
      employee_name: "Amit Verma",
      attendance_percentage: 95.5,
      total_days_present: 21,
    },
    {
      employee_id: "EMP001",
      employee_name: "Priya Sharma",
      attendance_percentage: 90.9,
      total_days_present: 20,
    },
    {
      employee_id: "EMP005",
      employee_name: "Sneha Patel",
      attendance_percentage: 90.9,
      total_days_present: 20,
    },
    {
      employee_id: "EMP007",
      employee_name: "Karishma Gill",
      attendance_percentage: 90.0,
      total_days_present: 18,
    },
    {
      employee_id: "EMP006",
      employee_name: "Divya Rao",
      attendance_percentage: 88.9,
      total_days_present: 20,
    },
  ],
  leave_analytics: {
    total_leave_requests: 45,
    pending: 12,
    approved: 30,
    rejected: 3,
    leave_types_distribution: [
      { type: "Casual Leave", count: 18 },
      { type: "Sick Leave", count: 12 },
      { type: "Earned Leave", count: 8 },
      { type: "Comp Off", count: 5 },
      { type: "Emergency Leave", count: 2 },
    ],
  },
  overtime_analytics: {
    total_overtime_hours: 125,
    average_overtime_per_employee: 2.5,
    top_overtime_employees: [
      {
        employee_id: "EMP002",
        employee_name: "Amit Verma",
        overtime_hours: 8,
      },
      {
        employee_id: "EMP001",
        employee_name: "Priya Sharma",
        overtime_hours: 5,
      },
      {
        employee_id: "EMP005",
        employee_name: "Sneha Patel",
        overtime_hours: 3,
      },
      {
        employee_id: "EMP003",
        employee_name: "Neha Gupta",
        overtime_hours: 2,
      },
    ],
  },
};

export const sampleMonthlyAttendanceReport = {
  month: "January 2025",
  total_working_days: 22,
  average_attendance: 87.5,
  total_present: 945,
  total_absent: 85,
  total_leave: 70,
  department_performance: [
    { department: "Makeup", attendance: 100.0 },
    { department: "Styling", attendance: 91.7 },
    { department: "Haircut", attendance: 90.0 },
    { department: "Color Specialist", attendance: 87.5 },
    { department: "Spa", attendance: 83.3 },
    { department: "Customer Success", attendance: 75.0 },
  ],
};

export const sampleLeaveTrends = {
  monthly: [
    { month: "Oct 2024", requests: 38, approved: 32, rejected: 6 },
    { month: "Nov 2024", requests: 42, approved: 35, rejected: 7 },
    { month: "Dec 2024", requests: 45, approved: 38, rejected: 7 },
    { month: "Jan 2025", requests: 45, approved: 30, rejected: 3 },
  ],
  by_type: [
    { type: "Casual Leave", trend: [15, 18, 20, 18] },
    { type: "Sick Leave", trend: [10, 12, 14, 12] },
    { type: "Earned Leave", trend: [8, 7, 6, 8] },
    { type: "Comp Off", trend: [3, 4, 4, 5] },
    { type: "Emergency Leave", trend: [2, 1, 1, 2] },
  ],
};

