// Dummy data for Job Listings Add/Edit sub-modules
// This file can be easily deleted when no longer needed

export interface JobFormField {
  id: string;
  label: string;
  type: "text" | "textarea" | "select" | "multiselect" | "number" | "date" | "checkbox";
  required: boolean;
  options?: string[];
  placeholder?: string;
  help_text?: string;
  validation?: {
    min?: number;
    max?: number;
    pattern?: string;
  };
}

export interface JobTemplate {
  id: string;
  name: string;
  title: string;
  department: string;
  location: string;
  type: string;
  description: string;
  requirements: string[];
  salary_range?: {
    min: number;
    max: number;
    currency: string;
  };
  benefits?: string[];
}

export const sampleJobFormFields: JobFormField[] = [
  {
    id: "field-title",
    label: "Job Title",
    type: "text",
    required: true,
    placeholder: "e.g., Senior Hair Stylist",
    help_text: "Enter a clear and descriptive job title",
  },
  {
    id: "field-department",
    label: "Department",
    type: "select",
    required: true,
    options: ["Styling", "Haircut", "Color Specialist", "Beard Specialist", "Keratin Specialist", "Spa", "Makeup", "Customer Success", "Management"],
  },
  {
    id: "field-location",
    label: "Location",
    type: "select",
    required: true,
    options: ["Mumbai", "Delhi", "Bangalore", "Pune", "Hyderabad", "Chennai", "Remote"],
  },
  {
    id: "field-type",
    label: "Employment Type",
    type: "select",
    required: true,
    options: ["Full Time", "Part Time", "Contract", "Freelance"],
  },
  {
    id: "field-description",
    label: "Job Description",
    type: "textarea",
    required: true,
    placeholder: "Describe the role, responsibilities, and expectations...",
    help_text: "Provide a detailed description of the job role",
  },
  {
    id: "field-requirements",
    label: "Requirements",
    type: "textarea",
    required: true,
    placeholder: "List the required qualifications, skills, and experience...",
    help_text: "Enter each requirement on a new line",
  },
  {
    id: "field-experience",
    label: "Minimum Experience (Years)",
    type: "number",
    required: false,
    validation: {
      min: 0,
      max: 20,
    },
  },
  {
    id: "field-salary-min",
    label: "Minimum Salary",
    type: "number",
    required: false,
    placeholder: "e.g., 30000",
    validation: {
      min: 0,
    },
  },
  {
    id: "field-salary-max",
    label: "Maximum Salary",
    type: "number",
    required: false,
    placeholder: "e.g., 50000",
    validation: {
      min: 0,
    },
  },
  {
    id: "field-benefits",
    label: "Benefits",
    type: "textarea",
    required: false,
    placeholder: "List the benefits offered...",
  },
  {
    id: "field-status",
    label: "Status",
    type: "select",
    required: true,
    options: ["Open", "Closed", "Draft"],
  },
];

export const sampleJobTemplates: JobTemplate[] = [
  {
    id: "template-001",
    name: "Senior Hair Stylist",
    title: "Senior Hair Stylist",
    department: "Styling",
    location: "Mumbai",
    type: "Full Time",
    description: "We are looking for an experienced hair stylist to join our team. Must have 5+ years of experience in hair cutting, styling, and coloring. The ideal candidate should be creative, customer-focused, and able to work in a fast-paced environment.",
    requirements: [
      "5+ years of experience in hair styling",
      "Certification in hair styling",
      "Excellent communication skills",
      "Ability to work in a team",
      "Knowledge of latest hair trends",
    ],
    salary_range: {
      min: 35000,
      max: 50000,
      currency: "INR",
    },
    benefits: [
      "Health Insurance",
      "Provident Fund",
      "Performance Bonus",
      "Training & Development",
    ],
  },
  {
    id: "template-002",
    name: "Beard Specialist",
    title: "Beard Specialist",
    department: "Grooming",
    location: "Delhi",
    type: "Full Time",
    description: "Looking for a skilled beard specialist who can provide premium beard grooming services. Must be experienced in various beard styles and grooming techniques.",
    requirements: [
      "3+ years of experience in beard grooming",
      "Knowledge of different beard styles",
      "Customer service skills",
      "Attention to detail",
    ],
    salary_range: {
      min: 25000,
      max: 35000,
      currency: "INR",
    },
    benefits: [
      "Health Insurance",
      "Provident Fund",
      "Performance Bonus",
    ],
  },
  {
    id: "template-003",
    name: "Color Specialist",
    title: "Color Specialist",
    department: "Hair Services",
    location: "Bangalore",
    type: "Part Time",
    description: "Part-time position for a hair color specialist. Flexible working hours. Must be experienced in color theory and various coloring techniques.",
    requirements: [
      "3+ years of experience in hair coloring",
      "Knowledge of color theory",
      "Creative mindset",
      "Portfolio of previous work",
    ],
    salary_range: {
      min: 20000,
      max: 30000,
      currency: "INR",
    },
    benefits: [
      "Flexible Schedule",
      "Performance Bonus",
    ],
  },
];

export const sampleDepartments = [
  "Styling",
  "Haircut",
  "Color Specialist",
  "Beard Specialist",
  "Keratin Specialist",
  "Spa",
  "Makeup",
  "Customer Success",
  "Management",
  "HR",
  "Finance",
  "IT",
];

export const sampleLocations = [
  "Mumbai",
  "Delhi",
  "Bangalore",
  "Pune",
  "Hyderabad",
  "Chennai",
  "Kolkata",
  "Remote",
];

export const sampleEmploymentTypes = [
  "Full Time",
  "Part Time",
  "Contract",
  "Freelance",
  "Internship",
];

export const sampleJobStatuses = [
  "Open",
  "Closed",
  "Draft",
  "On Hold",
];

export const sampleBenefits = [
  "Health Insurance",
  "Provident Fund",
  "Performance Bonus",
  "Training & Development",
  "Flexible Schedule",
  "Paid Time Off",
  "Employee Discount",
  "Gym Membership",
  "Meal Allowance",
  "Transportation Allowance",
];

