// Dummy data for Employee module
// This file can be easily deleted when no longer needed

export interface Employee {
  id: number;
  emp_id: string;
  full_name: string;
  email: string;
  phone: string;
  department: string;
  created_at: string;
  appointment_count?: number;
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
  employee_name: string;
  employee_email: string;
  message?: string;
  created_at: string;
  source?: string;
}

export const sampleEmployees: Employee[] = [
  {
    id: 1,
    emp_id: "EMP001",
    full_name: "Priya Sharma",
    email: "priya.sharma@salon.com",
    phone: "+91 98765 11111",
    department: "Styling",
    created_at: "2024-01-15T10:00:00Z",
    appointment_count: 45,
    appointment: {
      date: "2025-01-20",
      time: "14:00",
      status: "Scheduled",
      notes: "Regular client",
    },
  },
  {
    id: 2,
    emp_id: "EMP002",
    full_name: "Amit Verma",
    email: "amit.verma@salon.com",
    phone: "+91 98765 22222",
    department: "Haircut",
    created_at: "2024-01-16T10:00:00Z",
    appointment_count: 38,
  },
  {
    id: 3,
    emp_id: "EMP003",
    full_name: "Neha Gupta",
    email: "neha.gupta@salon.com",
    phone: "+91 98765 33333",
    department: "Color Specialist",
    created_at: "2024-01-17T10:00:00Z",
    appointment_count: 52,
    appointment: {
      date: "2025-01-18",
      time: "16:00",
      status: "Scheduled",
      notes: "Color treatment",
    },
  },
  {
    id: 4,
    emp_id: "EMP004",
    full_name: "Rajesh Kumar",
    email: "rajesh.kumar@salon.com",
    phone: "+91 98765 44444",
    department: "Beard Specialist",
    created_at: "2024-01-18T10:00:00Z",
    appointment_count: 30,
  },
  {
    id: 5,
    emp_id: "EMP005",
    full_name: "Sneha Patel",
    email: "sneha.patel@salon.com",
    phone: "+91 98765 55555",
    department: "Spa",
    created_at: "2024-01-19T10:00:00Z",
    appointment_count: 25,
  },
  {
    id: 6,
    emp_id: "EMP006",
    full_name: "Divya Rao",
    email: "divya.rao@salon.com",
    phone: "+91 98765 66666",
    department: "Spa",
    created_at: "2024-01-20T10:00:00Z",
    appointment_count: 28,
  },
  {
    id: 7,
    emp_id: "EMP007",
    full_name: "Karishma Gill",
    email: "karishma.gill@salon.com",
    phone: "+91 98765 77777",
    department: "Makeup",
    created_at: "2024-01-21T10:00:00Z",
    appointment_count: 33,
    appointment: {
      date: "2025-01-30",
      time: "09:00",
      status: "Scheduled",
      notes: "Destination wedding trial",
    },
  },
  {
    id: 8,
    emp_id: "EMP008",
    full_name: "Meera Vyas",
    email: "meera.vyas@salon.com",
    phone: "+91 98765 88888",
    department: "Customer Success",
    created_at: "2024-01-22T10:00:00Z",
    appointment_count: 18,
  },
  {
    id: 9,
    emp_id: "EMP009",
    full_name: "Rohan Iqbal",
    email: "rohan.iqbal@salon.com",
    phone: "+91 98765 99990",
    department: "Barbering",
    created_at: "2024-01-23T10:00:00Z",
    appointment_count: 40,
  },
  {
    id: 10,
    emp_id: "EMP010",
    full_name: "Ayesha D'souza",
    email: "ayesha.dsouza@salon.com",
    phone: "+91 98765 00001",
    department: "Keratin Specialist",
    created_at: "2024-01-24T10:00:00Z",
    appointment_count: 36,
  },
];

export const sampleEmployeeAppointments: Appointment[] = [
  {
    id: "1",
    date: "2025-01-20",
    time: "14:00",
    status: "Scheduled",
    service_name: "Haircut & Styling",
    employee_name: "Priya Sharma",
    employee_email: "priya.sharma@salon.com",
    message: "Regular client appointment",
    created_at: "2025-01-15T10:00:00Z",
    source: "employee",
  },
  {
    id: "2",
    date: "2025-01-18",
    time: "16:00",
    status: "Scheduled",
    service_name: "Hair Color Treatment",
    employee_name: "Neha Gupta",
    employee_email: "neha.gupta@salon.com",
    message: "Color treatment appointment",
    created_at: "2025-01-12T10:00:00Z",
    source: "employee",
  },
  {
    id: "3",
    date: "2025-01-27",
    time: "12:30",
    status: "Scheduled",
    service_name: "Spa Therapy + Massage",
    employee_name: "Divya Rao",
    employee_email: "divya.rao@salon.com",
    message: "Couple spa session",
    created_at: "2025-01-18T08:00:00Z",
    source: "employee",
  },
  {
    id: "4",
    date: "2025-01-30",
    time: "09:00",
    status: "Scheduled",
    service_name: "Bridal Makeup Trial",
    employee_name: "Karishma Gill",
    employee_email: "karishma.gill@salon.com",
    created_at: "2025-01-19T09:30:00Z",
    source: "employee",
  },
  {
    id: "5",
    date: "2025-01-24",
    time: "18:00",
    status: "Completed",
    service_name: "Deluxe Beard Sculpt",
    employee_name: "Rohan Iqbal",
    employee_email: "rohan.iqbal@salon.com",
    message: "Walk-in VIP client",
    created_at: "2025-01-17T17:25:00Z",
    source: "walkin",
  },
];





