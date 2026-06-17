// Dummy data for Survey/Feedback module
// This file can be easily deleted when no longer needed

export interface Survey {
  id: string;
  title: string;
  description: string;
  status: "Draft" | "Active" | "Closed";
  created_at: string;
  responses_count: number;
  questions_count: number;
}

export interface SurveyResponse {
  id: string;
  survey_id: string;
  respondent_name?: string;
  respondent_email?: string;
  submitted_at: string;
  responses: QuestionResponse[];
}

export interface QuestionResponse {
  question_id: string;
  question_text: string;
  answer: string | string[];
  question_type: "text" | "multiple_choice" | "rating" | "yes_no";
}

export const sampleSurveys: Survey[] = [
  {
    id: "1",
    title: "Customer Satisfaction Survey",
    description: "Help us improve our services by sharing your feedback",
    status: "Active",
    created_at: "2025-01-10T10:00:00Z",
    responses_count: 45,
    questions_count: 8,
  },
  {
    id: "2",
    title: "Service Quality Feedback",
    description: "Rate your recent service experience",
    status: "Active",
    created_at: "2025-01-08T09:00:00Z",
    responses_count: 32,
    questions_count: 5,
  },
  {
    id: "3",
    title: "Employee Feedback Form",
    description: "Internal employee satisfaction survey",
    status: "Draft",
    created_at: "2025-01-12T11:00:00Z",
    responses_count: 0,
    questions_count: 10,
  },
  {
    id: "4",
    title: "Product Feedback",
    description: "Feedback on products used during service",
    status: "Closed",
    created_at: "2024-12-20T10:00:00Z",
    responses_count: 28,
    questions_count: 6,
  },
  {
    id: "5",
    title: "Membership NPS Survey",
    description: "Quarterly NPS survey for Luxe members",
    status: "Active",
    created_at: "2025-01-05T08:00:00Z",
    responses_count: 18,
    questions_count: 4,
  },
  {
    id: "6",
    title: "Spa Experience Feedback",
    description: "Rate our aromatherapy and body spa rituals",
    status: "Draft",
    created_at: "2025-01-18T09:30:00Z",
    responses_count: 0,
    questions_count: 7,
  },
  {
    id: "7",
    title: "Digital Consultation UX Survey",
    description: "Understand how clients use AI-assisted consultations",
    status: "Active",
    created_at: "2025-01-06T12:45:00Z",
    responses_count: 24,
    questions_count: 9,
  },
];

export const sampleSurveyResponses: SurveyResponse[] = [
  {
    id: "1",
    survey_id: "1",
    respondent_name: "Arjun Malhotra",
    respondent_email: "arjun.malhotra@example.com",
    submitted_at: "2025-01-15T14:30:00Z",
    responses: [
      {
        question_id: "q1",
        question_text: "How satisfied are you with our service?",
        answer: "5",
        question_type: "rating",
      },
      {
        question_id: "q2",
        question_text: "What did you like most?",
        answer: "Professional staff and clean environment",
        question_type: "text",
      },
      {
        question_id: "q3",
        question_text: "Would you recommend us to others?",
        answer: "Yes",
        question_type: "yes_no",
      },
    ],
  },
  {
    id: "2",
    survey_id: "1",
    respondent_name: "Kavita Nair",
    respondent_email: "kavita.nair@example.com",
    submitted_at: "2025-01-14T16:20:00Z",
    responses: [
      {
        question_id: "q1",
        question_text: "How satisfied are you with our service?",
        answer: "4",
        question_type: "rating",
      },
      {
        question_id: "q2",
        question_text: "What did you like most?",
        answer: "Quality of service",
        question_type: "text",
      },
      {
        question_id: "q3",
        question_text: "Would you recommend us to others?",
        answer: "Yes",
        question_type: "yes_no",
      },
    ],
  },
  {
    id: "3",
    survey_id: "5",
    respondent_name: "Vivek Sethi",
    respondent_email: "vivek.sethi@example.com",
    submitted_at: "2025-01-16T10:05:00Z",
    responses: [
      {
        question_id: "nps1",
        question_text: "How likely are you to recommend the Luxe membership?",
        answer: "9",
        question_type: "rating",
      },
      {
        question_id: "nps2",
        question_text: "What benefits do you value the most?",
        answer: ["Priority booking", "Exclusive spa rituals"],
        question_type: "multiple_choice",
      },
    ],
  },
  {
    id: "4",
    survey_id: "7",
    respondent_name: "Zoya Khan",
    respondent_email: "zoya.khan@example.com",
    submitted_at: "2025-01-17T18:22:00Z",
    responses: [
      {
        question_id: "ux1",
        question_text: "Was the AI consultation easy to use?",
        answer: "Yes",
        question_type: "yes_no",
      },
      {
        question_id: "ux2",
        question_text: "Rate the recommendations you received.",
        answer: "4",
        question_type: "rating",
      },
      {
        question_id: "ux3",
        question_text: "Any suggestions to improve the digital experience?",
        answer: "More visuals and options for sensitive scalp.",
        question_type: "text",
      },
    ],
  },
];





