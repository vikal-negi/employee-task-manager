// Dummy data for Appointment module
// This file can be easily deleted when no longer needed

export interface Appointment {
  id: string;
  customer_id: string;
  customer_name: string;
  service_id: string;
  service_name: string;
  employee_id?: string;
  employee_name?: string;
  date: string;
  time: string;
  duration: number;
  status: "Scheduled" | "Confirmed" | "In Progress" | "Completed" | "Cancelled";
  notes?: string;
  created_at: string;
  source: string;
}

export interface Service {
  id: string;
  name: string;
  duration: number;
  price: number;
  category: string;
}

export interface AvailabilitySlot {
  id: string;
  start_utc: string;
  end_utc: string;
  capacity?: number;
  booked?: number;
  available?: number;
}

export const sampleAppointments: Appointment[] = [
  {
    id: "1",
    customer_id: "CUST001",
    customer_name: "Arjun Malhotra",
    service_id: "SVC001",
    service_name: "Haircut & Styling",
    employee_id: "EMP001",
    employee_name: "Priya Sharma",
    date: "2025-01-25",
    time: "15:00",
    duration: 60,
    status: "Scheduled",
    notes: "Regular haircut and styling",
    created_at: "2025-01-15T10:00:00Z",
    source: "customer",
  },
  {
    id: "2",
    customer_id: "CUST002",
    customer_name: "Kavita Nair",
    service_id: "SVC002",
    service_name: "Hair Color Treatment",
    employee_id: "EMP003",
    employee_name: "Neha Gupta",
    date: "2025-01-22",
    time: "11:00",
    duration: 120,
    status: "Confirmed",
    notes: "Full hair coloring",
    created_at: "2025-01-10T09:00:00Z",
    source: "customer",
  },
  {
    id: "3",
    customer_id: "CUST003",
    customer_name: "Rahul Joshi",
    service_id: "SVC003",
    service_name: "Beard Trim & Shape",
    employee_id: "EMP004",
    employee_name: "Rajesh Kumar",
    date: "2025-01-20",
    time: "14:00",
    duration: 30,
    status: "Scheduled",
    created_at: "2025-01-12T11:00:00Z",
    source: "customer",
  },
  {
    id: "4",
    customer_id: "CUST004",
    customer_name: "Meera Reddy",
    service_id: "SVC001",
    service_name: "Haircut & Styling",
    employee_id: "EMP001",
    employee_name: "Priya Sharma",
    date: "2025-01-18",
    time: "16:00",
    duration: 60,
    status: "Completed",
    notes: "Regular service completed",
    created_at: "2025-01-08T10:00:00Z",
    source: "customer",
  },
  {
    id: "5",
    customer_id: "CUST006",
    customer_name: "Ishita Kapoor",
    service_id: "SVC004",
    service_name: "Hair Spa Therapy",
    employee_id: "EMP006",
    employee_name: "Divya Rao",
    date: "2025-01-27",
    time: "12:30",
    duration: 90,
    status: "Scheduled",
    notes: "Hydration boost add-on",
    created_at: "2025-01-16T08:00:00Z",
    source: "custom",
  },
  {
    id: "6",
    customer_id: "CUST007",
    customer_name: "Vivek Sethi",
    service_id: "SVC006",
    service_name: "Keratin Smoothening",
    employee_id: "EMP002",
    employee_name: "Amit Verma",
    date: "2025-01-29",
    time: "10:00",
    duration: 150,
    status: "Confirmed",
    notes: "Requires post-care kit",
    created_at: "2025-01-18T07:45:00Z",
    source: "customer",
  },
  {
    id: "7",
    customer_id: "CUST008",
    customer_name: "Zoya Khan",
    service_id: "SVC007",
    service_name: "Bridal Makeup Trial",
    employee_id: "EMP009",
    employee_name: "Karishma Gill",
    date: "2025-02-02",
    time: "09:30",
    duration: 180,
    status: "In Progress",
    notes: "Need natural glam look",
    created_at: "2025-01-19T12:15:00Z",
    source: "referral",
  },
  {
    id: "8",
    customer_id: "CUST009",
    customer_name: "Nikhil Arora",
    service_id: "SVC008",
    service_name: "Express Hair Color",
    employee_id: "EMP003",
    employee_name: "Neha Gupta",
    date: "2025-01-23",
    time: "13:30",
    duration: 75,
    status: "Completed",
    created_at: "2025-01-14T15:10:00Z",
    source: "social",
  },
  {
    id: "9",
    customer_id: "CUST010",
    customer_name: "Kabir Ahuja",
    service_id: "SVC009",
    service_name: "Scalp Detox Therapy",
    employee_id: "EMP010",
    employee_name: "Meera Vyas",
    date: "2025-01-26",
    time: "17:00",
    duration: 60,
    status: "Scheduled",
    created_at: "2025-01-17T18:30:00Z",
    source: "walkin",
  },
  {
    id: "10",
    customer_id: "CUST011",
    customer_name: "Lavanya Pillai",
    service_id: "SVC010",
    service_name: "Luxury Grooming Package",
    employee_id: "EMP001",
    employee_name: "Priya Sharma",
    date: "2025-02-03",
    time: "11:00",
    duration: 210,
    status: "Scheduled",
    notes: "Include aromatherapy massage",
    created_at: "2025-01-20T09:05:00Z",
    source: "membership",
  },
];

