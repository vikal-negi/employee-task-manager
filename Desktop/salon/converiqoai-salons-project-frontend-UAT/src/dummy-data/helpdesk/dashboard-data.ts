// Dummy data for Helpdesk Dashboard sub-module
// This file can be easily deleted when no longer needed

export interface DashboardMetrics {
  total_tickets: number;
  open_tickets: number;
  in_progress_tickets: number;
  resolved_tickets: number;
  closed_tickets: number;
  avg_resolution_time_hours: number;
  first_response_time_hours: number;
  customer_satisfaction_score: number;
  tickets_by_priority: {
    low: number;
    medium: number;
    high: number;
    urgent: number;
  };
  tickets_by_category: {
    category: string;
    count: number;
    percentage: number;
  }[];
  tickets_by_status: {
    status: string;
    count: number;
    percentage: number;
  }[];
  recent_tickets: {
    id: string;
    ticket_number: string;
    title: string;
    status: string;
    priority: string;
    created_at: string;
    assigned_to?: string;
  }[];
  team_performance: {
    team_name: string;
    total_tickets: number;
    resolved: number;
    avg_resolution_time: number;
    satisfaction_score: number;
  }[];
  trend_data: {
    date: string;
    opened: number;
    resolved: number;
    closed: number;
  }[];
}

export const sampleHelpdeskDashboardMetrics: DashboardMetrics = {
  total_tickets: 342,
  open_tickets: 45,
  in_progress_tickets: 28,
  resolved_tickets: 245,
  closed_tickets: 24,
  avg_resolution_time_hours: 18.5,
  first_response_time_hours: 2.3,
  customer_satisfaction_score: 4.6,
  tickets_by_priority: {
    low: 156,
    medium: 98,
    high: 65,
    urgent: 23,
  },
  tickets_by_category: [
    { category: "Equipment", count: 89, percentage: 26.0 },
    { category: "Customer Service", count: 76, percentage: 22.2 },
    { category: "IT", count: 65, percentage: 19.0 },
    { category: "Procurement", count: 54, percentage: 15.8 },
    { category: "HR", count: 32, percentage: 9.4 },
    { category: "Facilities", count: 26, percentage: 7.6 },
  ],
  tickets_by_status: [
    { status: "Open", count: 45, percentage: 13.2 },
    { status: "In Progress", count: 28, percentage: 8.2 },
    { status: "Resolved", count: 245, percentage: 71.6 },
    { status: "Closed", count: 24, percentage: 7.0 },
  ],
  recent_tickets: [
    {
      id: "ticket-001",
      ticket_number: "HD-2025-089",
      title: "POS Terminal Freezing Issue",
      status: "In Progress",
      priority: "High",
      created_at: "2025-01-20T14:30:00Z",
      assigned_to: "IT Support",
    },
    {
      id: "ticket-002",
      ticket_number: "HD-2025-088",
      title: "Hair Dryer Not Working",
      status: "Open",
      priority: "High",
      created_at: "2025-01-20T13:15:00Z",
      assigned_to: "Maintenance Team",
    },
    {
      id: "ticket-003",
      ticket_number: "HD-2025-087",
      title: "Customer Complaint - Service Quality",
      status: "In Progress",
      priority: "Medium",
      created_at: "2025-01-20T12:00:00Z",
      assigned_to: "Neha Gupta",
    },
    {
      id: "ticket-004",
      ticket_number: "HD-2025-086",
      title: "Supply Request - Hair Products",
      status: "Resolved",
      priority: "Low",
      created_at: "2025-01-20T11:00:00Z",
      assigned_to: "Procurement Team",
    },
    {
      id: "ticket-005",
      ticket_number: "HD-2025-085",
      title: "Software Issue - Appointment System",
      status: "Open",
      priority: "Urgent",
      created_at: "2025-01-20T10:30:00Z",
      assigned_to: "IT Support",
    },
    {
      id: "ticket-006",
      ticket_number: "HD-2025-084",
      title: "Employee Training Request",
      status: "Open",
      priority: "Medium",
      created_at: "2025-01-20T09:15:00Z",
      assigned_to: "HR Department",
    },
    {
      id: "ticket-007",
      ticket_number: "HD-2025-083",
      title: "Keratin Kit Stock Alert",
      status: "Resolved",
      priority: "Medium",
      created_at: "2025-01-19T16:00:00Z",
      assigned_to: "Procurement Team",
    },
    {
      id: "ticket-008",
      ticket_number: "HD-2025-082",
      title: "Payroll Issue - Missing Allowance",
      status: "Resolved",
      priority: "High",
      created_at: "2025-01-19T14:30:00Z",
      assigned_to: "HR Support",
    },
  ],
  team_performance: [
    {
      team_name: "IT Support",
      total_tickets: 65,
      resolved: 58,
      avg_resolution_time: 12.5,
      satisfaction_score: 4.7,
    },
    {
      team_name: "Customer Service",
      total_tickets: 76,
      resolved: 71,
      avg_resolution_time: 8.2,
      satisfaction_score: 4.8,
    },
    {
      team_name: "Maintenance Team",
      total_tickets: 89,
      resolved: 82,
      avg_resolution_time: 24.0,
      satisfaction_score: 4.5,
    },
    {
      team_name: "Procurement Team",
      total_tickets: 54,
      resolved: 52,
      avg_resolution_time: 36.0,
      satisfaction_score: 4.6,
    },
    {
      team_name: "HR Department",
      total_tickets: 32,
      resolved: 30,
      avg_resolution_time: 48.0,
      satisfaction_score: 4.4,
    },
    {
      team_name: "Facilities Management",
      total_tickets: 26,
      resolved: 24,
      avg_resolution_time: 72.0,
      satisfaction_score: 4.3,
    },
  ],
  trend_data: [
    { date: "2025-01-14", opened: 12, resolved: 15, closed: 8 },
    { date: "2025-01-15", opened: 18, resolved: 14, closed: 10 },
    { date: "2025-01-16", opened: 15, resolved: 16, closed: 9 },
    { date: "2025-01-17", opened: 20, resolved: 18, closed: 12 },
    { date: "2025-01-18", opened: 16, resolved: 19, closed: 11 },
    { date: "2025-01-19", opened: 14, resolved: 17, closed: 9 },
    { date: "2025-01-20", opened: 22, resolved: 20, closed: 13 },
  ],
};

