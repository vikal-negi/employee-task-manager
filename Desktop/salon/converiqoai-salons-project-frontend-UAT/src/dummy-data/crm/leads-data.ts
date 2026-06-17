// Dummy data for CRM Leads module
// This file can be easily deleted when no longer needed

export interface Lead {
  id: number;
  name: string;
  email: string;
  phone: string;
  company_name?: string;
  lead_metadata: string;
  source: string;
  score?: number;
  created_at: string;
  status: string;
  interest?: string;
  message?: string;
  appointment_count?: number;
  agent?: string;
  appointment?: {
    date: string;
    time: string;
    status: string;
    notes?: string;
  };
  assigned_agent_name?: string;
  _id?: string;
}

export interface Employee {
  emp_id: string;
  full_name: string;
  email: string;
  phone: string;
  department: string;
  created_at: string;
  id: string;
}

export const sampleLeads: Lead[] = [
  {
    id: 1,
    name: "Rajesh Kumar",
    email: "rajesh.kumar@example.com",
    phone: "+91 98765 43210",
    company_name: "Kumar Enterprises",
    lead_metadata: "Interested in premium salon services",
    source: "Website",
    score: 85,
    created_at: "2025-01-15T10:30:00Z",
    status: "New",
    interest: "Premium Services",
    message: "Looking for premium hair styling services",
    appointment_count: 0,
    agent: "agent-1",
    assigned_agent_name: "Priya Sharma",
  },
  {
    id: 2,
    name: "Sneha Patel",
    email: "sneha.patel@example.com",
    phone: "+91 98765 43211",
    company_name: "Patel Beauty Salon",
    lead_metadata: "Bulk booking inquiry",
    source: "Referral",
    score: 92,
    created_at: "2025-01-14T14:20:00Z",
    status: "Contacted",
    interest: "Bulk Booking",
    message: "Need services for 10 employees",
    appointment_count: 1,
    agent: "agent-2",
    assigned_agent_name: "Amit Verma",
    appointment: {
      date: "2025-01-20",
      time: "14:00",
      status: "Scheduled",
      notes: "Follow up required",
    },
  },
  {
    id: 3,
    name: "Vikram Singh",
    email: "vikram.singh@example.com",
    phone: "+91 98765 43212",
    lead_metadata: "Regular customer inquiry",
    source: "Social Media",
    score: 78,
    created_at: "2025-01-13T09:15:00Z",
    status: "Qualified",
    interest: "Regular Services",
    message: "Interested in monthly membership",
    appointment_count: 0,
  },
  {
    id: 4,
    name: "Anjali Desai",
    email: "anjali.desai@example.com",
    phone: "+91 98765 43213",
    company_name: "Desai Group",
    lead_metadata: "Corporate package inquiry",
    source: "Email",
    score: 88,
    created_at: "2025-01-12T16:45:00Z",
    status: "In Progress",
    interest: "Corporate Package",
    message: "Need corporate grooming services",
    appointment_count: 2,
    agent: "agent-1",
    assigned_agent_name: "Priya Sharma",
  },
  {
    id: 5,
    name: "Rohit Mehta",
    email: "rohit.mehta@example.com",
    phone: "+91 98765 43214",
    lead_metadata: "Event booking inquiry",
    source: "Phone",
    score: 75,
    created_at: "2025-01-11T11:30:00Z",
    status: "New",
    interest: "Event Services",
    message: "Need services for wedding event",
    appointment_count: 0,
  },
  {
    id: 6,
    name: "Ishita Kapoor",
    email: "ishita.kapoor@example.com",
    phone: "+91 98765 43215",
    company_name: "Wellness Bay",
    lead_metadata: "Interested in keratin partnership",
    source: "Website",
    score: 81,
    created_at: "2025-01-10T08:45:00Z",
    status: "Qualified",
    interest: "Keratin Program",
    appointment_count: 1,
    agent: "agent-3",
    assigned_agent_name: "Neha Gupta",
  },
  {
    id: 7,
    name: "Vivek Sethi",
    email: "vivek.sethi@example.com",
    phone: "+91 98765 43216",
    company_name: "Urban Groomers",
    lead_metadata: "Wants grooming masterclass",
    source: "Social Media",
    score: 90,
    created_at: "2025-01-09T12:30:00Z",
    status: "In Progress",
    interest: "Workshops",
    appointment_count: 2,
    agent: "agent-2",
    assigned_agent_name: "Amit Verma",
  },
  {
    id: 8,
    name: "Zoya Khan",
    email: "zoya.khan@example.com",
    phone: "+91 98765 43217",
    lead_metadata: "Bridal package inquiry",
    source: "Referral",
    score: 73,
    created_at: "2025-01-08T15:10:00Z",
    status: "Contacted",
    interest: "Bridal Services",
    message: "Looking for bridal + groom combo",
    appointment_count: 1,
  },
  {
    id: 9,
    name: "Nikhil Arora",
    email: "nikhil.arora@example.com",
    phone: "+91 98765 43218",
    lead_metadata: "Membership renewal",
    source: "Phone",
    score: 68,
    created_at: "2025-01-07T11:00:00Z",
    status: "New",
    interest: "Membership",
    appointment_count: 0,
  },
  {
    id: 10,
    name: "Lavanya Pillai",
    email: "lavanya.pillai@example.com",
    phone: "+91 98765 43219",
    company_name: "LP Studios",
    lead_metadata: "Bulk spa vouchers",
    source: "Email",
    score: 87,
    created_at: "2025-01-06T09:40:00Z",
    status: "Qualified",
    interest: "Corporate Wellness",
    appointment_count: 1,
    agent: "agent-1",
    assigned_agent_name: "Priya Sharma",
  },
];

