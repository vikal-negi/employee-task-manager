// Dummy data for Customer module
// This file can be easily deleted when no longer needed

export interface Customer {
  id: string;
  customer_id: string;
  full_name: string;
  email: string;
  phone: string;
  company?: string;
  industry?: string;
  status?: string;
  account_manager?: string;
  country?: string;
  projects?: number;
  appointment_count?: number;
  mrr?: number;
  last_order: string | null;
  tier?: string;
  created_at: string;
  last_contact?: string;
  appointment?: {
    date: string;
    time: string;
    status: string;
    notes?: string;
  };
}

export interface Appointment {
  id: string;
  date: string;
  time: string;
  status: string;
  service_name: string;
  service_id?: string;
  reason?: string;
  notes?: string;
  created_at: string;
  source: string;
  display_name: string;
}

export interface Service {
  id: string;
  name: string;
}

export const sampleCustomers: Customer[] = [
  {
    id: "1",
    customer_id: "CUST001",
    full_name: "Arjun Malhotra",
    email: "arjun.malhotra@example.com",
    phone: "+91 98765 11111",
    company: "Tech Solutions Pvt Ltd",
    industry: "Technology",
    status: "Active",
    account_manager: "Priya Sharma",
    country: "India",
    projects: 5,
    appointment_count: 12,
    mrr: 50000,
    last_order: "2025-01-15",
    tier: "Premium",
    created_at: "2024-06-15T10:00:00Z",
    last_contact: "2025-01-15",
    appointment: {
      date: "2025-01-25",
      time: "15:00",
      status: "Scheduled",
      notes: "Regular haircut and styling",
    },
  },
  {
    id: "2",
    customer_id: "CUST002",
    full_name: "Kavita Nair",
    email: "kavita.nair@example.com",
    phone: "+91 98765 22222",
    company: "Fashion House",
    industry: "Fashion",
    status: "Active",
    account_manager: "Amit Verma",
    country: "India",
    projects: 3,
    appointment_count: 8,
    mrr: 35000,
    last_order: "2025-01-10",
    tier: "Gold",
    created_at: "2024-07-20T10:00:00Z",
    last_contact: "2025-01-10",
  },
  {
    id: "3",
    customer_id: "CUST003",
    full_name: "Rahul Joshi",
    email: "rahul.joshi@example.com",
    phone: "+91 98765 33333",
    status: "Active",
    account_manager: "Neha Gupta",
    country: "India",
    projects: 1,
    appointment_count: 5,
    mrr: 15000,
    last_order: "2025-01-08",
    tier: "Silver",
    created_at: "2024-08-10T10:00:00Z",
    last_contact: "2025-01-08",
  },
  {
    id: "4",
    customer_id: "CUST004",
    full_name: "Meera Reddy",
    email: "meera.reddy@example.com",
    phone: "+91 98765 44444",
    company: "Beauty Studio",
    industry: "Beauty",
    status: "Active",
    account_manager: "Priya Sharma",
    country: "India",
    projects: 7,
    appointment_count: 20,
    mrr: 75000,
    last_order: "2025-01-12",
    tier: "Premium",
    created_at: "2024-05-05T10:00:00Z",
    last_contact: "2025-01-12",
    appointment: {
      date: "2025-01-22",
      time: "11:00",
      status: "Scheduled",
      notes: "Full grooming package",
    },
  },
  {
    id: "5",
    customer_id: "CUST005",
    full_name: "Siddharth Iyer",
    email: "siddharth.iyer@example.com",
    phone: "+91 98765 55555",
    status: "Inactive",
    account_manager: "Amit Verma",
    country: "India",
    projects: 2,
    appointment_count: 3,
    mrr: 0,
    last_order: "2024-12-20",
    tier: "Silver",
    created_at: "2024-09-15T10:00:00Z",
    last_contact: "2024-12-20",
  },
  {
    id: "6",
    customer_id: "CUST006",
    full_name: "Ishita Kapoor",
    email: "ishita.kapoor@example.com",
    phone: "+91 98765 66666",
    company: "Wellness Bay",
    industry: "Hospitality",
    status: "Active",
    account_manager: "Neha Gupta",
    country: "India",
    projects: 4,
    appointment_count: 9,
    mrr: 42000,
    last_order: "2025-01-18",
    tier: "Gold",
    created_at: "2024-10-02T10:00:00Z",
    last_contact: "2025-01-18",
  },
  {
    id: "7",
    customer_id: "CUST007",
    full_name: "Vivek Sethi",
    email: "vivek.sethi@example.com",
    phone: "+91 98765 77777",
    company: "Urban Groomers",
    industry: "Grooming",
    status: "Active",
    account_manager: "Amit Verma",
    country: "India",
    projects: 6,
    appointment_count: 14,
    mrr: 61000,
    last_order: "2025-01-21",
    tier: "Premium",
    created_at: "2024-04-18T10:00:00Z",
    last_contact: "2025-01-21",
    appointment: {
      date: "2025-02-02",
      time: "10:00",
      status: "Scheduled",
      notes: "Keratin follow-up",
    },
  },
  {
    id: "8",
    customer_id: "CUST008",
    full_name: "Zoya Khan",
    email: "zoya.khan@example.com",
    phone: "+91 98765 88888",
    company: "ZK Events",
    industry: "Events",
    status: "Prospect",
    account_manager: "Priya Sharma",
    country: "India",
    projects: 0,
    appointment_count: 2,
    mrr: 0,
    last_order: null,
    tier: "Prospect",
    created_at: "2024-11-11T10:00:00Z",
    last_contact: "2025-01-14",
  },
  {
    id: "9",
    customer_id: "CUST009",
    full_name: "Nikhil Arora",
    email: "nikhil.arora@example.com",
    phone: "+91 98765 99999",
    company: "Fitness Fuel",
    industry: "Health & Fitness",
    status: "Active",
    account_manager: "Amit Verma",
    country: "India",
    projects: 2,
    appointment_count: 6,
    mrr: 21000,
    last_order: "2025-01-05",
    tier: "Gold",
    created_at: "2024-03-22T10:00:00Z",
    last_contact: "2025-01-05",
  },
  {
    id: "10",
    customer_id: "CUST010",
    full_name: "Kabir Ahuja",
    email: "kabir.ahuja@example.com",
    phone: "+91 98766 00000",
    status: "Active",
    account_manager: "Neha Gupta",
    country: "India",
    projects: 1,
    appointment_count: 4,
    mrr: 12000,
    last_order: "2025-01-16",
    tier: "Silver",
    created_at: "2024-12-01T10:00:00Z",
    last_contact: "2025-01-16",
    appointment: {
      date: "2025-01-28",
      time: "19:00",
      status: "Scheduled",
    },
  },
];

