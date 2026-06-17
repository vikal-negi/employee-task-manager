// Dummy data for Helpdesk Employee Ticket sub-module
// This file can be easily deleted when no longer needed

export interface EmployeeTicket {
  id: string;
  ticket_id: string;
  employee_id: string;
  employee_name: string;
  employee_email: string;
  employee_phone: string;
  department: string;
  title: string;
  issue_type: string;
  issue: string;
  status: "Open" | "In Progress" | "Waiting" | "Resolved" | "Closed" | "Pending";
  severity: "Low" | "Medium" | "High" | "Critical";
  assigned_to: string;
  assigned_team?: string;
  created_at: string;
  updated_at: string;
  resolved_at?: string;
  message?: string;
  device?: string;
  location?: string;
  attachments?: {
    id: string;
    name: string;
    url: string;
    type: string;
  }[];
  comments?: TicketComment[];
  resolution?: {
    solution: string;
    resolved_by: string;
    resolved_at: string;
  };
}

export interface TicketComment {
  id: string;
  author: string;
  author_type: "employee" | "agent" | "system";
  message: string;
  timestamp: string;
  attachments?: {
    id: string;
    name: string;
    url: string;
    type: string;
  }[];
  internal?: boolean;
}

export const sampleEmployeeTickets: EmployeeTicket[] = [
  {
    id: "emp-ticket-001",
    ticket_id: "EMP-2025-001",
    employee_id: "EMP001",
    employee_name: "Priya Sharma",
    employee_email: "priya.sharma@salon.com",
    employee_phone: "+91 98765 11111",
    department: "Styling",
    title: "Payroll Issue - Missing Night Shift Allowance",
    issue_type: "Payroll",
    issue: "My January salary was credited without the night shift allowance. I worked 8 night shifts in January but didn't receive the extra payment.",
    status: "Resolved",
    severity: "High",
    assigned_to: "HR Support",
    assigned_team: "HR Department",
    created_at: "2025-01-20T09:30:00Z",
    updated_at: "2025-01-20T15:00:00Z",
    resolved_at: "2025-01-20T15:00:00Z",
    message: "Payroll team to verify attendance logs and reprocess.",
    device: "HR Portal",
    location: "Main Branch",
    comments: [
      {
        id: "comment-emp-001",
        author: "Priya Sharma",
        author_type: "employee",
        message: "I've attached my attendance log for January showing the night shifts.",
        timestamp: "2025-01-20T09:35:00Z",
        attachments: [
          {
            id: "att-emp-001",
            name: "january-attendance-log.pdf",
            url: "/attachments/january-attendance-log.pdf",
            type: "application/pdf",
          },
        ],
      },
      {
        id: "comment-emp-002",
        author: "HR Support",
        author_type: "agent",
        message: "Thank you for reporting this. We're reviewing your attendance logs and will process the correction. You should see the payment in your next salary cycle.",
        timestamp: "2025-01-20T10:00:00Z",
      },
      {
        id: "comment-emp-003",
        author: "HR Support",
        author_type: "agent",
        message: "Update: We've verified your night shifts and processed the allowance. ₹4,000 has been credited to your account. You should receive it within 2-3 business days.",
        timestamp: "2025-01-20T15:00:00Z",
      },
      {
        id: "comment-emp-004",
        author: "Priya Sharma",
        author_type: "employee",
        message: "Thank you for the quick resolution!",
        timestamp: "2025-01-20T15:30:00Z",
      },
    ],
    resolution: {
      solution: "Night shift allowance verified and processed. ₹4,000 credited to employee account.",
      resolved_by: "HR Support",
      resolved_at: "2025-01-20T15:00:00Z",
    },
  },
  {
    id: "emp-ticket-002",
    ticket_id: "EMP-2025-002",
    employee_id: "EMP002",
    employee_name: "Amit Verma",
    employee_email: "amit.verma@salon.com",
    employee_phone: "+91 98765 22222",
    department: "Haircut",
    title: "POS Terminal Freezing Issue",
    issue_type: "Equipment",
    issue: "The POS terminal at Station 2 keeps freezing during billing, especially when adding keratin packages to the cart. This is causing delays and customer complaints.",
    status: "In Progress",
    severity: "High",
    assigned_to: "IT Service Desk",
    assigned_team: "IT Support",
    created_at: "2025-01-19T15:10:00Z",
    updated_at: "2025-01-20T11:00:00Z",
    message: "System hangs when adding keratin packages to cart.",
    device: "POS Terminal",
    location: "Station 2",
    comments: [
      {
        id: "comment-emp-005",
        author: "Amit Verma",
        author_type: "employee",
        message: "This happens consistently when I try to add the 'Premium Keratin Package' to the cart. The screen freezes and I have to restart the terminal.",
        timestamp: "2025-01-19T15:15:00Z",
      },
      {
        id: "comment-emp-006",
        author: "IT Service Desk",
        author_type: "agent",
        message: "Thanks for reporting this. We're investigating the issue. Can you tell us: 1) Does it happen with other packages too? 2) What's the terminal model number?",
        timestamp: "2025-01-19T16:00:00Z",
      },
      {
        id: "comment-emp-007",
        author: "Amit Verma",
        author_type: "employee",
        message: "It only happens with the Premium Keratin Package. Terminal model: POS-2023-045. I've tried restarting multiple times but the issue persists.",
        timestamp: "2025-01-19T17:00:00Z",
      },
      {
        id: "comment-emp-008",
        author: "IT Service Desk",
        author_type: "agent",
        message: "We've identified a bug in the pricing calculation for that specific package. A fix is being deployed. In the meantime, you can use the workaround: add items individually instead of using the package option.",
        timestamp: "2025-01-20T11:00:00Z",
      },
    ],
  },
  {
    id: "emp-ticket-003",
    ticket_id: "EMP-2025-003",
    employee_id: "EMP003",
    employee_name: "Neha Gupta",
    employee_email: "neha.gupta@salon.com",
    employee_phone: "+91 98765 33333",
    department: "Color Specialist",
    title: "Keratin Kit Stock Running Low",
    issue_type: "Supplies",
    issue: "We're down to only 2 keratin kits in Store Room B. With the weekend rush coming up, we'll run out if we don't get more stock soon.",
    status: "Resolved",
    severity: "Medium",
    assigned_to: "Inventory Team",
    assigned_team: "Procurement",
    created_at: "2025-01-18T11:45:00Z",
    updated_at: "2025-01-19T14:00:00Z",
    resolved_at: "2025-01-19T14:00:00Z",
    message: "Need replenishment before upcoming weekend bookings.",
    device: "Inventory App",
    location: "Store Room B",
    comments: [
      {
        id: "comment-emp-009",
        author: "Neha Gupta",
        author_type: "employee",
        message: "We have 3 keratin appointments scheduled for this weekend. Current stock won't be enough.",
        timestamp: "2025-01-18T11:50:00Z",
      },
      {
        id: "comment-emp-010",
        author: "Inventory Team",
        author_type: "agent",
        message: "Thanks for the alert! We've placed an urgent order. 10 kits will arrive tomorrow (Jan 20) by 10 AM.",
        timestamp: "2025-01-18T15:00:00Z",
      },
      {
        id: "comment-emp-011",
        author: "Inventory Team",
        author_type: "agent",
        message: "Update: Stock has been replenished. 10 new keratin kits are now available in Store Room B.",
        timestamp: "2025-01-19T14:00:00Z",
      },
    ],
    resolution: {
      solution: "Urgent order placed and delivered. Stock replenished with 10 new kits.",
      resolved_by: "Inventory Team",
      resolved_at: "2025-01-19T14:00:00Z",
    },
  },
  {
    id: "emp-ticket-004",
    ticket_id: "EMP-2025-004",
    employee_id: "EMP004",
    employee_name: "Rajesh Kumar",
    employee_email: "rajesh.kumar@salon.com",
    employee_phone: "+91 98765 44444",
    department: "Beard Specialist",
    title: "Steam Room Temperature Sensor Issue",
    issue_type: "Facilities",
    issue: "The temperature sensor in the steam room is fluctuating. It shows different readings every few minutes, making it hard to maintain the right temperature.",
    status: "Resolved",
    severity: "Low",
    assigned_to: "Facilities",
    assigned_team: "Facilities Management",
    created_at: "2025-01-17T08:20:00Z",
    updated_at: "2025-01-20T10:00:00Z",
    resolved_at: "2025-01-20T10:00:00Z",
    message: "Technician replaced faulty sensor on 20 Jan.",
    device: "Facilities App",
    location: "Steam Room",
    comments: [
      {
        id: "comment-emp-012",
        author: "Rajesh Kumar",
        author_type: "employee",
        message: "The sensor readings jump between 35°C and 42°C randomly. It's been like this for a few days.",
        timestamp: "2025-01-17T08:25:00Z",
      },
      {
        id: "comment-emp-013",
        author: "Facilities",
        author_type: "agent",
        message: "We've scheduled a technician to inspect and replace the sensor. They'll be there on Monday, January 20th.",
        timestamp: "2025-01-17T14:00:00Z",
      },
      {
        id: "comment-emp-014",
        author: "Facilities",
        author_type: "agent",
        message: "Update: Technician has replaced the faulty sensor. The steam room temperature is now stable and reading correctly.",
        timestamp: "2025-01-20T10:00:00Z",
      },
    ],
    resolution: {
      solution: "Faulty temperature sensor replaced. Steam room now functioning normally.",
      resolved_by: "Facilities Team",
      resolved_at: "2025-01-20T10:00:00Z",
    },
  },
  {
    id: "emp-ticket-005",
    ticket_id: "EMP-2025-005",
    employee_id: "EMP005",
    employee_name: "Sneha Patel",
    employee_email: "sneha.patel@salon.com",
    employee_phone: "+91 98765 55555",
    department: "Spa",
    title: "Training Request - AI Consultation Module",
    issue_type: "Training",
    issue: "I need a refresher training session on the new AI consultation module. I'm not confident using it with customers yet.",
    status: "Resolved",
    severity: "Low",
    assigned_to: "Learning & Development",
    assigned_team: "HR Department",
    created_at: "2025-01-16T10:00:00Z",
    updated_at: "2025-01-19T16:00:00Z",
    resolved_at: "2025-01-19T16:00:00Z",
    message: "Session scheduled and completed on 19 Jan.",
    device: "Learning Portal",
    location: "Training Room",
    comments: [
      {
        id: "comment-emp-015",
        author: "Sneha Patel",
        author_type: "employee",
        message: "I'd prefer a one-on-one session if possible, or a small group session.",
        timestamp: "2025-01-16T10:15:00Z",
      },
      {
        id: "comment-emp-016",
        author: "Learning & Development",
        author_type: "agent",
        message: "We've scheduled a training session for you on Friday, January 19th at 2 PM. It will be a small group session (3-4 people).",
        timestamp: "2025-01-17T09:00:00Z",
      },
      {
        id: "comment-emp-017",
        author: "Learning & Development",
        author_type: "agent",
        message: "Training session completed successfully. Feedback forms have been sent to all participants.",
        timestamp: "2025-01-19T16:00:00Z",
      },
    ],
    resolution: {
      solution: "Training session completed on January 19th. Employee is now confident using the AI consultation module.",
      resolved_by: "Learning & Development",
      resolved_at: "2025-01-19T16:00:00Z",
    },
  },
  {
    id: "emp-ticket-006",
    ticket_id: "EMP-2025-006",
    employee_id: "EMP006",
    employee_name: "Divya Rao",
    employee_email: "divya.rao@salon.com",
    employee_phone: "+91 98765 66666",
    department: "Spa",
    title: "Comp-off Request Pending Approval",
    issue_type: "Leave",
    issue: "I worked on Sunday for the keratin workshop event and need a comp-off. My request has been pending for 3 days now.",
    status: "Pending",
    severity: "Medium",
    assigned_to: "HR Support",
    assigned_team: "HR Department",
    created_at: "2025-01-21T07:55:00Z",
    updated_at: "2025-01-21T07:55:00Z",
    message: "Worked on Sunday keratin workshop, needs comp-off.",
    device: "HR Portal",
    location: "Main Branch",
    comments: [
      {
        id: "comment-emp-018",
        author: "Divya Rao",
        author_type: "employee",
        message: "I worked 8 hours on Sunday, January 19th for the keratin workshop. I submitted the comp-off request on Monday but it's still pending.",
        timestamp: "2025-01-21T08:00:00Z",
      },
    ],
  },
  {
    id: "emp-ticket-007",
    ticket_id: "EMP-2025-007",
    employee_id: "EMP007",
    employee_name: "Karishma Gill",
    employee_email: "karishma.gill@salon.com",
    employee_phone: "+91 98765 77777",
    department: "Makeup",
    title: "Makeup Kit Supplies Needed",
    issue_type: "Supplies",
    issue: "I'm running low on foundation shades (especially medium and dark tones) and need to restock before the upcoming bridal season.",
    status: "In Progress",
    severity: "Medium",
    assigned_to: "Inventory Team",
    assigned_team: "Procurement",
    created_at: "2025-01-20T13:00:00Z",
    updated_at: "2025-01-20T15:00:00Z",
    message: "Need foundation shades: Medium Beige, Warm Tan, Deep Caramel, Rich Mocha",
    device: "Inventory App",
    location: "Makeup Station",
    comments: [
      {
        id: "comment-emp-019",
        author: "Karishma Gill",
        author_type: "employee",
        message: "I have 3 bridal appointments next week and need these shades urgently.",
        timestamp: "2025-01-20T13:10:00Z",
      },
      {
        id: "comment-emp-020",
        author: "Inventory Team",
        author_type: "agent",
        message: "We've placed an order for the requested foundation shades. They should arrive by Thursday, January 23rd.",
        timestamp: "2025-01-20T15:00:00Z",
      },
    ],
  },
  {
    id: "emp-ticket-008",
    ticket_id: "EMP-2025-008",
    employee_id: "EMP008",
    employee_name: "Meera Vyas",
    employee_email: "meera.vyas@salon.com",
    employee_phone: "+91 98765 88888",
    department: "Customer Success",
    title: "Email System Not Syncing",
    issue_type: "IT",
    issue: "My work email is not syncing properly on my phone. I'm missing important customer emails and notifications.",
    status: "Open",
    severity: "High",
    assigned_to: "IT Service Desk",
    assigned_team: "IT Support",
    created_at: "2025-01-21T09:00:00Z",
    updated_at: "2025-01-21T09:00:00Z",
    message: "Email sync issue on mobile device",
    device: "Mobile Email App",
    location: "Remote",
    comments: [
      {
        id: "comment-emp-021",
        author: "Meera Vyas",
        author_type: "employee",
        message: "I'm using the Outlook app on my iPhone. Last sync was 2 days ago.",
        timestamp: "2025-01-21T09:05:00Z",
      },
    ],
  },
];

export const sampleEmployeeTicketStatuses = ["Open", "In Progress", "Waiting", "Resolved", "Closed", "Pending"];
export const sampleEmployeeTicketSeverities = ["Low", "Medium", "High", "Critical"];
export const sampleEmployeeIssueTypes = [
  "Payroll",
  "Equipment",
  "Supplies",
  "Facilities",
  "Training",
  "Leave",
  "IT",
  "HR",
  "Other",
];

export const sampleAssignedTeams = [
  "HR Department",
  "IT Support",
  "Procurement",
  "Facilities Management",
  "Learning & Development",
  "Customer Service",
];

