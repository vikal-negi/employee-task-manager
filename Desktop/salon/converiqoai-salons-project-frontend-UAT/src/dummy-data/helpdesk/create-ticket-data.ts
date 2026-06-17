// Dummy data for Helpdesk Create Ticket sub-module
// This file can be easily deleted when no longer needed

export interface TicketCategory {
  id: string;
  name: string;
  description: string;
  icon?: string;
  subcategories?: {
    id: string;
    name: string;
  }[];
}

export interface TicketPriority {
  id: string;
  name: string;
  color: string;
  sla_hours: number;
  description: string;
}

export interface TicketTemplate {
  id: string;
  name: string;
  category: string;
  title: string;
  description: string;
  priority: string;
  tags?: string[];
}

export interface TicketFormField {
  id: string;
  label: string;
  type: "text" | "textarea" | "select" | "multiselect" | "file" | "date" | "number";
  required: boolean;
  options?: string[];
  placeholder?: string;
  help_text?: string;
}

export const sampleTicketCategories: TicketCategory[] = [
  {
    id: "cat-001",
    name: "Equipment",
    description: "Issues related to salon equipment and tools",
    icon: "wrench",
    subcategories: [
      { id: "sub-001", name: "Hair Dryer" },
      { id: "sub-002", name: "Hair Straightener" },
      { id: "sub-003", name: "Scissors & Tools" },
      { id: "sub-004", name: "Spa Equipment" },
      { id: "sub-005", name: "Other Equipment" },
    ],
  },
  {
    id: "cat-002",
    name: "Customer Service",
    description: "Customer complaints, feedback, and service issues",
    icon: "users",
    subcategories: [
      { id: "sub-006", name: "Service Quality" },
      { id: "sub-007", name: "Customer Complaint" },
      { id: "sub-008", name: "Refund Request" },
      { id: "sub-009", name: "Appointment Issues" },
      { id: "sub-010", name: "Other Customer Issues" },
    ],
  },
  {
    id: "cat-003",
    name: "IT",
    description: "Software, hardware, and technical issues",
    icon: "computer",
    subcategories: [
      { id: "sub-011", name: "POS System" },
      { id: "sub-012", name: "Appointment System" },
      { id: "sub-013", name: "Network Issues" },
      { id: "sub-014", name: "Software Bug" },
      { id: "sub-015", name: "Hardware Failure" },
    ],
  },
  {
    id: "cat-004",
    name: "Procurement",
    description: "Supply requests, inventory, and vendor issues",
    icon: "shopping-cart",
    subcategories: [
      { id: "sub-016", name: "Supply Request" },
      { id: "sub-017", name: "Inventory Issue" },
      { id: "sub-018", name: "Vendor Issue" },
      { id: "sub-019", name: "Stock Alert" },
      { id: "sub-020", name: "Purchase Request" },
    ],
  },
  {
    id: "cat-005",
    name: "HR",
    description: "Human resources, payroll, and employee issues",
    icon: "briefcase",
    subcategories: [
      { id: "sub-021", name: "Payroll" },
      { id: "sub-022", name: "Leave Request" },
      { id: "sub-023", name: "Training Request" },
      { id: "sub-024", name: "Employee Complaint" },
      { id: "sub-025", name: "Policy Question" },
    ],
  },
  {
    id: "cat-006",
    name: "Facilities",
    description: "Building, maintenance, and facility issues",
    icon: "building",
    subcategories: [
      { id: "sub-026", name: "Plumbing" },
      { id: "sub-027", name: "Electrical" },
      { id: "sub-028", name: "HVAC" },
      { id: "sub-029", name: "Cleaning" },
      { id: "sub-030", name: "Security" },
    ],
  },
  {
    id: "cat-007",
    name: "Other",
    description: "Other issues not covered above",
    icon: "more-horizontal",
  },
];

export const sampleTicketPriorities: TicketPriority[] = [
  {
    id: "priority-001",
    name: "Low",
    color: "#10B981",
    sla_hours: 72,
    description: "Non-urgent issues that can be addressed within 3 business days",
  },
  {
    id: "priority-002",
    name: "Medium",
    color: "#F59E0B",
    sla_hours: 24,
    description: "Moderate priority issues that should be addressed within 24 hours",
  },
  {
    id: "priority-003",
    name: "High",
    color: "#EF4444",
    sla_hours: 8,
    description: "High priority issues requiring attention within 8 hours",
  },
  {
    id: "priority-004",
    name: "Urgent",
    color: "#DC2626",
    sla_hours: 2,
    description: "Critical issues requiring immediate attention within 2 hours",
  },
];

