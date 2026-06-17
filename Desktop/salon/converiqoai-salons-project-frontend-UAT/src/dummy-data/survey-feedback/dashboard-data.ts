// Dummy data for Survey Feedback Dashboard sub-module
// This file can be easily deleted when no longer needed

export interface SurveyMetrics {
  total_surveys: number;
  active_surveys: number;
  total_responses: number;
  average_response_rate: number;
  total_respondents: number;
  surveys_by_status: {
    status: string;
    count: number;
  }[];
  recent_surveys: {
    id: string;
    title: string;
    status: string;
    responses: number;
    created_at: string;
  }[];
  top_surveys: {
    id: string;
    title: string;
    response_rate: number;
    total_responses: number;
  }[];
  response_trends: {
    date: string;
    responses: number;
  }[];
}

export interface Survey {
  id: string;
  title: string;
  description: string;
  status: "Draft" | "Active" | "Closed";
  created_at: string;
  updated_at: string;
  start_date?: string;
  end_date?: string;
  total_responses: number;
  response_rate: number;
  questions_count: number;
  target_audience?: string;
}

export const sampleSurveyMetrics: SurveyMetrics = {
  total_surveys: 28,
  active_surveys: 5,
  total_responses: 1245,
  average_response_rate: 68.5,
  total_respondents: 856,
  surveys_by_status: [
    { status: "Active", count: 5 },
    { status: "Closed", count: 20 },
    { status: "Draft", count: 3 },
  ],
  recent_surveys: [
    {
      id: "survey-001",
      title: "Customer Satisfaction Survey - January 2025",
      status: "Active",
      responses: 145,
      created_at: "2025-01-15T10:00:00Z",
    },
    {
      id: "survey-002",
      title: "Employee Feedback - Q4 2024",
      status: "Closed",
      responses: 89,
      created_at: "2024-12-01T09:00:00Z",
    },
    {
      id: "survey-003",
      title: "Service Quality Assessment",
      status: "Active",
      responses: 203,
      created_at: "2025-01-10T11:00:00Z",
    },
    {
      id: "survey-004",
      title: "New Service Feedback",
      status: "Active",
      responses: 67,
      created_at: "2025-01-08T14:00:00Z",
    },
  ],
  top_surveys: [
    {
      id: "survey-003",
      title: "Service Quality Assessment",
      response_rate: 85.2,
      total_responses: 203,
    },
    {
      id: "survey-001",
      title: "Customer Satisfaction Survey - January 2025",
      response_rate: 72.5,
      total_responses: 145,
    },
    {
      id: "survey-005",
      title: "Overall Experience Survey",
      response_rate: 68.0,
      total_responses: 136,
    },
  ],
  response_trends: [
    { date: "2025-01-14", responses: 45 },
    { date: "2025-01-15", responses: 52 },
    { date: "2025-01-16", responses: 38 },
    { date: "2025-01-17", responses: 61 },
    { date: "2025-01-18", responses: 48 },
    { date: "2025-01-19", responses: 55 },
    { date: "2025-01-20", responses: 42 },
  ],
};

export const sampleSurveys: Survey[] = [
  {
    id: "survey-001",
    title: "Customer Satisfaction Survey - January 2025",
    description: "Help us improve by sharing your experience with our services",
    status: "Active",
    created_at: "2025-01-15T10:00:00Z",
    updated_at: "2025-01-20T14:00:00Z",
    start_date: "2025-01-15",
    end_date: "2025-01-31",
    total_responses: 145,
    response_rate: 72.5,
    questions_count: 10,
    target_audience: "All Customers",
  },
  {
    id: "survey-002",
    title: "Employee Feedback - Q4 2024",
    description: "Share your feedback about workplace, culture, and management",
    status: "Closed",
    created_at: "2024-12-01T09:00:00Z",
    updated_at: "2024-12-31T18:00:00Z",
    start_date: "2024-12-01",
    end_date: "2024-12-31",
    total_responses: 89,
    response_rate: 89.0,
    questions_count: 15,
    target_audience: "All Employees",
  },
  {
    id: "survey-003",
    title: "Service Quality Assessment",
    description: "Rate the quality of services you received",
    status: "Active",
    created_at: "2025-01-10T11:00:00Z",
    updated_at: "2025-01-20T10:00:00Z",
    start_date: "2025-01-10",
    end_date: "2025-02-10",
    total_responses: 203,
    response_rate: 85.2,
    questions_count: 8,
    target_audience: "Recent Customers",
  },
  {
    id: "survey-004",
    title: "New Service Feedback",
    description: "Tell us what you think about our new keratin treatment service",
    status: "Active",
    created_at: "2025-01-08T14:00:00Z",
    updated_at: "2025-01-19T16:00:00Z",
    start_date: "2025-01-08",
    end_date: "2025-02-08",
    total_responses: 67,
    response_rate: 55.8,
    questions_count: 12,
    target_audience: "Keratin Service Customers",
  },
  {
    id: "survey-005",
    title: "Overall Experience Survey",
    description: "How was your overall experience at our salon?",
    status: "Closed",
    created_at: "2024-11-15T10:00:00Z",
    updated_at: "2024-12-15T18:00:00Z",
    start_date: "2024-11-15",
    end_date: "2024-12-15",
    total_responses: 136,
    response_rate: 68.0,
    questions_count: 6,
    target_audience: "All Customers",
  },
];

export const sampleSurveyCategories = [
  "Customer Satisfaction",
  "Employee Feedback",
  "Service Quality",
  "Product Feedback",
  "Event Feedback",
  "Training Feedback",
  "General",
];

export const sampleQuestionTypes = [
  "Multiple Choice",
  "Single Choice",
  "Rating Scale",
  "Text",
  "Yes/No",
  "Date",
  "Number",
  "Matrix",
];

