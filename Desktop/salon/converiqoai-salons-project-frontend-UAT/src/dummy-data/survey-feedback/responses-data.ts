// Dummy data for Survey Feedback Responses sub-module
// This file can be easily deleted when no longer needed

export interface SurveyResponse {
  id: string;
  survey_id: string;
  survey_title: string;
  respondent_name?: string;
  respondent_email?: string;
  respondent_phone?: string;
  submitted_at: string;
  answers: {
    question_id: string;
    question_text: string;
    answer: string | number | string[];
    question_type: string;
  }[];
  completion_time_seconds?: number;
  device?: string;
  location?: string;
}

export interface ResponseAnalytics {
  total_responses: number;
  completion_rate: number;
  average_completion_time: number;
  responses_by_date: {
    date: string;
    count: number;
  }[];
  question_analytics: {
    question_id: string;
    question_text: string;
    question_type: string;
    total_answers: number;
    answer_distribution: {
      answer: string;
      count: number;
      percentage: number;
    }[];
    average_rating?: number;
  }[];
}

export const sampleSurveyResponses: SurveyResponse[] = [
  {
    id: "response-001",
    survey_id: "survey-001",
    survey_title: "Customer Satisfaction Survey - January 2025",
    respondent_name: "Rajesh Kumar",
    respondent_email: "rajesh.kumar@example.com",
    respondent_phone: "+91 98765 43210",
    submitted_at: "2025-01-20T14:30:00Z",
    completion_time_seconds: 180,
    device: "Mobile",
    location: "Mumbai",
    answers: [
      {
        question_id: "q1",
        question_text: "How satisfied are you with our services?",
        answer: 5,
        question_type: "Rating Scale",
      },
      {
        question_id: "q2",
        question_text: "Which services did you use?",
        answer: ["Haircut", "Styling"],
        question_type: "Multiple Choice",
      },
      {
        question_id: "q3",
        question_text: "Would you recommend us to others?",
        answer: "Yes",
        question_type: "Yes/No",
      },
      {
        question_id: "q4",
        question_text: "Any additional comments?",
        answer: "Great service! Very satisfied with the haircut and styling.",
        question_type: "Text",
      },
    ],
  },
  {
    id: "response-002",
    survey_id: "survey-001",
    survey_title: "Customer Satisfaction Survey - January 2025",
    respondent_name: "Sneha Patel",
    respondent_email: "sneha.patel@example.com",
    submitted_at: "2025-01-20T12:15:00Z",
    completion_time_seconds: 210,
    device: "Desktop",
    answers: [
      {
        question_id: "q1",
        question_text: "How satisfied are you with our services?",
        answer: 4,
        question_type: "Rating Scale",
      },
      {
        question_id: "q2",
        question_text: "Which services did you use?",
        answer: ["Hair Color", "Keratin Treatment"],
        question_type: "Multiple Choice",
      },
      {
        question_id: "q3",
        question_text: "Would you recommend us to others?",
        answer: "Yes",
        question_type: "Yes/No",
      },
      {
        question_id: "q4",
        question_text: "Any additional comments?",
        answer: "Good service overall. Hair color could be better matched.",
        question_type: "Text",
      },
    ],
  },
  {
    id: "response-003",
    survey_id: "survey-003",
    survey_title: "Service Quality Assessment",
    respondent_name: "Vikram Singh",
    submitted_at: "2025-01-19T16:45:00Z",
    completion_time_seconds: 150,
    device: "Mobile",
    answers: [
      {
        question_id: "q1",
        question_text: "Rate the quality of service",
        answer: 5,
        question_type: "Rating Scale",
      },
      {
        question_id: "q2",
        question_text: "How was the staff behavior?",
        answer: "Excellent",
        question_type: "Single Choice",
      },
      {
        question_id: "q3",
        question_text: "Was the service value for money?",
        answer: "Yes",
        question_type: "Yes/No",
      },
    ],
  },
];

export const sampleResponseAnalytics: ResponseAnalytics = {
  total_responses: 145,
  completion_rate: 95.4,
  average_completion_time: 195,
  responses_by_date: [
    { date: "2025-01-15", count: 12 },
    { date: "2025-01-16", count: 18 },
    { date: "2025-01-17", count: 15 },
    { date: "2025-01-18", count: 22 },
    { date: "2025-01-19", count: 28 },
    { date: "2025-01-20", count: 35 },
    { date: "2025-01-21", count: 15 },
  ],
  question_analytics: [
    {
      question_id: "q1",
      question_text: "How satisfied are you with our services?",
      question_type: "Rating Scale",
      total_answers: 145,
      average_rating: 4.6,
      answer_distribution: [
        { answer: "5", count: 78, percentage: 53.8 },
        { answer: "4", count: 45, percentage: 31.0 },
        { answer: "3", count: 15, percentage: 10.3 },
        { answer: "2", count: 5, percentage: 3.4 },
        { answer: "1", count: 2, percentage: 1.4 },
      ],
    },
    {
      question_id: "q2",
      question_text: "Which services did you use?",
      question_type: "Multiple Choice",
      total_answers: 145,
      answer_distribution: [
        { answer: "Haircut", count: 89, percentage: 61.4 },
        { answer: "Styling", count: 67, percentage: 46.2 },
        { answer: "Hair Color", count: 45, percentage: 31.0 },
        { answer: "Keratin Treatment", count: 32, percentage: 22.1 },
        { answer: "Spa", count: 28, percentage: 19.3 },
        { answer: "Makeup", count: 15, percentage: 10.3 },
      ],
    },
    {
      question_id: "q3",
      question_text: "Would you recommend us to others?",
      question_type: "Yes/No",
      total_answers: 145,
      answer_distribution: [
        { answer: "Yes", count: 125, percentage: 86.2 },
        { answer: "No", count: 20, percentage: 13.8 },
      ],
    },
  ],
};