export const sampleTicketTemplates: TicketTemplate[] = [
  {
    id: "template-001",
    name: "Equipment Malfunction",
    category: "Equipment",
    title: "Equipment Not Working - {{equipment_name}}",
    description: "The {{equipment_name}} at {{location}} is not working properly. Issue: {{issue_description}}. This is affecting our ability to serve customers.",
    priority: "High",
    tags: ["equipment", "urgent"],
  },
  {
    id: "template-002",
    name: "Supply Request",
    category: "Procurement",
    title: "Supply Request - {{item_name}}",
    description: "We need to order {{item_name}}. Current stock: {{current_stock}}. Required quantity: {{quantity}}. Urgency: {{urgency}}.",
    priority: "Medium",
    tags: ["procurement", "supplies"],
  },
  {
    id: "template-003",
    name: "Customer Complaint",
    category: "Customer Service",
    title: "Customer Complaint - {{customer_name}}",
    description: "Customer {{customer_name}} ({{customer_phone}}) has raised a complaint regarding {{issue_type}}. Details: {{complaint_details}}. Action required: {{action_required}}.",
    priority: "High",
    tags: ["customer", "complaint"],
  },
  {
    id: "template-004",
    name: "Software Bug",
    category: "IT",
    title: "Software Issue - {{system_name}}",
    description: "Issue in {{system_name}}: {{bug_description}}. Steps to reproduce: {{steps}}. Expected behavior: {{expected}}. Actual behavior: {{actual}}. This affects: {{affected_users}}.",
    priority: "Urgent",
    tags: ["software", "bug", "it"],
  },
  {
    id: "template-005",
    name: "Training Request",
    category: "HR",
    title: "Training Request - {{training_topic}}",
    description: "Request for training on {{training_topic}}. Requested by: {{employee_name}}. Department: {{department}}. Preferred date: {{preferred_date}}. Number of participants: {{participants}}.",
    priority: "Low",
    tags: ["training", "hr"],
  },
];

export const sampleTicketFormFields: TicketFormField[] = [
  {
    id: "field-001",
    label: "Title",
    type: "text",
    required: true,
    placeholder: "Brief description of the issue",
    help_text: "Provide a clear, concise title for your ticket",
  },
  {
    id: "field-002",
    label: "Description",
    type: "textarea",
    required: true,
    placeholder: "Detailed description of the issue...",
    help_text: "Include all relevant details, steps to reproduce (if applicable), and impact",
  },
  {
    id: "field-003",
    label: "Category",
    type: "select",
    required: true,
    options: ["Equipment", "Customer Service", "IT", "Procurement", "HR", "Facilities", "Other"],
    help_text: "Select the category that best matches your issue",
  },
  {
    id: "field-004",
    label: "Priority",
    type: "select",
    required: true,
    options: ["Low", "Medium", "High", "Urgent"],
    help_text: "Select the priority level based on urgency and impact",
  },
  {
    id: "field-005",
    label: "Attachments",
    type: "file",
    required: false,
    help_text: "Upload screenshots, photos, or documents related to the issue (max 10MB per file)",
  },
  {
    id: "field-006",
    label: "Tags",
    type: "multiselect",
    required: false,
    options: ["urgent", "equipment", "customer", "software", "procurement", "training", "facilities"],
    help_text: "Add tags to help categorize and search for this ticket",
  },
  {
    id: "field-007",
    label: "Due Date",
    type: "date",
    required: false,
    help_text: "Optional: Set a preferred resolution date",
  },
];

export const sampleAssignedTeams = [
  { id: "team-001", name: "Maintenance Team", category: "Equipment" },
  { id: "team-002", name: "IT Support", category: "IT" },
  { id: "team-003", name: "Procurement Team", category: "Procurement" },
  { id: "team-004", name: "HR Department", category: "HR" },
  { id: "team-005", name: "Customer Service", category: "Customer Service" },
  { id: "team-006", name: "Facilities Management", category: "Facilities" },
];

export const sampleTicketTags = [
  "urgent",
  "equipment",
  "customer",
  "software",
  "procurement",
  "training",
  "facilities",
  "billing",
  "appointment",
  "inventory",
  "network",
  "hardware",
  "payroll",
  "leave",
  "refund",
];

