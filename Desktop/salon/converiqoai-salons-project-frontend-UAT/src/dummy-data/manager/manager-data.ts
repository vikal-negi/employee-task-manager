// Dummy data for Manager module
// This file can be easily deleted when no longer needed

export interface ManagerEmployee {
  id: string;
  emp_id: string;
  full_name: string;
  email: string;
  phone: string;
  department: string;
  position: string;
  join_date: string;
  status: "Active" | "On Leave" | "Terminated";
  manager: string;
  performance_rating: number;
  attendance_percentage: number;
  projects: string[];
  skills: string[];
}

export interface ManagerTeam {
  manager_id: string;
  manager_name: string;
  department: string;
  team_members: ManagerEmployee[];
  team_size: number;
  average_performance: number;
  team_attendance: number;
}

export const sampleManagerEmployees: ManagerEmployee[] = [
  {
    id: "mgr-emp-001",
    emp_id: "EMP001",
    full_name: "Priya Sharma",
    email: "priya.sharma@salon.com",
    phone: "+91 98765 11111",
    department: "Styling",
    position: "Senior Hair Stylist",
    join_date: "2023-01-15",
    status: "Active",
    manager: "Department Manager",
    performance_rating: 4.8,
    attendance_percentage: 90.9,
    projects: ["Premium Services", "Customer Retention"],
    skills: ["Hair Cutting", "Styling", "Coloring"],
  },
  {
    id: "mgr-emp-002",
    emp_id: "EMP002",
    full_name: "Amit Verma",
    email: "amit.verma@salon.com",
    phone: "+91 98765 22222",
    department: "Haircut",
    position: "Hair Stylist",
    join_date: "2023-02-20",
    status: "Active",
    manager: "Department Manager",
    performance_rating: 4.9,
    attendance_percentage: 95.5,
    projects: ["Quality Improvement"],
    skills: ["Hair Cutting", "Styling"],
  },
];

export const sampleManagerTeams: ManagerTeam[] = [
  {
    manager_id: "MGR001",
    manager_name: "Department Manager",
    department: "Styling",
    team_members: sampleManagerEmployees.filter((e) => e.department === "Styling"),
    team_size: 12,
    average_performance: 4.6,
    team_attendance: 91.2,
  },
];

