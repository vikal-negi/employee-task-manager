// Dummy data for Helpdesk module
// This file can be easily deleted when no longer needed

export interface Ticket {
  id: string;
  ticket_number: string;
  title: string;
  description: string;
  status: "Open" | "In Progress" | "Resolved" | "Closed";
  priority: "Low" | "Medium" | "High" | "Urgent";
  category: string;
  assigned_to?: string;
  created_by: string;
  created_at: string;
  updated_at: string;
  due_date?: string;
  tags?: string[];
}

export const sampleTickets: Ticket[] = [
  {
    id: "1",
    ticket_number: "HD-2025-001",
    title: "Hair Dryer Not Working",
    description: "The hair dryer in station 3 is not working properly. It makes strange noises and doesn't heat up.",
    status: "Open",
    priority: "High",
    category: "Equipment",
    assigned_to: "Maintenance Team",
    created_by: "Priya Sharma",
    created_at: "2025-01-15T10:30:00Z",
    updated_at: "2025-01-15T10:30:00Z",
    due_date: "2025-01-17",
    tags: ["equipment", "urgent"],
  },
  {
    id: "2",
    ticket_number: "HD-2025-002",
    title: "Customer Complaint - Service Quality",
    description: "Customer complained about the quality of hair coloring service. Color didn't match expectations.",
    status: "In Progress",
    priority: "Medium",
    category: "Customer Service",
    assigned_to: "Neha Gupta",
    created_by: "Manager",
    created_at: "2025-01-14T14:20:00Z",
    updated_at: "2025-01-15T09:00:00Z",
    due_date: "2025-01-16",
    tags: ["customer", "quality"],
  },
  {
    id: "3",
    ticket_number: "HD-2025-003",
    title: "Software Issue - Appointment System",
    description: "Appointment booking system is showing incorrect availability. Some slots appear available but are actually booked.",
    status: "Open",
    priority: "Urgent",
    category: "IT",
    assigned_to: "IT Support",
    created_by: "Admin",
    created_at: "2025-01-15T08:15:00Z",
    updated_at: "2025-01-15T08:15:00Z",
    due_date: "2025-01-15",
    tags: ["software", "critical"],
  },
  {
    id: "4",
    ticket_number: "HD-2025-004",
    title: "Supply Request - Hair Products",
    description: "Need to order more hair shampoo and conditioner. Running low on stock.",
    status: "Resolved",
    priority: "Low",
    category: "Procurement",
    assigned_to: "Procurement Team",
    created_by: "Amit Verma",
    created_at: "2025-01-12T11:30:00Z",
    updated_at: "2025-01-13T16:00:00Z",
    tags: ["supplies", "procurement"],
  },
  {
    id: "5",
    ticket_number: "HD-2025-005",
    title: "Employee Training Request",
    description: "Request for training session on new hair coloring techniques for the team.",
    status: "Open",
    priority: "Medium",
    category: "HR",
    assigned_to: "HR Department",
    created_by: "Rajesh Kumar",
    created_at: "2025-01-13T15:45:00Z",
    updated_at: "2025-01-13T15:45:00Z",
    due_date: "2025-01-20",
    tags: ["training", "hr"],
  },
  {
    id: "6",
    ticket_number: "HD-2025-006",
    title: "POS terminal freezing",
    description: "Front desk POS freezes during peak billing hours.",
    status: "In Progress",
    priority: "High",
    category: "IT",
    assigned_to: "IT Support",
    created_by: "Reception Team",
    created_at: "2025-01-14T10:10:00Z",
    updated_at: "2025-01-15T07:30:00Z",
    due_date: "2025-01-17",
    tags: ["billing", "software"],
  },
  {
    id: "7",
    ticket_number: "HD-2025-007",
    title: "Need more keratin kits",
    description: "Inventory down to 2 keratin kits. Need immediate restock before weekend rush.",
    status: "Open",
    priority: "Medium",
    category: "Procurement",
    assigned_to: "Procurement Team",
    created_by: "Neha Gupta",
    created_at: "2025-01-16T12:45:00Z",
    updated_at: "2025-01-16T12:45:00Z",
    due_date: "2025-01-18",
    tags: ["inventory", "keratin"],
  },
  {
    id: "8",
    ticket_number: "HD-2025-008",
    title: "Customer follow-up reminder",
    description: "Need scripted follow-up for premium members after spa session.",
    status: "Closed",
    priority: "Low",
    category: "Customer Service",
    assigned_to: "CX Team",
    created_by: "Manager",
    created_at: "2025-01-10T11:00:00Z",
    updated_at: "2025-01-12T09:30:00Z",
    tags: ["followup", "premium"],
  },
];

