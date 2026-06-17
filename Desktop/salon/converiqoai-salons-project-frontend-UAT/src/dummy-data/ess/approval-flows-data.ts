// Dummy data for ESS Approval Flows sub-module
// This file can be easily deleted when no longer needed

export interface ApprovalRequest {
  id: string;
  employee_id: string;
  employee_name: string;
  request_type: "Leave" | "Expense" | "Attendance" | "Finance" | "Asset";
  title: string;
  description: string;
  status: "Pending" | "Approved" | "Rejected" | "In Review";
  current_approver?: string;
  approvers: {
    approver_id: string;
    approver_name: string;
    approver_role: string;
    status: "Pending" | "Approved" | "Rejected";
    approved_at?: string;
    comments?: string;
  }[];
  created_at: string;
  updated_at: string;
  amount?: number;
  start_date?: string;
  end_date?: string;
  days?: number;
}

export interface ApprovalFlow {
  id: string;
  name: string;
  request_type: string;
  approvers: {
    level: number;
    approver_role: string;
    approver_id?: string;
    is_required: boolean;
  }[];
  auto_approve_after_days?: number;
  active: boolean;
}

export const sampleApprovalRequests: ApprovalRequest[] = [
  {
    id: "approval-001",
    employee_id: "EMP001",
    employee_name: "Priya Sharma",
    request_type: "Leave",
    title: "Casual Leave - 2 days",
    description: "Family function on January 25-26",
    status: "Pending",
    current_approver: "Manager",
    approvers: [
      {
        approver_id: "MGR001",
        approver_name: "Manager",
        approver_role: "Department Manager",
        status: "Pending",
      },
      {
        approver_id: "HR001",
        approver_name: "HR Manager",
        approver_role: "HR Manager",
        status: "Pending",
      },
    ],
    created_at: "2025-01-20T10:00:00Z",
    updated_at: "2025-01-20T10:00:00Z",
    start_date: "2025-01-25",
    end_date: "2025-01-26",
    days: 2,
  },
  {
    id: "approval-002",
    employee_id: "EMP002",
    employee_name: "Amit Verma",
    request_type: "Expense",
    title: "Travel Expense - Client Meeting",
    description: "Travel expenses for client meeting in Delhi",
    status: "Approved",
    approvers: [
      {
        approver_id: "MGR001",
        approver_name: "Manager",
        approver_role: "Department Manager",
        status: "Approved",
        approved_at: "2025-01-19T14:00:00Z",
        comments: "Approved. Please submit receipts.",
      },
      {
        approver_id: "FIN001",
        approver_name: "Finance Manager",
        approver_role: "Finance Manager",
        status: "Approved",
        approved_at: "2025-01-19T16:00:00Z",
      },
    ],
    created_at: "2025-01-19T10:00:00Z",
    updated_at: "2025-01-19T16:00:00Z",
    amount: 8500,
  },
  {
    id: "approval-003",
    employee_id: "EMP003",
    employee_name: "Neha Gupta",
    request_type: "Leave",
    title: "Earned Leave - 5 days",
    description: "Vacation from February 1-5",
    status: "In Review",
    current_approver: "HR Manager",
    approvers: [
      {
        approver_id: "MGR001",
        approver_name: "Manager",
        approver_role: "Department Manager",
        status: "Approved",
        approved_at: "2025-01-19T15:00:00Z",
        comments: "Approved. Have a great vacation!",
      },
      {
        approver_id: "HR001",
        approver_name: "HR Manager",
        approver_role: "HR Manager",
        status: "Pending",
      },
    ],
    created_at: "2025-01-19T14:00:00Z",
    updated_at: "2025-01-19T15:00:00Z",
    start_date: "2025-02-01",
    end_date: "2025-02-05",
    days: 5,
  },
  {
    id: "approval-004",
    employee_id: "EMP004",
    employee_name: "Rajesh Kumar",
    request_type: "Attendance",
    title: "Comp-off Request",
    description: "Worked on Sunday, January 19th for keratin workshop",
    status: "Approved",
    approvers: [
      {
        approver_id: "MGR001",
        approver_name: "Manager",
        approver_role: "Department Manager",
        status: "Approved",
        approved_at: "2025-01-20T11:00:00Z",
      },
      {
        approver_id: "HR001",
        approver_name: "HR Manager",
        approver_role: "HR Manager",
        status: "Approved",
        approved_at: "2025-01-20T12:00:00Z",
        comments: "Comp-off granted for Sunday work.",
      },
    ],
    created_at: "2025-01-20T10:00:00Z",
    updated_at: "2025-01-20T12:00:00Z",
  },
  {
    id: "approval-005",
    employee_id: "EMP005",
    employee_name: "Sneha Patel",
    request_type: "Expense",
    title: "Training Course Fee",
    description: "Advanced spa therapy certification course",
    status: "Rejected",
    approvers: [
      {
        approver_id: "MGR001",
        approver_name: "Manager",
        approver_role: "Department Manager",
        status: "Rejected",
        approved_at: "2025-01-18T16:00:00Z",
        comments: "Budget constraints. Can be considered in next quarter.",
      },
    ],
    created_at: "2025-01-18T10:00:00Z",
    updated_at: "2025-01-18T16:00:00Z",
    amount: 15000,
  },
  {
    id: "approval-006",
    employee_id: "EMP006",
    employee_name: "Divya Rao",
    request_type: "Finance",
    title: "Salary Advance Request",
    description: "Requesting advance salary for medical emergency",
    status: "Pending",
    current_approver: "Finance Manager",
    approvers: [
      {
        approver_id: "MGR001",
        approver_name: "Manager",
        approver_role: "Department Manager",
        status: "Approved",
        approved_at: "2025-01-20T09:00:00Z",
        comments: "Approved. Medical emergency verified.",
      },
      {
        approver_id: "FIN001",
        approver_name: "Finance Manager",
        approver_role: "Finance Manager",
        status: "Pending",
      },
    ],
    created_at: "2025-01-20T08:00:00Z",
    updated_at: "2025-01-20T09:00:00Z",
    amount: 25000,
  },
];