export const sampleSLACompliance = {
  urgent: { target: 2, actual: 1.8, compliance: 95 },
  high: { target: 8, actual: 7.5, compliance: 94 },
  medium: { target: 24, actual: 22.3, compliance: 93 },
  low: { target: 72, actual: 68.2, compliance: 95 },
};

export const sampleTopAgents = [
  {
    name: "Neha Gupta",
    department: "Customer Service",
    tickets_resolved: 45,
    avg_resolution_time: 6.5,
    satisfaction_score: 4.9,
  },
  {
    name: "Priya Sharma",
    department: "Customer Service",
    tickets_resolved: 42,
    avg_resolution_time: 7.2,
    satisfaction_score: 4.8,
  },
  {
    name: "Amit Verma",
    department: "IT Support",
    tickets_resolved: 38,
    avg_resolution_time: 10.5,
    satisfaction_score: 4.7,
  },
  {
    name: "Divya Rao",
    department: "Procurement",
    tickets_resolved: 35,
    avg_resolution_time: 32.0,
    satisfaction_score: 4.6,
  },
];

export const sampleTicketTrends = {
  weekly: {
    monday: { opened: 18, resolved: 16 },
    tuesday: { opened: 22, resolved: 20 },
    wednesday: { opened: 20, resolved: 19 },
    thursday: { opened: 24, resolved: 22 },
    friday: { opened: 19, resolved: 18 },
    saturday: { opened: 12, resolved: 10 },
    sunday: { opened: 8, resolved: 7 },
  },
  monthly: [
    { month: "Oct 2024", opened: 280, resolved: 265 },
    { month: "Nov 2024", opened: 295, resolved: 280 },
    { month: "Dec 2024", opened: 310, resolved: 295 },
    { month: "Jan 2025", opened: 342, resolved: 320 },
  ],
};

