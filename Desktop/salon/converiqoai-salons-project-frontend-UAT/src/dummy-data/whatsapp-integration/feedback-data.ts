// Dummy data for WhatsApp Integration Feedback sub-module
// This file can be easily deleted when no longer needed

export interface WhatsAppFeedback {
  id: string;
  customer_phone: string;
  customer_name?: string;
  message: string;
  feedback_type: "Positive" | "Negative" | "Neutral" | "Suggestion" | "Complaint";
  rating?: number;
  received_at: string;
  responded: boolean;
  response_sent_at?: string;
  service_used?: string;
  employee_name?: string;
  tags?: string[];
}

export interface WhatsAppGreeting {
  id: string;
  name: string;
  message: string;
  active: boolean;
  trigger_keywords?: string[];
  time_based?: {
    enabled: boolean;
    start_time?: string;
    end_time?: string;
  };
  created_at: string;
  updated_at: string;
}

export const sampleWhatsAppFeedback: WhatsAppFeedback[] = [
  {
    id: "wa-fb-001",
    customer_phone: "+91 98765 43210",
    customer_name: "Rajesh Kumar",
    message: "Great service today! Very happy with my haircut. Priya did an excellent job. ⭐⭐⭐⭐⭐",
    feedback_type: "Positive",
    rating: 5,
    received_at: "2025-01-20T15:30:00Z",
    responded: true,
    response_sent_at: "2025-01-20T15:35:00Z",
    service_used: "Haircut & Styling",
    employee_name: "Priya Sharma",
    tags: ["positive", "haircut", "styling"],
  },
  {
    id: "wa-fb-002",
    customer_phone: "+91 98765 43211",
    customer_name: "Sneha Patel",
    message: "The hair color didn't match what I asked for. I'm disappointed.",
    feedback_type: "Negative",
    rating: 2,
    received_at: "2025-01-20T14:00:00Z",
    responded: true,
    response_sent_at: "2025-01-20T14:15:00Z",
    service_used: "Hair Color",
    employee_name: "Neha Gupta",
    tags: ["negative", "hair-color", "complaint"],
  },
  {
    id: "wa-fb-003",
    customer_phone: "+91 98765 43212",
    customer_name: "Vikram Singh",
    message: "Can you add more appointment slots on weekends? It's always booked.",
    feedback_type: "Suggestion",
    received_at: "2025-01-19T16:00:00Z",
    responded: true,
    response_sent_at: "2025-01-19T16:10:00Z",
    tags: ["suggestion", "appointments"],
  },
  {
    id: "wa-fb-004",
    customer_phone: "+91 98765 43213",
    customer_name: "Anjali Desai",
    message: "The spa session was amazing! Very relaxing. Will definitely come back. Thank you!",
    feedback_type: "Positive",
    rating: 5,
    received_at: "2025-01-19T18:00:00Z",
    responded: true,
    response_sent_at: "2025-01-19T18:05:00Z",
    service_used: "Spa Therapy",
    employee_name: "Sneha Patel",
    tags: ["positive", "spa"],
  },
  {
    id: "wa-fb-005",
    customer_phone: "+91 98765 43214",
    customer_name: "Rohit Mehta",
    message: "I had to wait 30 minutes past my appointment time. This is unacceptable.",
    feedback_type: "Complaint",
    rating: 1,
    received_at: "2025-01-18T12:00:00Z",
    responded: true,
    response_sent_at: "2025-01-18T12:20:00Z",
    tags: ["complaint", "wait-time"],
  },
];

export const sampleWhatsAppGreetings: WhatsAppGreeting[] = [
  {
    id: "greeting-001",
    name: "Welcome Greeting",
    message: "Hello! 👋 Welcome to {{salon_name}}. How can we help you today? You can:\n• Book an appointment\n• Check availability\n• Get pricing information\n• Speak with our team\n\nJust type your query!",
    active: true,
    trigger_keywords: ["hi", "hello", "hey", "start"],
    created_at: "2025-01-01T10:00:00Z",
    updated_at: "2025-01-15T14:00:00Z",
  },
  {
    id: "greeting-002",
    name: "Business Hours Greeting",
    message: "Hello! Thanks for reaching out. Our business hours are:\nMonday-Friday: 9 AM - 6 PM\nSaturday: 10 AM - 4 PM\nSunday: 10 AM - 2 PM\n\nWe're currently {{status}}. How can we assist you?",
    active: true,
    time_based: {
      enabled: true,
      start_time: "09:00",
      end_time: "18:00",
    },
    created_at: "2025-01-01T10:00:00Z",
    updated_at: "2025-01-10T11:00:00Z",
  },
  {
    id: "greeting-003",
    name: "After Hours Greeting",
    message: "Hello! Thanks for your message. We're currently closed. Our business hours are:\nMonday-Friday: 9 AM - 6 PM\nSaturday: 10 AM - 4 PM\nSunday: 10 AM - 2 PM\n\nWe'll get back to you during business hours. You can also book online at {{website_url}}",
    active: true,
    time_based: {
      enabled: true,
      start_time: "18:00",
      end_time: "09:00",
    },
    created_at: "2025-01-01T10:00:00Z",
    updated_at: "2025-01-10T11:00:00Z",
  },
];

export const sampleWhatsAppJobFormData = {
  job_title: "Senior Hair Stylist",
  department: "Styling",
  location: "Mumbai",
  description: "We are looking for an experienced hair stylist...",
  requirements: ["5+ years experience", "Certification", "Good communication"],
  salary_range: "₹35,000 - ₹50,000",
  contact_info: "+91 1800-123-4567",
  application_link: "https://salon.com/careers/apply",
};

export const sampleWhatsAppStats = {
  total_messages: 1245,
  total_feedback: 89,
  positive_feedback: 65,
  negative_feedback: 15,
  suggestions: 9,
  average_response_time_minutes: 5,
  customer_satisfaction: 4.6,
};