export const sampleApprovalFlows: ApprovalFlow[] = [
  {
    id: "flow-001",
    name: "Leave Approval Flow",
    request_type: "Leave",
    approvers: [
      {
        level: 1,
        approver_role: "Department Manager",
        is_required: true,
      },
      {
        level: 2,
        approver_role: "HR Manager",
        is_required: true,
      },
    ],
    auto_approve_after_days: 3,
    active: true,
  },
  {
    id: "flow-002",
    name: "Expense Approval Flow",
    request_type: "Expense",
    approvers: [
      {
        level: 1,
        approver_role: "Department Manager",
        is_required: true,
      },
      {
        level: 2,
        approver_role: "Finance Manager",
        is_required: true,
      },
    ],
    active: true,
  },
  {
    id: "flow-003",
    name: "High Value Expense Flow",
    request_type: "Expense",
    approvers: [
      {
        level: 1,
        approver_role: "Department Manager",
        is_required: true,
      },
      {
        level: 2,
        approver_role: "Finance Manager",
        is_required: true,
      },
      {
        level: 3,
        approver_role: "CEO",
        is_required: true,
      },
    ],
    active: true,
  },
  {
    id: "flow-004",
    name: "Attendance Correction Flow",
    request_type: "Attendance",
    approvers: [
      {
        level: 1,
        approver_role: "Department Manager",
        is_required: true,
      },
      {
        level: 2,
        approver_role: "HR Manager",
        is_required: true,
      },
    ],
    active: true,
  },
];

export const sampleApprovers = [
  { id: "MGR001", name: "Manager", role: "Department Manager", department: "All" },
  { id: "HR001", name: "HR Manager", role: "HR Manager", department: "HR" },
  { id: "FIN001", name: "Finance Manager", role: "Finance Manager", department: "Finance" },
  { id: "CEO001", name: "CEO", role: "CEO", department: "All" },
];

export const samplePendingApprovals = [
  {
    id: "approval-001",
    employee_name: "Priya Sharma",
    request_type: "Leave",
    title: "Casual Leave - 2 days",
    days: 2,
    created_at: "2025-01-20T10:00:00Z",
    priority: "Medium",
  },
  {
    id: "approval-003",
    employee_name: "Neha Gupta",
    request_type: "Leave",
    title: "Earned Leave - 5 days",
    days: 5,
    created_at: "2025-01-19T14:00:00Z",
    priority: "Medium",
  },
  {
    id: "approval-006",
    employee_name: "Divya Rao",
    request_type: "Finance",
    title: "Salary Advance Request",
    amount: 25000,
    created_at: "2025-01-20T08:00:00Z",
    priority: "High",
  },
];

