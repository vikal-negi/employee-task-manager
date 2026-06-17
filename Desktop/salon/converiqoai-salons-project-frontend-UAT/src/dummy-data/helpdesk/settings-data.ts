// Dummy data for Helpdesk Settings sub-module
// This file can be easily deleted when no longer needed

type AssignmentRules = Record<string, string>;

type CustomFieldDefinition = {
  id: string;
  name: string;
  type: "text" | "select" | "textarea";
  required: boolean;
  options?: string[];
  placeholder?: string;
};

export interface HelpdeskSettings {
  general: {
    helpdesk_name: string;
    support_email: string;
    support_phone: string;
    business_hours: {
      monday: { open: string; close: string; closed: boolean };
      tuesday: { open: string; close: string; closed: boolean };
      wednesday: { open: string; close: string; closed: boolean };
      thursday: { open: string; close: string; closed: boolean };
      friday: { open: string; close: string; closed: boolean };
      saturday: { open: string; close: string; closed: boolean };
      sunday: { open: string; close: string; closed: boolean };
    };
    timezone: string;
    language: string;
  };
  ticket_settings: {
    auto_assignment: boolean;
    assignment_rules: {
      type: "round_robin" | "least_busy" | "skill_based" | "manual";
      rules: AssignmentRules;
    };
    auto_close_days: number;
    require_customer_feedback: boolean;
    allow_public_tickets: boolean;
    ticket_prefix: string;
  };
  notifications: {
    email_notifications: boolean;
    sms_notifications: boolean;
    push_notifications: boolean;
    notify_on_new_ticket: boolean;
    notify_on_assignment: boolean;
    notify_on_resolution: boolean;
    notify_on_sla_breach: boolean;
  };
  sla_settings: {
    enabled: boolean;
    urgent_hours: number;
    high_hours: number;
    medium_hours: number;
    low_hours: number;
    business_hours_only: boolean;
  };
  custom_fields: {
    enabled: boolean;
    fields: CustomFieldDefinition[];
  };
  integrations: {
    email: {
      enabled: boolean;
      incoming_email: string;
      outgoing_email: string;
    };
    sms: {
      enabled: boolean;
      provider: string;
    };
    chat: {
      enabled: boolean;
      widget_enabled: boolean;
    };
  };
}

export const sampleHelpdeskSettings: HelpdeskSettings = {
  general: {
    helpdesk_name: "Salon Support Center",
    support_email: "support@salon.com",
    support_phone: "+91 1800-123-4567",
    business_hours: {
      monday: { open: "09:00", close: "18:00", closed: false },
      tuesday: { open: "09:00", close: "18:00", closed: false },
      wednesday: { open: "09:00", close: "18:00", closed: false },
      thursday: { open: "09:00", close: "18:00", closed: false },
      friday: { open: "09:00", close: "18:00", closed: false },
      saturday: { open: "10:00", close: "16:00", closed: false },
      sunday: { open: "10:00", close: "14:00", closed: false },
    },
    timezone: "Asia/Kolkata",
    language: "en",
  },
  ticket_settings: {
    auto_assignment: true,
    assignment_rules: {
      type: "skill_based",
      rules: {
        equipment: "Maintenance Team",
        "customer-service": "Customer Service",
        it: "IT Support",
        procurement: "Procurement Team",
        hr: "HR Department",
        facilities: "Facilities Management",
      },
    },
    auto_close_days: 7,
    require_customer_feedback: true,
    allow_public_tickets: true,
    ticket_prefix: "HD",
  },
  notifications: {
    email_notifications: true,
    sms_notifications: true,
    push_notifications: true,
    notify_on_new_ticket: true,
    notify_on_assignment: true,
    notify_on_resolution: true,
    notify_on_sla_breach: true,
  },
  sla_settings: {
    enabled: true,
    urgent_hours: 2,
    high_hours: 8,
    medium_hours: 24,
    low_hours: 72,
    business_hours_only: false,
  },
  custom_fields: {
    enabled: true,
    fields: [
      {
        id: "field-001",
        name: "Location",
        type: "select",
        required: false,
        options: ["Main Branch", "Station 1", "Station 2", "Station 3", "Spa Area"],
      },
      {
        id: "field-002",
        name: "Device/Equipment ID",
        type: "text",
        required: false,
        placeholder: "Enter device or equipment ID",
      },
      {
        id: "field-003",
        name: "Customer/Employee Name",
        type: "text",
        required: false,
        placeholder: "If applicable",
      },
    ],
  },
  integrations: {
    email: {
      enabled: true,
      incoming_email: "tickets@salon.com",
      outgoing_email: "support@salon.com",
    },
    sms: {
      enabled: true,
      provider: "Twilio",
    },
    chat: {
      enabled: true,
      widget_enabled: true,
    },
  },
};

