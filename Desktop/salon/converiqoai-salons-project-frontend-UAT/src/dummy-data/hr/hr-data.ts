// Dummy data for HR module
// This file can be easily deleted when no longer needed

export interface HREmployee {
  id: string;
  emp_id: string;
  full_name: string;
  email: string;
  phone: string;
  department: string;
  position: string;
  join_date: string;
  status: "Active" | "On Leave" | "Terminated" | "Resigned";
  manager?: string;
  salary?: number;
  skills: string[];
  certifications?: string[];
  performance_rating?: number;
}

export interface HRDocument {
  id: string;
  employee_id: string;
  document_type: "Resume" | "ID Proof" | "Contract" | "Certificate" | "Other";
  name: string;
  upload_date: string;
  file_url: string;
  file_size: number;
}

export const sampleHREmployees: HREmployee[] = [
  {
    id: "hr-emp-001",
    emp_id: "EMP001",
    full_name: "Priya Sharma",
    email: "priya.sharma@salon.com",
    phone: "+91 98765 11111",
    department: "Styling",
    position: "Senior Hair Stylist",
    join_date: "2023-01-15",
    status: "Active",
    manager: "Manager",
    salary: 45000,
    skills: ["Hair Cutting", "Styling", "Coloring", "Customer Service"],
    certifications: ["Hair Styling Certification", "Color Specialist"],
    performance_rating: 4.8,
  },
  {
    id: "hr-emp-002",
    emp_id: "EMP002",
    full_name: "Amit Verma",
    email: "amit.verma@salon.com",
    phone: "+91 98765 22222",
    department: "Haircut",
    position: "Hair Stylist",
    join_date: "2023-02-20",
    status: "Active",
    manager: "Manager",
    salary: 40000,
    skills: ["Hair Cutting", "Styling", "Advanced Techniques"],
    certifications: ["Hair Styling Certification"],
    performance_rating: 4.9,
  },
  {
    id: "hr-emp-003",
    emp_id: "EMP003",
    full_name: "Neha Gupta",
    email: "neha.gupta@salon.com",
    phone: "+91 98765 33333",
    department: "Color Specialist",
    position: "Color Specialist",
    join_date: "2023-03-10",
    status: "Active",
    manager: "Manager",
    salary: 42000,
    skills: ["Hair Coloring", "Color Theory", "Bleaching"],
    certifications: ["Color Specialist Certification"],
    performance_rating: 4.7,
  },
];

export const sampleHRDocuments: HRDocument[] = [
  {
    id: "doc-001",
    employee_id: "EMP001",
    document_type: "Resume",
    name: "Priya_Sharma_Resume.pdf",
    upload_date: "2023-01-15",
    file_url: "/documents/emp001/resume.pdf",
    file_size: 245678,
  },
  {
    id: "doc-002",
    employee_id: "EMP001",
    document_type: "ID Proof",
    name: "Priya_Sharma_Aadhar.pdf",
    upload_date: "2023-01-15",
    file_url: "/documents/emp001/aadhar.pdf",
    file_size: 189234,
  },
  {
    id: "doc-003",
    employee_id: "EMP001",
    document_type: "Contract",
    name: "Employment_Contract_EMP001.pdf",
    upload_date: "2023-01-15",
    file_url: "/documents/emp001/contract.pdf",
    file_size: 345678,
  },
];

