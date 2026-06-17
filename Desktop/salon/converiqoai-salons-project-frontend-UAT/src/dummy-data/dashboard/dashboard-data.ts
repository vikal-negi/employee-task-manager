// Dummy data for Dashboard module
// This file can be easily deleted when no longer needed

export interface DashboardMetrics {
  threads: number;
  documents: number;
  leads: number;
  applicants: number;
  tickets: number;
}

export interface Activity {
  type: 'session_history' | 'lead' | 'job_applicant' | 'employee' | 'customer' | 'ticket';
  created_at: string;
  title?: string;
  domain?: string;
  history_count?: number;
  name?: string;
  source?: string;
  interest?: string;
  job_category?: string;
  status?: string;
  issue_type?: string;
  issue?: string;
}

export type DocumentsBreakdown = Record<string, number>;

export const sampleDashboardMetrics: DashboardMetrics = {
  threads: 372,
  documents: 264,
  leads: 143,
  applicants: 58,
  tickets: 112,
};

export const sampleDocumentsBreakdown: DocumentsBreakdown = {
  "domain_1": 52,
  "domain_2": 48,
  "domain_3": 56,
  "domain_4": 44,
  "domain_5": 64,
};

export const sampleActivities: Activity[] = [
  {
    type: "session_history",
    created_at: "2025-01-15T10:30:00Z",
    title: "Haircut Inquiry",
    domain: "domain_1",
    history_count: 12,
  },
  {
    type: "lead",
    created_at: "2025-01-15T09:15:00Z",
    name: "Rajesh Kumar",
    source: "Website",
    interest: "Premium Services",
  },
  {
    type: "job_applicant",
    created_at: "2025-01-14T16:45:00Z",
    name: "Priya Sharma",
    job_category: "Stylist",
    status: "Pending",
  },
  {
    type: "customer",
    created_at: "2025-01-14T14:20:00Z",
    name: "Arjun Malhotra",
    source: "Website",
  },
  {
    type: "employee",
    created_at: "2025-01-14T11:30:00Z",
    name: "Amit Verma",
    status: "Active",
  },
  {
    type: "session_history",
    created_at: "2025-01-13T15:00:00Z",
    title: "Beard Styling Services",
    domain: "domain_2",
    history_count: 8,
  },
  {
    type: "lead",
    created_at: "2025-01-13T13:20:00Z",
    name: "Sneha Patel",
    source: "Referral",
    interest: "Bulk Booking",
  },
  {
    type: "job_applicant",
    created_at: "2025-01-12T10:00:00Z",
    name: "Neha Gupta",
    job_category: "Color Specialist",
    status: "Approved",
  },
  {
    type: "ticket",
    created_at: "2025-01-12T08:15:00Z",
    issue_type: "Equipment",
    issue: "Hair steamer malfunction",
    status: "Open",
  },
  {
    type: "lead",
    created_at: "2025-01-11T17:40:00Z",
    name: "Ishita Kapoor",
    source: "Website",
    interest: "Keratin Program",
  },
  {
    type: "session_history",
    created_at: "2025-01-11T13:05:00Z",
    title: "Spa Membership Query",
    domain: "domain_4",
    history_count: 5,
  },
  {
    type: "customer",
    created_at: "2025-01-10T09:50:00Z",
    name: "Vivek Sethi",
    source: "Referral",
  },
  {
    type: "job_applicant",
    created_at: "2025-01-10T08:20:00Z",
    name: "Karishma Gill",
    job_category: "Makeup Artist",
    status: "Shortlisted",
  },
  {
    type: "employee",
    created_at: "2025-01-09T15:00:00Z",
    name: "Divya Rao",
    status: "Active",
  },
];