export const sampleCustomizationOptions = {
  ticket_form_fields: [
    { id: "title", label: "Title", required: true, editable: true },
    { id: "description", label: "Description", required: true, editable: true },
    { id: "category", label: "Category", required: true, editable: true },
    { id: "priority", label: "Priority", required: true, editable: true },
    { id: "attachments", label: "Attachments", required: false, editable: true },
    { id: "tags", label: "Tags", required: false, editable: true },
    { id: "due_date", label: "Due Date", required: false, editable: true },
  ],
  status_options: [
    { value: "Open", color: "#3B82F6", editable: true },
    { value: "In Progress", color: "#F59E0B", editable: true },
    { value: "Resolved", color: "#10B981", editable: true },
    { value: "Closed", color: "#6B7280", editable: true },
    { value: "Waiting", color: "#8B5CF6", editable: true },
    { value: "Pending", color: "#EF4444", editable: true },
  ],
  priority_options: [
    { value: "Low", color: "#10B981", editable: true },
    { value: "Medium", color: "#F59E0B", editable: true },
    { value: "High", color: "#EF4444", editable: true },
    { value: "Urgent", color: "#DC2626", editable: true },
  ],
  category_options: [
    { value: "Equipment", icon: "wrench", editable: true },
    { value: "Customer Service", icon: "users", editable: true },
    { value: "IT", icon: "computer", editable: true },
    { value: "Procurement", icon: "shopping-cart", editable: true },
    { value: "HR", icon: "briefcase", editable: true },
    { value: "Facilities", icon: "building", editable: true },
    { value: "Other", icon: "more-horizontal", editable: true },
  ],
};

export const sampleEmailTemplates = [
  {
    id: "template-001",
    name: "Ticket Created Confirmation",
    subject: "Ticket #{{ticket_number}} - {{ticket_title}}",
    body: `Hi {{customer_name}},

Thank you for contacting us. We've created a ticket for your request:

Ticket Number: {{ticket_number}}
Title: {{ticket_title}}
Priority: {{priority}}
Status: {{status}}

We'll get back to you soon.

Best regards,
{{helpdesk_name}}`,
  },
  {
    id: "template-002",
    name: "Ticket Assigned",
    subject: "Your ticket has been assigned - #{{ticket_number}}",
    body: `Hi {{customer_name}},

Your ticket #{{ticket_number}} has been assigned to {{assigned_to}}.

We'll keep you updated on the progress.

Best regards,
{{helpdesk_name}}`,
  },
  {
    id: "template-003",
    name: "Ticket Resolved",
    subject: "Ticket #{{ticket_number}} has been resolved",
    body: `Hi {{customer_name}},

Great news! Your ticket #{{ticket_number}} has been resolved.

Resolution: {{resolution}}

Please let us know if you need any further assistance.

Best regards,
{{helpdesk_name}}`,
  },
  {
    id: "template-004",
    name: "SLA Breach Warning",
    subject: "Urgent: Ticket #{{ticket_number}} approaching SLA deadline",
    body: `Hi {{assigned_to}},

Ticket #{{ticket_number}} is approaching its SLA deadline.

Ticket: {{ticket_title}}
Priority: {{priority}}
SLA Deadline: {{sla_deadline}}
Time Remaining: {{time_remaining}}

Please take immediate action.

Best regards,
{{helpdesk_name}}`,
  },
];

