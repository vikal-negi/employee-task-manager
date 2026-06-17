// Dummy data for Contacts module
// This file can be easily deleted when no longer needed

export interface Contact {
  id: string;
  name: string;
  email?: string;
  phone: string;
  company?: string;
  designation?: string;
  category: "Customer" | "Vendor" | "Partner" | "Employee" | "Other";
  tags?: string[];
  notes?: string;
  created_at: string;
  updated_at: string;
  last_contacted?: string;
  address?: {
    street?: string;
    city?: string;
    state?: string;
    zip?: string;
    country?: string;
  };
  social_media?: {
    linkedin?: string;
    facebook?: string;
    instagram?: string;
  };
}

export const sampleContacts: Contact[] = [
  {
    id: "contact-001",
    name: "Rajesh Kumar",
    email: "rajesh.kumar@example.com",
    phone: "+91 98765 43210",
    company: "Kumar Enterprises",
    designation: "CEO",
    category: "Customer",
    tags: ["premium", "corporate", "vip"],
    notes: "Regular customer. Prefers Priya Sharma for styling.",
    created_at: "2024-06-15T10:00:00Z",
    updated_at: "2025-01-20T14:00:00Z",
    last_contacted: "2025-01-20T14:00:00Z",
    address: {
      street: "123 Business Park",
      city: "Mumbai",
      state: "Maharashtra",
      zip: "400001",
      country: "India",
    },
    social_media: {
      linkedin: "linkedin.com/in/rajeshkumar",
    },
  },
  {
    id: "contact-002",
    name: "Sneha Patel",
    email: "sneha.patel@example.com",
    phone: "+91 98765 43211",
    company: "Patel Beauty Salon",
    designation: "Owner",
    category: "Partner",
    tags: ["partner", "bulk-booking"],
    notes: "Partner salon. Regular bulk bookings.",
    created_at: "2024-07-20T11:00:00Z",
    updated_at: "2025-01-19T16:00:00Z",
    last_contacted: "2025-01-19T16:00:00Z",
  },
  {
    id: "contact-003",
    name: "John Smith",
    email: "john@glowsupply.com",
    phone: "+1 234-567-8900",
    company: "GlowSupply Co.",
    designation: "Sales Manager",
    category: "Vendor",
    tags: ["vendor", "products"],
    notes: "Primary vendor for hair products.",
    created_at: "2024-05-10T09:00:00Z",
    updated_at: "2025-01-18T10:00:00Z",
    last_contacted: "2025-01-18T10:00:00Z",
  },
  {
    id: "contact-004",
    name: "Vikram Singh",
    email: "vikram.singh@example.com",
    phone: "+91 98765 43212",
    category: "Customer",
    tags: ["regular", "membership"],
    notes: "Monthly membership holder.",
    created_at: "2024-08-15T14:00:00Z",
    updated_at: "2025-01-17T11:00:00Z",
    last_contacted: "2025-01-17T11:00:00Z",
  },
  {
    id: "contact-005",
    name: "Anjali Desai",
    email: "anjali.desai@example.com",
    phone: "+91 98765 43213",
    company: "Desai Group",
    designation: "HR Manager",
    category: "Customer",
    tags: ["corporate", "high-value"],
    notes: "Corporate package customer. 20+ employees.",
    created_at: "2024-09-20T10:00:00Z",
    updated_at: "2025-01-16T15:00:00Z",
    last_contacted: "2025-01-16T15:00:00Z",
  },
];

export const sampleContactCategories = [
  "Customer",
  "Vendor",
  "Partner",
  "Employee",
  "Other",
];

export const sampleContactTags = [
  "premium",
  "corporate",
  "vip",
  "partner",
  "bulk-booking",
  "vendor",
  "products",
  "regular",
  "membership",
  "high-value",
  "hot-lead",
  "follow-up",
];

