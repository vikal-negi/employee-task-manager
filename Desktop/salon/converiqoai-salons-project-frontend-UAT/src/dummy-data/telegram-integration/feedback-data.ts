// Dummy data for Telegram Integration Feedback sub-module
// This file can be easily deleted when no longer needed

export interface TelegramFeedback {
  id: string;
  user_id: string;
  username?: string;
  first_name?: string;
  last_name?: string;
  message: string;
  feedback_type: "Positive" | "Negative" | "Neutral" | "Suggestion" | "Complaint";
  rating?: number;
  received_at: string;
  responded: boolean;
  response_sent_at?: string;
  service_used?: string;
  employee_name?: string;
  chat_id: string;
  message_id: string;
  tags?: string[];
}

export const sampleTelegramFeedback: TelegramFeedback[] = [
  {
    id: "tg-fb-001",
    user_id: "123456789",
    username: "rajesh_kumar",
    first_name: "Rajesh",
    last_name: "Kumar",
    message: "Excellent service! Very satisfied with the keratin treatment. Highly recommend! ⭐⭐⭐⭐⭐",
    feedback_type: "Positive",
    rating: 5,
    received_at: "2025-01-20T16:00:00Z",
    responded: true,
    response_sent_at: "2025-01-20T16:05:00Z",
    service_used: "Keratin Treatment",
    employee_name: "Ayesha D'souza",
    chat_id: "123456789",
    message_id: "101",
    tags: ["positive", "keratin"],
  },
  {
    id: "tg-fb-002",
    user_id: "987654321",
    username: "sneha_patel",
    first_name: "Sneha",
    last_name: "Patel",
    message: "The appointment booking system is confusing. Had trouble booking online.",
    feedback_type: "Suggestion",
    received_at: "2025-01-19T14:30:00Z",
    responded: true,
    response_sent_at: "2025-01-19T14:45:00Z",
    chat_id: "987654321",
    message_id: "102",
    tags: ["suggestion", "booking"],
  },
  {
    id: "tg-fb-003",
    user_id: "456789123",
    username: "vikram_singh",
    first_name: "Vikram",
    message: "Great haircut! Amit did a fantastic job. Will definitely come back.",
    feedback_type: "Positive",
    rating: 5,
    received_at: "2025-01-18T17:00:00Z",
    responded: true,
    response_sent_at: "2025-01-18T17:10:00Z",
    service_used: "Haircut",
    employee_name: "Amit Verma",
    chat_id: "456789123",
    message_id: "103",
    tags: ["positive", "haircut"],
  },
  {
    id: "tg-fb-004",
    user_id: "789123456",
    username: "anjali_desai",
    first_name: "Anjali",
    last_name: "Desai",
    message: "The waiting time was too long. Had to wait 45 minutes past my appointment.",
    feedback_type: "Complaint",
    rating: 2,
    received_at: "2025-01-17T11:00:00Z",
    responded: true,
    response_sent_at: "2025-01-17T11:20:00Z",
    chat_id: "789123456",
    message_id: "104",
    tags: ["complaint", "wait-time"],
  },
  {
    id: "tg-fb-005",
    user_id: "321654987",
    username: "rohit_mehta",
    first_name: "Rohit",
    message: "Love the new spa services! The massage was amazing. Thank you!",
    feedback_type: "Positive",
    rating: 5,
    received_at: "2025-01-16T15:00:00Z",
    responded: true,
    response_sent_at: "2025-01-16T15:05:00Z",
    service_used: "Spa Therapy",
    employee_name: "Divya Rao",
    chat_id: "321654987",
    message_id: "105",
    tags: ["positive", "spa"],
  },
];

export const sampleTelegramStats = {
  total_messages: 567,
  total_feedback: 42,
  positive_feedback: 32,
  negative_feedback: 6,
  suggestions: 4,
  average_response_time_minutes: 8,
  active_users: 156,
  customer_satisfaction: 4.5,
};

