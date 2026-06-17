// Dummy data for Appointment Chat sub-module
// This file can be easily deleted when no longer needed

export interface ChatMessage {
  id: string;
  sender: "user" | "assistant" | "system";
  message: string;
  timestamp: string;
  attachments?: {
    type: "image" | "file" | "appointment";
    url?: string;
    name?: string;
  }[];
  appointment_data?: {
    date: string;
    time: string;
    service: string;
    employee?: string;
  };
}

export interface ChatSession {
  id: string;
  customer_name: string;
  customer_phone: string;
  customer_email?: string;
  status: "active" | "resolved" | "pending";
  created_at: string;
  last_message_at: string;
  messages: ChatMessage[];
  appointment_booked?: boolean;
  appointment_id?: string;
}

export const sampleChatSessions: ChatSession[] = [
  {
    id: "chat-001",
    customer_name: "Rajesh Kumar",
    customer_phone: "+91 98765 43210",
    customer_email: "rajesh.kumar@example.com",
    status: "active",
    created_at: "2025-01-20T10:30:00Z",
    last_message_at: "2025-01-20T14:25:00Z",
    appointment_booked: true,
    appointment_id: "APT-2025-001",
    messages: [
      {
        id: "msg-001",
        sender: "user",
        message: "Hi, I need to book an appointment for a haircut",
        timestamp: "2025-01-20T10:30:00Z",
      },
      {
        id: "msg-002",
        sender: "assistant",
        message: "Hello! I'd be happy to help you book an appointment. What date and time would work best for you?",
        timestamp: "2025-01-20T10:30:15Z",
      },
      {
        id: "msg-003",
        sender: "user",
        message: "This Saturday around 2 PM would be perfect",
        timestamp: "2025-01-20T10:31:00Z",
      },
      {
        id: "msg-004",
        sender: "assistant",
        message: "Great! I can see we have availability on Saturday, January 25th at 2:00 PM. Would you like to book with any specific stylist?",
        timestamp: "2025-01-20T10:31:20Z",
      },
      {
        id: "msg-005",
        sender: "user",
        message: "Yes, Priya Sharma if she's available",
        timestamp: "2025-01-20T10:32:00Z",
      },
      {
        id: "msg-006",
        sender: "assistant",
        message: "Perfect! Priya Sharma is available at that time. I've booked your appointment for Saturday, January 25th at 2:00 PM with Priya Sharma. You'll receive a confirmation message shortly.",
        timestamp: "2025-01-20T10:32:30Z",
        appointment_data: {
          date: "2025-01-25",
          time: "14:00",
          service: "Haircut & Styling",
          employee: "Priya Sharma",
        },
      },
      {
        id: "msg-007",
        sender: "user",
        message: "Thank you! See you on Saturday",
        timestamp: "2025-01-20T10:33:00Z",
      },
      {
        id: "msg-008",
        sender: "assistant",
        message: "You're welcome! We look forward to seeing you. If you need to reschedule or have any questions, feel free to reach out.",
        timestamp: "2025-01-20T10:33:15Z",
      },
    ],
  },
  {
    id: "chat-002",
    customer_name: "Sneha Patel",
    customer_phone: "+91 98765 43211",
    customer_email: "sneha.patel@example.com",
    status: "active",
    created_at: "2025-01-20T11:15:00Z",
    last_message_at: "2025-01-20T14:20:00Z",
    appointment_booked: false,
    messages: [
      {
        id: "msg-009",
        sender: "user",
        message: "I'm interested in your keratin treatment. Can you tell me more about it?",
        timestamp: "2025-01-20T11:15:00Z",
      },
      {
        id: "msg-010",
        sender: "assistant",
        message: "Of course! Our keratin treatment is a premium smoothing service that reduces frizz and makes your hair more manageable. It typically lasts 3-4 months. The treatment takes about 3-4 hours and costs ₹8,000. Would you like to schedule a consultation?",
        timestamp: "2025-01-20T11:15:30Z",
      },
      {
        id: "msg-011",
        sender: "user",
        message: "Yes, I'd like a consultation first. What are your available times this week?",
        timestamp: "2025-01-20T11:16:00Z",
      },
      {
        id: "msg-012",
        sender: "assistant",
        message: "We have availability on Wednesday (Jan 22) at 11 AM, Thursday (Jan 23) at 2 PM, or Friday (Jan 24) at 10 AM. Which works best for you?",
        timestamp: "2025-01-20T11:16:20Z",
      },
      {
        id: "msg-013",
        sender: "user",
        message: "Thursday at 2 PM sounds good",
        timestamp: "2025-01-20T11:17:00Z",
      },
      {
        id: "msg-014",
        sender: "assistant",
        message: "Perfect! I've scheduled your consultation for Thursday, January 23rd at 2:00 PM with our keratin specialist, Ayesha D'souza. You'll receive a confirmation shortly.",
        timestamp: "2025-01-20T11:17:25Z",
        appointment_data: {
          date: "2025-01-23",
          time: "14:00",
          service: "Keratin Consultation",
          employee: "Ayesha D'souza",
        },
      },
    ],
  },
  {
    id: "chat-003",
    customer_name: "Vikram Singh",
    customer_phone: "+91 98765 43212",
    customer_email: "vikram.singh@example.com",
    status: "resolved",
    created_at: "2025-01-19T09:00:00Z",
    last_message_at: "2025-01-19T09:45:00Z",
    appointment_booked: true,
    appointment_id: "APT-2025-002",
    messages: [
      {
        id: "msg-015",
        sender: "user",
        message: "I need to reschedule my appointment for tomorrow",
        timestamp: "2025-01-19T09:00:00Z",
      },
      {
        id: "msg-016",
        sender: "assistant",
        message: "I can help you with that. What's your appointment reference number or the date of your current appointment?",
        timestamp: "2025-01-19T09:00:20Z",
      },
      {
        id: "msg-017",
        sender: "user",
        message: "It's for tomorrow, January 20th at 3 PM",
        timestamp: "2025-01-19T09:01:00Z",
      },
      {
        id: "msg-018",
        sender: "assistant",
        message: "Found it! Your appointment is with Rohan Iqbal for a beard trim. What date and time would you prefer instead?",
        timestamp: "2025-01-19T09:01:30Z",
      },
      {
        id: "msg-019",
        sender: "user",
        message: "Can we do next Monday at the same time?",
        timestamp: "2025-01-19T09:02:00Z",
      },
      {
        id: "msg-020",
        sender: "assistant",
        message: "Yes, Monday, January 27th at 3:00 PM is available. I've rescheduled your appointment. You'll receive an updated confirmation.",
        timestamp: "2025-01-19T09:02:30Z",
        appointment_data: {
          date: "2025-01-27",
          time: "15:00",
          service: "Beard Trim",
          employee: "Rohan Iqbal",
        },
      },
      {
        id: "msg-021",
        sender: "user",
        message: "Perfect, thank you!",
        timestamp: "2025-01-19T09:03:00Z",
      },
      {
        id: "msg-022",
        sender: "assistant",
        message: "You're welcome! See you on Monday.",
        timestamp: "2025-01-19T09:03:15Z",
      },
    ],
  },
  {
    id: "chat-004",
    customer_name: "Anjali Desai",
    customer_phone: "+91 98765 43213",
    customer_email: "anjali.desai@example.com",
    status: "pending",
    created_at: "2025-01-20T13:00:00Z",
    last_message_at: "2025-01-20T13:15:00Z",
    appointment_booked: false,
    messages: [
      {
        id: "msg-023",
        sender: "user",
        message: "Do you offer bridal makeup packages?",
        timestamp: "2025-01-20T13:00:00Z",
      },
      {
        id: "msg-024",
        sender: "assistant",
        message: "Yes, we do! We offer comprehensive bridal makeup packages that include trial sessions, day-of makeup, and touch-ups. Our packages start at ₹25,000. Would you like more details?",
        timestamp: "2025-01-20T13:00:25Z",
      },
      {
        id: "msg-025",
        sender: "user",
        message: "Yes, please. What's included in the package?",
        timestamp: "2025-01-20T13:01:00Z",
      },
      {
        id: "msg-026",
        sender: "assistant",
        message: "Our premium bridal package includes: 1 trial session, full bridal makeup on wedding day, 2 touch-up sessions, hair styling, and a dedicated makeup artist. The package is valid for 3 months. Would you like to schedule a trial session?",
        timestamp: "2025-01-20T13:01:30Z",
      },
      {
        id: "msg-027",
        sender: "user",
        message: "My wedding is in March. When should I book the trial?",
        timestamp: "2025-01-20T13:02:00Z",
      },
      {
        id: "msg-028",
        sender: "assistant",
        message: "We recommend booking your trial 2-3 weeks before your wedding date. For a March wedding, late February would be ideal. Would you like me to check availability for late February?",
        timestamp: "2025-01-20T13:02:30Z",
      },
      {
        id: "msg-029",
        sender: "user",
        message: "Let me check my calendar and get back to you",
        timestamp: "2025-01-20T13:15:00Z",
      },
      {
        id: "msg-030",
        sender: "assistant",
        message: "No problem! Take your time. Feel free to reach out whenever you're ready to book. I'm here to help!",
        timestamp: "2025-01-20T13:15:20Z",
      },
    ],
  },
  {
    id: "chat-005",
    customer_name: "Rohit Mehta",
    customer_phone: "+91 98765 43214",
    customer_email: "rohit.mehta@example.com",
    status: "active",
    created_at: "2025-01-20T14:00:00Z",
    last_message_at: "2025-01-20T14:30:00Z",
    appointment_booked: true,
    appointment_id: "APT-2025-003",
    messages: [
      {
        id: "msg-031",
        sender: "user",
        message: "I want to book a spa session for my wife's birthday",
        timestamp: "2025-01-20T14:00:00Z",
      },
      {
        id: "msg-032",
        sender: "assistant",
        message: "That's a wonderful gift! We offer various spa packages. What type of spa experience are you looking for?",
        timestamp: "2025-01-20T14:00:25Z",
      },
      {
        id: "msg-033",
        sender: "user",
        message: "Something relaxing, maybe a full body massage and facial",
        timestamp: "2025-01-20T14:01:00Z",
      },
      {
        id: "msg-034",
        sender: "assistant",
        message: "Perfect! We have a 'Relaxation Package' that includes a 60-minute full body massage, a rejuvenating facial, and access to our steam room. It's priced at ₹4,500 and takes about 2.5 hours. When would you like to schedule this?",
        timestamp: "2025-01-20T14:01:30Z",
      },
      {
        id: "msg-035",
        sender: "user",
        message: "Her birthday is on January 28th. Can we do it that day?",
        timestamp: "2025-01-20T14:02:00Z",
      },
      {
        id: "msg-036",
        sender: "assistant",
        message: "Let me check availability for January 28th... Yes, we have slots at 10 AM, 2 PM, and 4 PM. Which time works best?",
        timestamp: "2025-01-20T14:02:30Z",
      },
      {
        id: "msg-037",
        sender: "user",
        message: "2 PM would be perfect",
        timestamp: "2025-01-20T14:03:00Z",
      },
      {
        id: "msg-038",
        sender: "assistant",
        message: "Excellent! I've booked the Relaxation Package for January 28th at 2:00 PM with our spa therapist, Sneha Patel. This will be a wonderful birthday treat! You'll receive a confirmation with all the details.",
        timestamp: "2025-01-20T14:03:30Z",
        appointment_data: {
          date: "2025-01-28",
          time: "14:00",
          service: "Relaxation Package (Massage + Facial)",
          employee: "Sneha Patel",
        },
      },
      {
        id: "msg-039",
        sender: "user",
        message: "Thank you so much! She's going to love it",
        timestamp: "2025-01-20T14:04:00Z",
      },
      {
        id: "msg-040",
        sender: "assistant",
        message: "You're very welcome! We're excited to make her birthday special. See you on the 28th!",
        timestamp: "2025-01-20T14:04:20Z",
      },
    ],
  },
];

export const sampleQuickReplies = [
  "Book an appointment",
  "View services",
  "Check availability",
  "Pricing information",
  "Cancel appointment",
  "Reschedule appointment",
  "Contact support",
];

export const sampleAppointmentSlots = [
  { date: "2025-01-21", slots: ["09:00", "10:00", "11:00", "14:00", "15:00", "16:00", "17:00"] },
  { date: "2025-01-22", slots: ["09:00", "10:00", "11:00", "14:00", "15:00", "16:00", "17:00", "18:00"] },
  { date: "2025-01-23", slots: ["09:00", "10:00", "11:00", "14:00", "15:00", "16:00"] },
  { date: "2025-01-24", slots: ["09:00", "10:00", "11:00", "14:00", "15:00", "16:00", "17:00", "18:00"] },
  { date: "2025-01-25", slots: ["09:00", "10:00", "11:00", "14:00", "15:00", "16:00", "17:00"] },
];