export const sampleServices: Service[] = [
  {
    id: "SVC001",
    name: "Haircut & Styling",
    duration: 60,
    price: 500,
    category: "Hair Services",
  },
  {
    id: "SVC002",
    name: "Hair Color Treatment",
    duration: 120,
    price: 2500,
    category: "Hair Services",
  },
  {
    id: "SVC003",
    name: "Beard Trim & Shape",
    duration: 30,
    price: 300,
    category: "Beard Services",
  },
  {
    id: "SVC004",
    name: "Hair Spa",
    duration: 90,
    price: 1500,
    category: "Hair Services",
  },
  {
    id: "SVC005",
    name: "Full Grooming Package",
    duration: 120,
    price: 2000,
    category: "Package",
  },
  {
    id: "SVC006",
    name: "Keratin Smoothening",
    duration: 150,
    price: 4200,
    category: "Hair Services",
  },
  {
    id: "SVC007",
    name: "Bridal Makeup Trial",
    duration: 180,
    price: 6000,
    category: "Makeup",
  },
  {
    id: "SVC008",
    name: "Express Hair Color",
    duration: 75,
    price: 2200,
    category: "Hair Services",
  },
  {
    id: "SVC009",
    name: "Scalp Detox Therapy",
    duration: 60,
    price: 1800,
    category: "Spa",
  },
  {
    id: "SVC010",
    name: "Luxury Grooming Package",
    duration: 210,
    price: 7500,
    category: "Package",
  },
];

export const sampleAvailabilitySlots: AvailabilitySlot[] = [
  {
    id: "slot-1",
    start_utc: "2025-01-25T09:30:00Z",
    end_utc: "2025-01-25T10:30:00Z",
    capacity: 3,
    booked: 1,
    available: 2,
  },
  {
    id: "slot-2",
    start_utc: "2025-01-25T10:30:00Z",
    end_utc: "2025-01-25T11:30:00Z",
    capacity: 3,
    booked: 2,
    available: 1,
  },
  {
    id: "slot-3",
    start_utc: "2025-01-25T11:30:00Z",
    end_utc: "2025-01-25T12:30:00Z",
    capacity: 3,
    booked: 0,
    available: 3,
  },
  {
    id: "slot-4",
    start_utc: "2025-01-25T12:30:00Z",
    end_utc: "2025-01-25T13:30:00Z",
    capacity: 4,
    booked: 2,
    available: 2,
  },
  {
    id: "slot-5",
    start_utc: "2025-01-26T10:30:00Z",
    end_utc: "2025-01-26T11:30:00Z",
    capacity: 2,
    booked: 1,
    available: 1,
  },
  {
    id: "slot-6",
    start_utc: "2025-01-26T14:00:00Z",
    end_utc: "2025-01-26T15:30:00Z",
    capacity: 3,
    booked: 3,
    available: 0,
  },
  {
    id: "slot-7",
    start_utc: "2025-01-27T09:00:00Z",
    end_utc: "2025-01-27T10:30:00Z",
    capacity: 4,
    booked: 1,
    available: 3,
  },
];





