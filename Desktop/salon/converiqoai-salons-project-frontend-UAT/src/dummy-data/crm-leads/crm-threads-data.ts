// Dummy data for CRM Leads Threads sub-module
// This file can be easily deleted when no longer needed

export interface ThreadMessage {
  id: string;
  sender_id: string;
  sender_name: string;
  sender_type: "agent" | "lead" | "system";
  message: string;
  timestamp: string;
  attachments?: {
    type: "image" | "file" | "document";
    url: string;
    name: string;
  }[];
  metadata?: {
    lead_status?: string;
    appointment_scheduled?: boolean;
    follow_up_required?: boolean;
  };
}

export interface CRMThread {
  id: string;
  lead_id: string;
  lead_name: string;
  lead_email: string;
  lead_phone: string;
  assigned_agent_id?: string;
  assigned_agent_name?: string;
  status: "active" | "closed" | "archived";
  priority: "low" | "medium" | "high" | "urgent";
  created_at: string;
  updated_at: string;
  last_message_at: string;
  messages: ThreadMessage[];
  tags?: string[];
  lead_score?: number;
  next_follow_up?: string;
}

export const sampleCRMThreads: CRMThread[] = [
  {
    id: "thread-001",
    lead_id: "lead-001",
    lead_name: "Rajesh Kumar",
    lead_email: "rajesh.kumar@example.com",
    lead_phone: "+91 98765 43210",
    assigned_agent_id: "agent-001",
    assigned_agent_name: "Priya Sharma",
    status: "active",
    priority: "high",
    created_at: "2025-01-15T10:30:00Z",
    updated_at: "2025-01-20T14:25:00Z",
    last_message_at: "2025-01-20T14:25:00Z",
    lead_score: 85,
    next_follow_up: "2025-01-22T10:00:00Z",
    tags: ["premium", "corporate", "hot-lead"],
    messages: [
      {
        id: "msg-thread-001-001",
        sender_id: "lead-001",
        sender_name: "Rajesh Kumar",
        sender_type: "lead",
        message: "Hi, I'm interested in your premium salon services for our corporate team. We have about 50 employees who need regular grooming services.",
        timestamp: "2025-01-15T10:30:00Z",
        metadata: {
          lead_status: "New",
        },
      },
      {
        id: "msg-thread-001-002",
        sender_id: "agent-001",
        sender_name: "Priya Sharma",
        sender_type: "agent",
        message: "Hello Rajesh! Thank you for your interest. We have excellent corporate packages. I'd love to discuss your requirements in detail. When would be a good time for a call?",
        timestamp: "2025-01-15T11:00:00Z",
        metadata: {
          follow_up_required: true,
        },
      },
      {
        id: "msg-thread-001-003",
        sender_id: "lead-001",
        sender_name: "Rajesh Kumar",
        sender_type: "lead",
        message: "Tomorrow afternoon works for me. Around 2 PM?",
        timestamp: "2025-01-15T11:15:00Z",
      },
      {
        id: "msg-thread-001-004",
        sender_id: "agent-001",
        sender_name: "Priya Sharma",
        sender_type: "agent",
        message: "Perfect! I've scheduled a call for tomorrow at 2 PM. I'll send you a calendar invite. In the meantime, I'm sending you our corporate package brochure.",
        timestamp: "2025-01-15T11:20:00Z",
        attachments: [
          {
            type: "document",
            url: "/documents/corporate-package-brochure.pdf",
            name: "Corporate Package Brochure.pdf",
          },
        ],
      },
      {
        id: "msg-thread-001-005",
        sender_id: "lead-001",
        sender_name: "Rajesh Kumar",
        sender_type: "lead",
        message: "Thanks! I'll review it before our call.",
        timestamp: "2025-01-15T11:25:00Z",
      },
      {
        id: "msg-thread-001-006",
        sender_id: "agent-001",
        sender_name: "Priya Sharma",
        sender_type: "agent",
        message: "Great! Looking forward to our conversation. If you have any questions before then, feel free to reach out.",
        timestamp: "2025-01-15T11:30:00Z",
      },
      {
        id: "msg-thread-001-007",
        sender_id: "system",
        sender_name: "System",
        sender_type: "system",
        message: "Call completed on 2025-01-16 at 14:05. Duration: 32 minutes. Notes: Discussed corporate package, pricing, and scheduling. Lead is very interested. Follow-up scheduled for proposal review.",
        timestamp: "2025-01-16T14:37:00Z",
        metadata: {
          lead_status: "Qualified",
        },
      },
      {
        id: "msg-thread-001-008",
        sender_id: "agent-001",
        sender_name: "Priya Sharma",
        sender_type: "agent",
        message: "Hi Rajesh, as discussed, I've prepared a customized proposal for your team. Please find it attached. Let me know if you'd like to discuss any details.",
        timestamp: "2025-01-17T09:00:00Z",
        attachments: [
          {
            type: "document",
            url: "/documents/proposal-rajesh-kumar.pdf",
            name: "Corporate Proposal - Kumar Enterprises.pdf",
          },
        ],
        metadata: {
          follow_up_required: true,
        },
      },
      {
        id: "msg-thread-001-009",
        sender_id: "lead-001",
        sender_name: "Rajesh Kumar",
        sender_type: "lead",
        message: "Thanks Priya! I've shared it with my team. We'll review and get back to you by end of week.",
        timestamp: "2025-01-17T10:30:00Z",
      },
      {
        id: "msg-thread-001-010",
        sender_id: "agent-001",
        sender_name: "Priya Sharma",
        sender_type: "agent",
        message: "Perfect! I'll follow up on Friday. In the meantime, if you have any questions, I'm here to help.",
        timestamp: "2025-01-17T10:35:00Z",
      },
    ],
  },
  {
    id: "thread-002",
    lead_id: "lead-002",
    lead_name: "Sneha Patel",
    lead_email: "sneha.patel@example.com",
    lead_phone: "+91 98765 43211",
    assigned_agent_id: "agent-002",
    assigned_agent_name: "Amit Verma",
    status: "active",
    priority: "medium",
    created_at: "2025-01-14T14:20:00Z",
    updated_at: "2025-01-20T12:00:00Z",
    last_message_at: "2025-01-20T12:00:00Z",
    lead_score: 92,
    next_follow_up: "2025-01-21T15:00:00Z",
    tags: ["bulk-booking", "referral", "qualified"],
    messages: [
      {
        id: "msg-thread-002-001",
        sender_id: "lead-002",
        sender_name: "Sneha Patel",
        sender_type: "lead",
        message: "Hello! I was referred by my friend who uses your services. I need to book services for 10 employees for an upcoming event.",
        timestamp: "2025-01-14T14:20:00Z",
        metadata: {
          lead_status: "New",
        },
      },
      {
        id: "msg-thread-002-002",
        sender_id: "agent-002",
        sender_name: "Amit Verma",
        sender_type: "agent",
        message: "Hi Sneha! Thank you for reaching out. We'd be happy to help with your event. When is the event date, and what services are you looking for?",
        timestamp: "2025-01-14T14:45:00Z",
      },
      {
        id: "msg-thread-002-003",
        sender_id: "lead-002",
        sender_name: "Sneha Patel",
        sender_type: "lead",
        message: "The event is on January 25th. We need haircuts, styling, and basic grooming for 10 people. Can you accommodate that?",
        timestamp: "2025-01-14T15:00:00Z",
      },
      {
        id: "msg-thread-002-004",
        sender_id: "agent-002",
        sender_name: "Amit Verma",
        sender_type: "agent",
        message: "Absolutely! January 25th works. For 10 people, I'd recommend booking a block of time. We can do 9 AM to 1 PM or 2 PM to 6 PM. Which time slot works better?",
        timestamp: "2025-01-14T15:15:00Z",
      },
      {
        id: "msg-thread-002-005",
        sender_id: "lead-002",
        sender_name: "Sneha Patel",
        sender_type: "lead",
        message: "Morning slot (9 AM to 1 PM) would be perfect. What's the pricing?",
        timestamp: "2025-01-14T15:30:00Z",
      },
      {
        id: "msg-thread-002-006",
        sender_id: "agent-002",
        sender_name: "Amit Verma",
        sender_type: "agent",
        message: "For bulk bookings of 10 people, we offer a 15% discount. The total would be ₹22,500 (regular price ₹26,500). This includes haircut, styling, and basic grooming for all 10. Does this work?",
        timestamp: "2025-01-14T15:45:00Z",
      },
      {
        id: "msg-thread-002-007",
        sender_id: "lead-002",
        sender_name: "Sneha Patel",
        sender_type: "lead",
        message: "That sounds good! How do I confirm the booking?",
        timestamp: "2025-01-14T16:00:00Z",
      },
      {
        id: "msg-thread-002-008",
        sender_id: "agent-002",
        sender_name: "Amit Verma",
        sender_type: "agent",
        message: "Great! I'll send you a booking link. You can pay a 50% deposit to secure the slot, and the remaining amount can be paid on the day of the event. Does that work?",
        timestamp: "2025-01-14T16:15:00Z",
      },
      {
        id: "msg-thread-002-009",
        sender_id: "lead-002",
        sender_name: "Sneha Patel",
        sender_type: "lead",
        message: "Perfect! Send me the link please.",
        timestamp: "2025-01-14T16:20:00Z",
      },
      {
        id: "msg-thread-002-010",
        sender_id: "agent-002",
        sender_name: "Amit Verma",
        sender_type: "agent",
        message: "Booking link sent! Once you complete the payment, you'll receive a confirmation with all the details. Looking forward to serving your team!",
        timestamp: "2025-01-14T16:25:00Z",
        metadata: {
          appointment_scheduled: true,
        },
      },
      {
        id: "msg-thread-002-011",
        sender_id: "system",
        sender_name: "System",
        sender_type: "system",
        message: "Payment received: ₹11,250 (50% deposit). Booking confirmed for January 25th, 9 AM - 1 PM.",
        timestamp: "2025-01-14T17:00:00Z",
        metadata: {
          lead_status: "Converted",
        },
      },
    ],
  },
  {
    id: "thread-003",
    lead_id: "lead-003",
    lead_name: "Vikram Singh",
    lead_email: "vikram.singh@example.com",
    lead_phone: "+91 98765 43212",
    status: "active",
    priority: "low",
    created_at: "2025-01-13T09:15:00Z",
    updated_at: "2025-01-19T11:00:00Z",
    last_message_at: "2025-01-19T11:00:00Z",
    lead_score: 78,
    tags: ["membership", "regular-services"],
    messages: [
      {
        id: "msg-thread-003-001",
        sender_id: "lead-003",
        sender_name: "Vikram Singh",
        sender_type: "lead",
        message: "I'm interested in your monthly membership program. Can you tell me more?",
        timestamp: "2025-01-13T09:15:00Z",
        metadata: {
          lead_status: "New",
        },
      },
      {
        id: "msg-thread-003-002",
        sender_id: "agent-001",
        sender_name: "Priya Sharma",
        sender_type: "agent",
        message: "Hi Vikram! Our monthly membership offers great value. For ₹2,500/month, you get 2 haircuts, 1 styling session, and 10% off on all other services. Would you like to know more details?",
        timestamp: "2025-01-13T10:00:00Z",
      },
      {
        id: "msg-thread-003-003",
        sender_id: "lead-003",
        sender_name: "Vikram Singh",
        sender_type: "lead",
        message: "That sounds interesting. Is there a contract period?",
        timestamp: "2025-01-13T10:30:00Z",
      },
      {
        id: "msg-thread-003-004",
        sender_id: "agent-001",
        sender_name: "Priya Sharma",
        sender_type: "agent",
        message: "No long-term contract! It's month-to-month, so you can cancel anytime. The membership is valid for 30 days from the date of purchase. Would you like to schedule a visit to see our facilities?",
        timestamp: "2025-01-13T11:00:00Z",
      },
      {
        id: "msg-thread-003-005",
        sender_id: "lead-003",
        sender_name: "Vikram Singh",
        sender_type: "lead",
        message: "Maybe next week. Let me think about it.",
        timestamp: "2025-01-13T11:30:00Z",
      },
      {
        id: "msg-thread-003-006",
        sender_id: "agent-001",
        sender_name: "Priya Sharma",
        sender_type: "agent",
        message: "No problem! Take your time. I'll send you a membership brochure via email. Feel free to reach out if you have any questions.",
        timestamp: "2025-01-13T12:00:00Z",
        attachments: [
          {
            type: "document",
            url: "/documents/membership-brochure.pdf",
            name: "Membership Program Brochure.pdf",
          },
        ],
        metadata: {
          follow_up_required: true,
        },
      },
    ],
  },
  {
    id: "thread-004",
    lead_id: "lead-004",
    lead_name: "Anjali Desai",
    lead_email: "anjali.desai@example.com",
    lead_phone: "+91 98765 43213",
    assigned_agent_id: "agent-001",
    assigned_agent_name: "Priya Sharma",
    status: "active",
    priority: "high",
    created_at: "2025-01-12T16:45:00Z",
    updated_at: "2025-01-20T10:00:00Z",
    last_message_at: "2025-01-20T10:00:00Z",
    lead_score: 88,
    next_follow_up: "2025-01-22T14:00:00Z",
    tags: ["corporate", "high-value", "in-progress"],
    messages: [
      {
        id: "msg-thread-004-001",
        sender_id: "lead-004",
        sender_name: "Anjali Desai",
        sender_type: "lead",
        message: "We're looking for corporate grooming services for our executive team. We have about 20 executives who need regular services.",
        timestamp: "2025-01-12T16:45:00Z",
        metadata: {
          lead_status: "New",
        },
      },
      {
        id: "msg-thread-004-002",
        sender_id: "agent-001",
        sender_name: "Priya Sharma",
        sender_type: "agent",
        message: "Hello Anjali! We have excellent corporate packages for executive teams. I'd love to schedule a call to discuss your specific needs. When would be convenient?",
        timestamp: "2025-01-13T09:00:00Z",
      },
      {
        id: "msg-thread-004-003",
        sender_id: "lead-004",
        sender_name: "Anjali Desai",
        sender_type: "lead",
        message: "How about this Friday at 3 PM?",
        timestamp: "2025-01-13T10:00:00Z",
      },
      {
        id: "msg-thread-004-004",
        sender_id: "agent-001",
        sender_name: "Priya Sharma",
        sender_type: "agent",
        message: "Perfect! I've scheduled a call for Friday, January 17th at 3 PM. I'll send you a calendar invite. Looking forward to our conversation!",
        timestamp: "2025-01-13T10:15:00Z",
      },
      {
        id: "msg-thread-004-005",
        sender_id: "system",
        sender_name: "System",
        sender_type: "system",
        message: "Call completed on 2025-01-17 at 15:10. Duration: 45 minutes. Notes: Discussed executive grooming package, VIP services, and scheduling flexibility. Lead is very interested. Proposal to be sent.",
        timestamp: "2025-01-17T15:55:00Z",
        metadata: {
          lead_status: "Qualified",
        },
      },
      {
        id: "msg-thread-004-006",
        sender_id: "agent-001",
        sender_name: "Priya Sharma",
        sender_type: "agent",
        message: "Hi Anjali, as discussed, I've prepared a customized executive package proposal. It includes dedicated stylists, flexible scheduling, and premium services. Please review and let me know your thoughts.",
        timestamp: "2025-01-18T09:00:00Z",
        attachments: [
          {
            type: "document",
            url: "/documents/executive-package-proposal.pdf",
            name: "Executive Package Proposal - Desai Group.pdf",
          },
        ],
        metadata: {
          follow_up_required: true,
        },
      },
      {
        id: "msg-thread-004-007",
        sender_id: "lead-004",
        sender_name: "Anjali Desai",
        sender_type: "lead",
        message: "Thanks Priya! I've shared it with our leadership team. We should have feedback by end of next week.",
        timestamp: "2025-01-18T11:00:00Z",
      },
      {
        id: "msg-thread-004-008",
        sender_id: "agent-001",
        sender_name: "Priya Sharma",
        sender_type: "agent",
        message: "Excellent! I'll follow up next Friday. In the meantime, if you or your team have any questions, I'm here to help.",
        timestamp: "2025-01-18T11:15:00Z",
      },
    ],
  },
];

export const sampleAgents = [
  { id: "agent-001", name: "Priya Sharma", email: "priya.sharma@salon.com", department: "Sales" },
  { id: "agent-002", name: "Amit Verma", email: "amit.verma@salon.com", department: "Sales" },
  { id: "agent-003", name: "Neha Gupta", email: "neha.gupta@salon.com", department: "Customer Service" },
  { id: "agent-004", name: "Divya Rao", email: "divya.rao@salon.com", department: "Partnerships" },
];