export const sampleEmployees: Employee[] = [
  {
    id: "1",
    emp_id: "EMP001",
    full_name: "Priya Sharma",
    email: "priya.sharma@salon.com",
    phone: "+91 98765 11111",
    department: "Sales",
    created_at: "2024-01-15T10:00:00Z",
  },
  {
    id: "2",
    emp_id: "EMP002",
    full_name: "Amit Verma",
    email: "amit.verma@salon.com",
    phone: "+91 98765 22222",
    department: "Sales",
    created_at: "2024-01-16T10:00:00Z",
  },
  {
    id: "3",
    emp_id: "EMP003",
    full_name: "Neha Gupta",
    email: "neha.gupta@salon.com",
    phone: "+91 98765 33333",
    department: "Customer Service",
    created_at: "2024-01-17T10:00:00Z",
  },
  {
    id: "4",
    emp_id: "EMP004",
    full_name: "Divya Rao",
    email: "divya.rao@salon.com",
    phone: "+91 98765 44445",
    department: "Partnerships",
    created_at: "2024-02-01T10:00:00Z",
  },
  {
    id: "5",
    emp_id: "EMP005",
    full_name: "Karishma Gill",
    email: "karishma.gill@salon.com",
    phone: "+91 98765 55556",
    department: "Education",
    created_at: "2024-02-05T10:00:00Z",
  },
  {
    id: "6",
    emp_id: "EMP006",
    full_name: "Meera Vyas",
    email: "meera.vyas@salon.com",
    phone: "+91 98765 66667",
    department: "Customer Success",
    created_at: "2024-02-10T10:00:00Z",
  },
];

export const leadSources = ["Website", "Referral", "Social Media", "Email", "Phone", "Walk-in", "Partner"];
export const leadInterests = [
  "Premium Services",
  "Bulk Booking",
  "Regular Services",
  "Corporate Package",
  "Event Services",
  "Membership",
  "Bridal Services",
  "Workshops",
  "Keratin Program",
  "Corporate Wellness",
];
export const leadStatuses = ["New", "Contacted", "Qualified", "In Progress", "Converted", "Lost"];





