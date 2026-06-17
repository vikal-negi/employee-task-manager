// Dummy data for Inbox module
// This file can be easily deleted when no longer needed

export interface Session {
  title: string;
  domain: string;
  created_at?: string;
  created_on?: string;
  session_id?: string;
  message_count?: number;
  updated_at?: number;
  status?: 'active' | 'resolved' | 'pending';
  user_identifier?: string;
  first_message?: string;
  last_message_time?: number;
}

export interface WhatsAppSession {
  session_id: string;
  created_at: number;
  message_count: number;
  title: string;
  updated_at: number;
  user_type?: string;
  status?: 'active' | 'resolved' | 'pending';
  user_identifier?: string;
  first_message?: string;
  last_message_time?: number;
}

export interface TelegramSession {
  session_id: string;
  created_at: number;
  message_count: number;
  title: string;
  updated_at: number;
  status?: 'active' | 'resolved' | 'pending';
  user_identifier?: string;
  first_message?: string;
  last_message_time?: number;
}

export interface InstagramUser {
  _id: string;
  message_count: number;
  last_activity: string;
  first_activity: string;
  session_id: string;
  title: string;
  created_at: number;
  updated_at: number;
  status: 'active' | 'resolved' | 'pending';
  user_identifier: string;
  first_message: string;
  last_message_time: number;
}

export const sampleChatbotSessions: Session[] = [
  {
    title: "Haircut Inquiry",
    domain: "domain_1",
    created_at: "2025-01-15T10:30:00Z",
    session_id: "session-001",
    message_count: 12,
    updated_at: Date.now() - 3600000,
    status: "active",
    user_identifier: "user-001",
    first_message: "I need a haircut appointment",
    last_message_time: Date.now() - 3600000,
  },
  {
    title: "Beard Styling Services",
    domain: "domain_2",
    created_at: "2025-01-14T14:20:00Z",
    session_id: "session-002",
    message_count: 8,
    updated_at: Date.now() - 7200000,
    status: "resolved",
    user_identifier: "user-002",
    first_message: "What beard styling services do you offer?",
    last_message_time: Date.now() - 7200000,
  },
  {
    title: "Pricing Information",
    domain: "domain_3",
    created_at: "2025-01-13T09:15:00Z",
    session_id: "session-003",
    message_count: 15,
    updated_at: Date.now() - 10800000,
    status: "pending",
    user_identifier: "user-003",
    first_message: "Can you tell me about your pricing?",
    last_message_time: Date.now() - 10800000,
  },
  {
    title: "Membership Upgrade",
    domain: "domain_2",
    created_at: "2025-01-12T11:40:00Z",
    session_id: "session-004",
    message_count: 9,
    updated_at: Date.now() - 5400000,
    status: "active",
    user_identifier: "user-004",
    first_message: "Need to upgrade to premium membership",
    last_message_time: Date.now() - 5400000,
  },
  {
    title: "Spa Appointment Query",
    domain: "domain_4",
    created_at: "2025-01-11T08:05:00Z",
    session_id: "session-005",
    message_count: 6,
    updated_at: Date.now() - 21600000,
    status: "pending",
    user_identifier: "user-005",
    first_message: "Looking for a spa slot this Sunday",
    last_message_time: Date.now() - 21600000,
  },
];

export const sampleWhatsAppSessions: WhatsAppSession[] = [
  {
    session_id: "wa-session-001",
    created_at: Date.now() - 86400000,
    message_count: 20,
    title: "Hair Color Consultation",
    updated_at: Date.now() - 3600000,
    user_type: "customer",
    status: "active",
    user_identifier: "+91 98765 11111",
    first_message: "Hi, I want to know about hair coloring services",
    last_message_time: Date.now() - 3600000,
  },
  {
    session_id: "wa-session-002",
    created_at: Date.now() - 172800000,
    message_count: 8,
    title: "Appointment Booking",
    updated_at: Date.now() - 7200000,
    user_type: "customer",
    status: "resolved",
    user_identifier: "+91 98765 22222",
    first_message: "I need to book an appointment",
    last_message_time: Date.now() - 7200000,
  },
  {
    session_id: "wa-session-003",
    created_at: Date.now() - 259200000,
    message_count: 11,
    title: "Keratin Follow-up",
    updated_at: Date.now() - 3600000 * 5,
    user_type: "customer",
    status: "active",
    user_identifier: "+91 98765 33333",
    first_message: "How do I maintain keratin results?",
    last_message_time: Date.now() - 3600000 * 5,
  },
  {
    session_id: "wa-session-004",
    created_at: Date.now() - 432000000,
    message_count: 5,
    title: "Gift Card Inquiry",
    updated_at: Date.now() - 86400000,
    user_type: "customer",
    status: "resolved",
    user_identifier: "+91 98765 44444",
    first_message: "Do you sell gift cards?",
    last_message_time: Date.now() - 86400000,
  },
];

export const sampleTelegramSessions: TelegramSession[] = [
  {
    session_id: "tg-session-001",
    created_at: Date.now() - 259200000,
    message_count: 14,
    title: "Service Inquiry",
    updated_at: Date.now() - 5400000,
    status: "active",
    user_identifier: "@user123",
    first_message: "What services do you provide?",
    last_message_time: Date.now() - 5400000,
  },
  {
    session_id: "tg-session-002",
    created_at: Date.now() - 345600000,
    message_count: 7,
    title: "Beard styling tips",
    updated_at: Date.now() - 7200000,
    status: "resolved",
    user_identifier: "@beardfan",
    first_message: "Need beard styling tips for round face.",
    last_message_time: Date.now() - 7200000,
  },
];

export const sampleInstagramUsers: InstagramUser[] = [
  {
    _id: "ig-user-001",
    message_count: 10,
    last_activity: new Date(Date.now() - 1800000).toISOString(),
    first_activity: new Date(Date.now() - 86400000).toISOString(),
    session_id: "ig-session-001",
    title: "Hair Styling Query",
    created_at: Date.now() - 86400000,
    updated_at: Date.now() - 1800000,
    status: "active",
    user_identifier: "@beauty_lover",
    first_message: "Love your work! Can I book an appointment?",
    last_message_time: Date.now() - 1800000,
  },
  {
    _id: "ig-user-002",
    message_count: 6,
    last_activity: new Date(Date.now() - 5400000).toISOString(),
    first_activity: new Date(Date.now() - 172800000).toISOString(),
    session_id: "ig-session-002",
    title: "Spa collab request",
    created_at: Date.now() - 172800000,
    updated_at: Date.now() - 5400000,
    status: "pending",
    user_identifier: "@wellnesswave",
    first_message: "We'd love to do a salon x spa collab!",
    last_message_time: Date.now() - 5400000,
  },
  {
    _id: "ig-user-003",
    message_count: 14,
    last_activity: new Date(Date.now() - 7200000).toISOString(),
    first_activity: new Date(Date.now() - 259200000).toISOString(),
    session_id: "ig-session-003",
    title: "Influencer partnership",
    created_at: Date.now() - 259200000,
    updated_at: Date.now() - 7200000,
    status: "active",
    user_identifier: "@stylejournal",
    first_message: "Interested in a paid styling collab.",
    last_message_time: Date.now() - 7200000,
  },
];