export const ticketCategories = ["Equipment", "Customer Service", "IT", "Procurement", "HR", "Other"];
export const ticketPriorities = ["Low", "Medium", "High", "Urgent"];
export const ticketStatuses = ["Open", "In Progress", "Resolved", "Closed"];

export const sampleEmployeeTickets = [
  {
    ticket_id: "EMP-001",
    name: "Priya Sharma",
    email: "priya.sharma@salon.com",
    phone: "+91 98765 11111",
    assign_to: "HR Support",
    issue_type: "Payroll",
    issue: "January salary credited without night shift allowance.",
    status: "In Progress",
    severity: "High",
    message: "Payroll team to verify attendance logs and reprocess.",
    device: "HR Portal",
    created_at: "2025-01-20T09:30:00Z",
  },
  {
    ticket_id: "EMP-002",
    name: "Amit Verma",
    email: "amit.verma@salon.com",
    phone: "+91 98765 22222",
    assign_to: "IT Service Desk",
    issue_type: "Equipment",
    issue: "POS terminal freezing during billing at Station 2.",
    status: "Open",
    severity: "High",
    message: "System hangs when adding keratin packages to cart.",
    device: "POS Terminal",
    created_at: "2025-01-19T15:10:00Z",
  },
  {
    ticket_id: "EMP-003",
    name: "Neha Gupta",
    email: "neha.gupta@salon.com",
    phone: "+91 98765 33333",
    assign_to: "Inventory Team",
    issue_type: "Supplies",
    issue: "Keratin kits down to 2 units in Store Room B.",
    status: "Waiting",
    severity: "Medium",
    message: "Need replenishment before upcoming weekend bookings.",
    device: "Inventory App",
    created_at: "2025-01-18T11:45:00Z",
  },
  {
    ticket_id: "EMP-004",
    name: "Rajesh Kumar",
    email: "rajesh.kumar@salon.com",
    phone: "+91 98765 44444",
    assign_to: "Facilities",
    issue_type: "Facilities",
    issue: "Steam room temperature sensor fluctuating.",
    status: "Resolved",
    severity: "Low",
    message: "Technician replaced faulty sensor on 20 Jan.",
    device: "Facilities App",
    created_at: "2025-01-17T08:20:00Z",
  },
  {
    ticket_id: "EMP-005",
    name: "Sneha Patel",
    email: "sneha.patel@salon.com",
    phone: "+91 98765 55555",
    assign_to: "Learning & Development",
    issue_type: "Training",
    issue: "Need refresher on AI consultation module.",
    status: "Completed",
    severity: "Low",
    message: "Session scheduled and completed on 19 Jan.",
    device: "Learning Portal",
    created_at: "2025-01-16T10:00:00Z",
  },
  {
    ticket_id: "EMP-006",
    name: "Divya Rao",
    email: "divya.rao@salon.com",
    phone: "+91 98765 66666",
    assign_to: "HR Support",
    issue_type: "Leave",
    issue: "Comp-off request pending approval for weekend event.",
    status: "Pending",
    severity: "Medium",
    message: "Worked on Sunday keratin workshop, needs comp-off.",
    device: "HR Portal",
    created_at: "2025-01-21T07:55:00Z",
  },
];





