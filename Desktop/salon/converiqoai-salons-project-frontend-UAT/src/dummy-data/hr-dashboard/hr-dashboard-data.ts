// Dummy data for HR Dashboard module
// This file can be easily deleted when no longer needed

export interface HRMetrics {
  total_employees: number;
  active_employees: number;
  new_hires_this_month: number;
  employees_on_leave: number;
  pending_approvals: number;
  open_positions: number;
  department_distribution: {
    department: string;
    count: number;
    percentage: number;
  }[];
  recent_hires: {
    id: string;
    name: string;
    department: string;
    position: string;
    join_date: string;
  }[];
  upcoming_events: {
    id: string;
    title: string;
    type: "Birthday" | "Anniversary" | "Training" | "Meeting" | "Holiday";
    date: string;
  }[];
  leave_summary: {
    pending: number;
    approved: number;
    rejected: number;
    total_requests: number;
  };
}

export interface Candidate {
  id: string;
  name: string;
  email: string;
  phone: string;
  position: string;
  status: "Applied" | "Screening" | "Interview" | "Offer" | "Hired" | "Rejected";
  applied_date: string;
  experience_years: number;
  skills: string[];
  interview_date?: string;
  interview_status?: "Scheduled" | "Completed" | "Pending";
}

export const sampleHRMetrics: HRMetrics = {
  total_employees: 50,
  active_employees: 48,
  new_hires_this_month: 3,
  employees_on_leave: 5,
  pending_approvals: 8,
  open_positions: 4,
  department_distribution: [
    { department: "Styling", count: 12, percentage: 24.0 },
    { department: "Haircut", count: 10, percentage: 20.0 },
    { department: "Color Specialist", count: 8, percentage: 16.0 },
    { department: "Spa", count: 6, percentage: 12.0 },
    { department: "Makeup", count: 5, percentage: 10.0 },
    { department: "Customer Success", count: 4, percentage: 8.0 },
    { department: "Management", count: 5, percentage: 10.0 },
  ],
  recent_hires: [
    {
      id: "emp-new-001",
      name: "Arjun Malhotra",
      department: "Styling",
      position: "Senior Hair Stylist",
      join_date: "2025-01-15",
    },
    {
      id: "emp-new-002",
      name: "Pooja Shah",
      department: "Makeup",
      position: "Makeup Artist",
      join_date: "2025-01-10",
    },
    {
      id: "emp-new-003",
      name: "Siddharth Nair",
      department: "Beard Specialist",
      position: "Beard Specialist",
      join_date: "2025-01-08",
    },
  ],
  upcoming_events: [
    {
      id: "event-001",
      title: "Priya Sharma's Birthday",
      type: "Birthday",
      date: "2025-01-22",
    },
    {
      id: "event-002",
      title: "Amit Verma - 2 Year Anniversary",
      type: "Anniversary",
      date: "2025-01-25",
    },
    {
      id: "event-003",
      title: "Team Training Session",
      type: "Training",
      date: "2025-01-28",
    },
    {
      id: "event-004",
      title: "Republic Day",
      type: "Holiday",
      date: "2025-01-26",
    },
  ],
  leave_summary: {
    pending: 8,
    approved: 25,
    rejected: 2,
    total_requests: 35,
  },
};

export const sampleCandidates: Candidate[] = [
  {
    id: "cand-001",
    name: "Priya Sharma",
    email: "priya.sharma@example.com",
    phone: "+91 98765 11111",
    position: "Senior Hair Stylist",
    status: "Interview",
    applied_date: "2025-01-15",
    experience_years: 6,
    skills: ["Hair Cutting", "Styling", "Coloring"],
    interview_date: "2025-01-25",
    interview_status: "Scheduled",
  },
  {
    id: "cand-002",
    name: "Amit Verma",
    email: "amit.verma@example.com",
    phone: "+91 98765 22222",
    position: "Senior Hair Stylist",
    status: "Offer",
    applied_date: "2025-01-14",
    experience_years: 8,
    skills: ["Hair Cutting", "Styling", "Advanced Techniques"],
    interview_date: "2025-01-20",
    interview_status: "Completed",
  },
  {
    id: "cand-003",
    name: "Neha Gupta",
    email: "neha.gupta@example.com",
    phone: "+91 98765 33333",
    position: "Color Specialist",
    status: "Screening",
    applied_date: "2025-01-16",
    experience_years: 5,
    skills: ["Hair Coloring", "Color Theory"],
  },
];

export const sampleInterviewSchedule = [
  {
    id: "interview-001",
    candidate_name: "Priya Sharma",
    position: "Senior Hair Stylist",
    interview_date: "2025-01-25",
    interview_time: "10:00 AM",
    interviewers: ["HR Manager", "Department Head"],
    status: "Scheduled",
  },
  {
    id: "interview-002",
    candidate_name: "Vikram Singh",
    position: "Senior Hair Stylist",
    interview_date: "2025-01-24",
    interview_time: "2:00 PM",
    interviewers: ["HR Manager", "Department Head"],
    status: "Scheduled",
  },
];

