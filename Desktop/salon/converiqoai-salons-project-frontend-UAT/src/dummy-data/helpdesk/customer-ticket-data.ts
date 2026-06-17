// Dummy data for Helpdesk Customer Ticket sub-module
// This file can be easily deleted when no longer needed

export interface CustomerTicket {
  id: string;
  ticket_number: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  title: string;
  description: string;
  status: "Open" | "In Progress" | "Resolved" | "Closed";
  priority: "Low" | "Medium" | "High" | "Urgent";
  category: string;
  subcategory?: string;
  assigned_to?: string;
  assigned_team?: string;
  created_at: string;
  updated_at: string;
  resolved_at?: string;
  due_date?: string;
  tags?: string[];
  attachments?: {
    id: string;
    name: string;
    url: string;
    type: string;
    size: number;
  }[];
  comments?: TicketComment[];
  customer_satisfaction?: {
    rating: number;
    feedback?: string;
    submitted_at?: string;
  };
}

export interface TicketComment {
  id: string;
  author: string;
  author_type: "customer" | "agent" | "system";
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

export const sampleCustomerTickets: CustomerTicket[] = [
  {
    id: "cust-ticket-001",
    ticket_number: "CUST-2025-001",
    customer_name: "Rajesh Kumar",
    customer_email: "rajesh.kumar@example.com",
    customer_phone: "+91 98765 43210",
    title: "Hair Color Didn't Match Expectations",
    description: "I got my hair colored yesterday and the color doesn't match what I requested. I asked for a dark brown but it came out much lighter. I'm not happy with the result and would like a redo or refund.",
    status: "In Progress",
    priority: "High",
    category: "Customer Service",
    subcategory: "Service Quality",
    assigned_to: "Neha Gupta",
    assigned_team: "Customer Service",
    created_at: "2025-01-19T14:30:00Z",
    updated_at: "2025-01-20T10:15:00Z",
    due_date: "2025-01-21",
    tags: ["customer", "quality", "refund-request"],
    attachments: [
      {
        id: "att-001",
        name: "hair-color-result.jpg",
        url: "/attachments/hair-color-result.jpg",
        type: "image/jpeg",
        size: 2456789,
      },
    ],
    comments: [
      {
        id: "comment-001",
        author: "Rajesh Kumar",
        author_type: "customer",
        message: "I've attached a photo of the result. As you can see, it's much lighter than what I asked for.",
        timestamp: "2025-01-19T14:35:00Z",
      },
      {
        id: "comment-002",
        author: "Neha Gupta",
        author_type: "agent",
        message: "Hi Rajesh, I'm sorry to hear about your experience. I've reviewed your case and we'd be happy to redo the color treatment at no additional cost. Would you like to schedule a time this week?",
        timestamp: "2025-01-19T16:00:00Z",
      },
      {
        id: "comment-003",
        author: "Rajesh Kumar",
        author_type: "customer",
        message: "Yes, that would be great. Can we do it on Thursday afternoon?",
        timestamp: "2025-01-19T17:30:00Z",
      },
      {
        id: "comment-004",
        author: "Neha Gupta",
        author_type: "agent",
        message: "Perfect! I've scheduled you for Thursday, January 23rd at 2:00 PM with our senior color specialist. You'll receive a confirmation shortly.",
        timestamp: "2025-01-19T18:00:00Z",
      },
    ],
  },
  {
    id: "cust-ticket-002",
    ticket_number: "CUST-2025-002",
    customer_name: "Sneha Patel",
    customer_email: "sneha.patel@example.com",
    customer_phone: "+91 98765 43211",
    title: "Appointment Cancellation Request",
    description: "I need to cancel my appointment scheduled for tomorrow (January 21st) at 3 PM. Unfortunately, I have a family emergency and won't be able to make it. I'd like to reschedule for next week if possible.",
    status: "Resolved",
    priority: "Medium",
    category: "Customer Service",
    subcategory: "Appointment Issues",
    assigned_to: "Priya Sharma",
    assigned_team: "Customer Service",
    created_at: "2025-01-20T09:00:00Z",
    updated_at: "2025-01-20T09:30:00Z",
    resolved_at: "2025-01-20T09:30:00Z",
    tags: ["appointment", "cancellation"],
    comments: [
      {
        id: "comment-005",
        author: "Sneha Patel",
        author_type: "customer",
        message: "I hope this isn't too last minute. I really need to cancel.",
        timestamp: "2025-01-20T09:00:00Z",
      },
      {
        id: "comment-006",
        author: "Priya Sharma",
        author_type: "agent",
        message: "Hi Sneha, no problem at all! I've cancelled your appointment for tomorrow. I can see you have availability next week - would Tuesday, January 28th at 3 PM work for you?",
        timestamp: "2025-01-20T09:15:00Z",
      },
      {
        id: "comment-007",
        author: "Sneha Patel",
        author_type: "customer",
        message: "Yes, that works perfectly. Thank you so much for understanding!",
        timestamp: "2025-01-20T09:20:00Z",
      },
      {
        id: "comment-008",
        author: "Priya Sharma",
        author_type: "agent",
        message: "You're welcome! I've rescheduled your appointment for Tuesday, January 28th at 3 PM. You'll receive a confirmation message. Take care!",
        timestamp: "2025-01-20T09:30:00Z",
      },
    ],
    customer_satisfaction: {
      rating: 5,
      feedback: "Very helpful and understanding staff!",
      submitted_at: "2025-01-20T09:35:00Z",
    },
  },
  {
    id: "cust-ticket-003",
    ticket_number: "CUST-2025-003",
    customer_name: "Vikram Singh",
    customer_email: "vikram.singh@example.com",
    customer_phone: "+91 98765 43212",
    title: "Refund Request - Service Not Received",
    description: "I paid for a spa package last week but couldn't use it due to an emergency. I'd like to request a refund or at least a credit for future use.",
    status: "Open",
    priority: "Medium",
    category: "Customer Service",
    subcategory: "Refund Request",
    assigned_to: "Amit Verma",
    assigned_team: "Customer Service",
    created_at: "2025-01-20T11:00:00Z",
    updated_at: "2025-01-20T11:00:00Z",
    due_date: "2025-01-22",
    tags: ["refund", "spa", "payment"],
    comments: [
      {
        id: "comment-009",
        author: "Vikram Singh",
        author_type: "customer",
        message: "I have the receipt and payment confirmation if needed.",
        timestamp: "2025-01-20T11:05:00Z",
      },
    ],
  },
  {
    id: "cust-ticket-004",
    ticket_number: "CUST-2025-004",
    customer_name: "Anjali Desai",
    customer_email: "anjali.desai@example.com",
    customer_phone: "+91 98765 43213",
    title: "Complaint About Staff Behavior",
    description: "I had a very unpleasant experience during my last visit. One of the staff members was rude and unprofessional. I was very disappointed with the service.",
    status: "In Progress",
    priority: "High",
    category: "Customer Service",
    subcategory: "Customer Complaint",
    assigned_to: "Manager",
    assigned_team: "Customer Service",
    created_at: "2025-01-19T16:00:00Z",
    updated_at: "2025-01-20T08:00:00Z",
    due_date: "2025-01-21",
    tags: ["complaint", "staff", "quality"],
    comments: [
      {
        id: "comment-010",
        author: "Anjali Desai",
        author_type: "customer",
        message: "This happened on January 18th around 4 PM. I was getting a haircut.",
        timestamp: "2025-01-19T16:05:00Z",
      },
      {
        id: "comment-011",
        author: "Manager",
        author_type: "agent",
        message: "Hi Anjali, I'm very sorry to hear about your experience. This is not the standard of service we aim to provide. I'm looking into this matter and will get back to you within 24 hours with a resolution.",
        timestamp: "2025-01-19T17:00:00Z",
        internal: false,
      },
      {
        id: "comment-012",
        author: "Manager",
        author_type: "agent",
        message: "Internal note: Investigating incident with staff member. Reviewing CCTV and speaking with team.",
        timestamp: "2025-01-19T17:05:00Z",
        internal: true,
      },
    ],
  },
  {
    id: "cust-ticket-005",
    ticket_number: "CUST-2025-005",
    customer_name: "Rohit Mehta",
    customer_email: "rohit.mehta@example.com",
    customer_phone: "+91 98765 43214",
    title: "Membership Billing Issue",
    description: "I was charged twice for my monthly membership this month. I see two charges of ₹2,500 on my credit card statement. Can you please look into this and refund the duplicate charge?",
    status: "Resolved",
    priority: "High",
    category: "Customer Service",
    subcategory: "Billing",
    assigned_to: "Divya Rao",
    assigned_team: "Customer Service",
    created_at: "2025-01-18T10:00:00Z",
    updated_at: "2025-01-18T14:00:00Z",
    resolved_at: "2025-01-18T14:00:00Z",
    tags: ["billing", "payment", "membership"],
    comments: [
      {
        id: "comment-013",
        author: "Rohit Mehta",
        author_type: "customer",
        message: "Transaction IDs: TXN-123456 and TXN-123457, both dated January 15th.",
        timestamp: "2025-01-18T10:05:00Z",
      },
      {
        id: "comment-014",
        author: "Divya Rao",
        author_type: "agent",
        message: "Hi Rohit, I've checked your account and confirmed the duplicate charge. I've processed a refund of ₹2,500 which should reflect in your account within 3-5 business days. I apologize for the inconvenience!",
        timestamp: "2025-01-18T11:00:00Z",
      },
      {
        id: "comment-015",
        author: "Rohit Mehta",
        author_type: "customer",
        message: "Thank you for the quick resolution!",
        timestamp: "2025-01-18T11:30:00Z",
      },
    ],
    customer_satisfaction: {
      rating: 5,
      feedback: "Quick and efficient resolution!",
      submitted_at: "2025-01-18T12:00:00Z",
    },
  },
  {
    id: "cust-ticket-006",
    ticket_number: "CUST-2025-006",
    customer_name: "Ishita Kapoor",
    customer_email: "ishita.kapoor@example.com",
    customer_phone: "+91 98765 43215",
    title: "Product Quality Concern",
    description: "I purchased a keratin treatment kit from your salon last month, but the product seems to have expired or is defective. The consistency is off and it didn't work as expected.",
    status: "Open",
    priority: "Medium",
    category: "Customer Service",
    subcategory: "Product Quality",
    assigned_to: "Neha Gupta",
    assigned_team: "Customer Service",
    created_at: "2025-01-20T13:00:00Z",
    updated_at: "2025-01-20T13:00:00Z",
    due_date: "2025-01-22",
    tags: ["product", "quality", "keratin"],
    comments: [
      {
        id: "comment-016",
        author: "Ishita Kapoor",
        author_type: "customer",
        message: "I still have the product and receipt. Batch number: KT-2024-089.",
        timestamp: "2025-01-20T13:05:00Z",
      },
    ],
  },
];

export const sampleTicketStatuses = ["Open", "In Progress", "Resolved", "Closed"];
export const sampleTicketPriorities = ["Low", "Medium", "High", "Urgent"];
export const sampleCustomerTicketCategories = [
  "Service Quality",
  "Appointment Issues",
  "Refund Request",
  "Customer Complaint",
  "Billing",
  "Product Quality",
  "Other",
];