export const sampleAppointments: Appointment[] = [
  {
    id: "1",
    date: "2025-01-25",
    time: "15:00",
    status: "Scheduled",
    service_name: "Haircut & Styling",
    service_id: "SVC001",
    notes: "Regular haircut and styling",
    created_at: "2025-01-15T10:00:00Z",
    source: "customer",
    display_name: "Arjun Malhotra",
  },
  {
    id: "2",
    date: "2025-01-22",
    time: "11:00",
    status: "Scheduled",
    service_name: "Full Grooming Package",
    service_id: "SVC002",
    notes: "Full grooming package",
    created_at: "2025-01-12T10:00:00Z",
    source: "customer",
    display_name: "Meera Reddy",
  },
  {
    id: "3",
    date: "2025-01-26",
    time: "12:30",
    status: "Scheduled",
    service_name: "Scalp Detox Therapy",
    service_id: "SVC004",
    notes: "Add essential oil boost",
    created_at: "2025-01-18T13:00:00Z",
    source: "customer",
    display_name: "Ishita Kapoor",
  },
  {
    id: "4",
    date: "2025-01-29",
    time: "10:00",
    status: "Confirmed",
    service_name: "Keratin Smoothening",
    service_id: "SVC006",
    created_at: "2025-01-19T10:30:00Z",
    source: "customer",
    display_name: "Vivek Sethi",
  },
  {
    id: "5",
    date: "2025-02-02",
    time: "09:30",
    status: "Scheduled",
    service_name: "Bridal Makeup Trial",
    service_id: "SVC007",
    created_at: "2025-01-19T12:10:00Z",
    source: "customer",
    display_name: "Zoya Khan",
  },
  {
    id: "6",
    date: "2025-01-24",
    time: "17:45",
    status: "Completed",
    service_name: "Express Hair Color",
    service_id: "SVC008",
    created_at: "2025-01-10T15:10:00Z",
    source: "social",
    display_name: "Nikhil Arora",
  },
];

export const sampleServices: Service[] = [
  { id: "SVC001", name: "Haircut & Styling" },
  { id: "SVC002", name: "Full Grooming Package" },
  { id: "SVC003", name: "Beard Trim & Shape" },
  { id: "SVC004", name: "Hair Color" },
  { id: "SVC005", name: "Hair Spa" },
  { id: "SVC006", name: "Keratin Smoothening" },
  { id: "SVC007", name: "Bridal Makeup Trial" },
  { id: "SVC008", name: "Express Hair Color" },
  { id: "SVC009", name: "Scalp Detox Therapy" },
  { id: "SVC010", name: "Luxury Grooming Package" },
];





