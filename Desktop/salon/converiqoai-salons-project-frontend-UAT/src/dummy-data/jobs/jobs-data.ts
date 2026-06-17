// Dummy data for Jobs module
// This file can be easily deleted when no longer needed

export interface JobListing {
  id: string;
  title: string;
  department: string;
  location: string;
  type: "Full Time" | "Part Time" | "Contract";
  status: "Open" | "Closed" | "Draft";
  description: string;
  requirements: string[];
  posted_at: string;
  applications_count: number;
}

export interface JobApplication {
  id: string;
  job_id: string;
  job_title: string;
  applicant_name: string;
  applicant_email: string;
  applicant_phone: string;
  resume_url?: string;
  cover_letter?: string;
  status: "Pending" | "Under Review" | "Shortlisted" | "Rejected" | "Hired";
  applied_at: string;
  experience_years?: number;
  skills?: string[];
}

export const sampleJobListings: JobListing[] = [
  {
    id: "1",
    title: "Senior Hair Stylist",
    department: "Styling",
    location: "Mumbai",
    type: "Full Time",
    status: "Open",
    description: "We are looking for an experienced hair stylist to join our team. Must have 5+ years of experience in hair cutting, styling, and coloring.",
    requirements: [
      "5+ years of experience in hair styling",
      "Certification in hair styling",
      "Excellent communication skills",
      "Ability to work in a team",
    ],
    posted_at: "2025-01-10T10:00:00Z",
    applications_count: 12,
  },
  {
    id: "2",
    title: "Beard Specialist",
    department: "Grooming",
    location: "Delhi",
    type: "Full Time",
    status: "Open",
    description: "Looking for a skilled beard specialist who can provide premium beard grooming services.",
    requirements: [
      "3+ years of experience in beard grooming",
      "Knowledge of different beard styles",
      "Customer service skills",
    ],
    posted_at: "2025-01-08T09:00:00Z",
    applications_count: 8,
  },
  {
    id: "3",
    title: "Color Specialist",
    department: "Hair Services",
    location: "Bangalore",
    type: "Part Time",
    status: "Open",
    description: "Part-time position for a hair color specialist. Flexible working hours.",
    requirements: [
      "3+ years of experience in hair coloring",
      "Knowledge of color theory",
      "Creative mindset",
    ],
    posted_at: "2025-01-12T11:00:00Z",
    applications_count: 5,
  },
  {
    id: "4",
    title: "Spa Therapist",
    department: "Spa",
    location: "Pune",
    type: "Full Time",
    status: "Closed",
    description: "Position has been filled.",
    requirements: [
      "Certification in spa therapy",
      "2+ years of experience",
    ],
    posted_at: "2024-12-20T10:00:00Z",
    applications_count: 15,
  },
  {
    id: "5",
    title: "Keratin Specialist",
    department: "Hair Services",
    location: "Hyderabad",
    type: "Full Time",
    status: "Open",
    description: "Seeking a certified keratin specialist experienced with premium smoothing systems.",
    requirements: [
      "4+ years of keratin/smoothening experience",
      "Certification in keratin systems",
      "Excellent client consultation skills",
    ],
    posted_at: "2025-01-05T12:00:00Z",
    applications_count: 7,
  },
  {
    id: "6",
    title: "Customer Success Lead",
    department: "Customer Success",
    location: "Remote",
    type: "Full Time",
    status: "Open",
    description: "Lead the premium membership experience program across all salons.",
    requirements: [
      "5+ years of customer success or hospitality",
      "Experience with loyalty programs",
      "Strong communication and reporting",
    ],
    posted_at: "2025-01-04T09:00:00Z",
    applications_count: 10,
  },
  {
    id: "7",
    title: "Makeup Artist",
    department: "Makeup",
    location: "Mumbai",
    type: "Contract",
    status: "Open",
    description: "Freelance makeup artist for bridal and editorial shoots.",
    requirements: [
      "Portfolio with bridal/editorial work",
      "Knowledge of HD products",
      "Flexible to travel on shoots",
    ],
    posted_at: "2025-01-03T08:30:00Z",
    applications_count: 9,
  },
];

export const sampleJobApplications: JobApplication[] = [
  {
    id: "1",
    job_id: "1",
    job_title: "Senior Hair Stylist",
    applicant_name: "Priya Sharma",
    applicant_email: "priya.sharma@example.com",
    applicant_phone: "+91 98765 11111",
    status: "Under Review",
    applied_at: "2025-01-12T10:00:00Z",
    experience_years: 6,
    skills: ["Hair Cutting", "Styling", "Coloring", "Customer Service"],
  },
  {
    id: "2",
    job_id: "1",
    job_title: "Senior Hair Stylist",
    applicant_name: "Amit Verma",
    applicant_email: "amit.verma@example.com",
    applicant_phone: "+91 98765 22222",
    status: "Shortlisted",
    applied_at: "2025-01-11T09:00:00Z",
    experience_years: 8,
    skills: ["Hair Cutting", "Styling", "Advanced Techniques"],
  },
  {
    id: "3",
    job_id: "2",
    job_title: "Beard Specialist",
    applicant_name: "Rajesh Kumar",
    applicant_email: "rajesh.kumar@example.com",
    applicant_phone: "+91 98765 33333",
    status: "Pending",
    applied_at: "2025-01-13T11:00:00Z",
    experience_years: 4,
    skills: ["Beard Grooming", "Shaping", "Styling"],
  },
  {
    id: "4",
    job_id: "5",
    job_title: "Keratin Specialist",
    applicant_name: "Divya Rao",
    applicant_email: "divya.rao@example.com",
    applicant_phone: "+91 98765 44444",
    status: "Pending",
    applied_at: "2025-01-14T08:00:00Z",
    experience_years: 5,
    skills: ["Keratin", "Customer Consultation", "Aftercare"],
  },
  {
    id: "5",
    job_id: "6",
    job_title: "Customer Success Lead",
    applicant_name: "Meera Vyas",
    applicant_email: "meera.vyas@example.com",
    applicant_phone: "+91 98765 55555",
    status: "Under Review",
    applied_at: "2025-01-13T09:10:00Z",
    experience_years: 7,
    skills: ["CRM", "Team Management", "Premium CX"],
  },
  {
    id: "6",
    job_id: "7",
    job_title: "Makeup Artist",
    applicant_name: "Karishma Gill",
    applicant_email: "karishma.gill@example.com",
    applicant_phone: "+91 98765 66666",
    status: "Shortlisted",
    applied_at: "2025-01-12T10:45:00Z",
    experience_years: 6,
    skills: ["Bridal Glam", "Editorial", "Airbrush"],
  },
];





