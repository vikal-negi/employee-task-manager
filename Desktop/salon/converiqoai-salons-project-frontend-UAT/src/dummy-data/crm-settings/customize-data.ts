// Dummy data for CRM Settings Customize sub-module
// This file can be easily deleted when no longer needed

export interface PipelineStage {
  id: string;
  name: string;
  order: number;
  color: string;
  probability: number;
  is_default: boolean;
}

export interface CustomField {
  id: string;
  name: string;
  type: "text" | "number" | "email" | "phone" | "date" | "select" | "multiselect" | "textarea";
  required: boolean;
  options?: string[];
  placeholder?: string;
  order: number;
}

export interface AutomationRule {
  id: string;
  name: string;
  trigger: string;
  conditions: {
    field: string;
    operator: "equals" | "contains" | "greater_than" | "less_than" | "is_empty";
    value: string;
  }[];
  actions: {
    type: "assign_agent" | "change_stage" | "send_email" | "add_tag" | "set_score";
    value: string;
  }[];
  active: boolean;
}

export interface EmailTemplate {
  id: string;
  name: string;
  subject: string;
  body: string;
  type: "welcome" | "follow_up" | "conversion" | "nurture" | "custom";
  variables: string[];
}

export const samplePipelineStages: PipelineStage[] = [
  {
    id: "stage-001",
    name: "New Lead",
    order: 1,
    color: "#3B82F6",
    probability: 10,
    is_default: true,
  },
  {
    id: "stage-002",
    name: "Contacted",
    order: 2,
    color: "#8B5CF6",
    probability: 25,
    is_default: true,
  },
  {
    id: "stage-003",
    name: "Qualified",
    order: 3,
    color: "#F59E0B",
    probability: 50,
    is_default: true,
  },
  {
    id: "stage-004",
    name: "Proposal Sent",
    order: 4,
    color: "#10B981",
    probability: 75,
    is_default: true,
  },
  {
    id: "stage-005",
    name: "Negotiation",
    order: 5,
    color: "#EF4444",
    probability: 85,
    is_default: false,
  },
  {
    id: "stage-006",
    name: "Converted",
    order: 6,
    color: "#059669",
    probability: 100,
    is_default: true,
  },
  {
    id: "stage-007",
    name: "Lost",
    order: 7,
    color: "#6B7280",
    probability: 0,
    is_default: true,
  },
];

export const sampleCustomFields: CustomField[] = [
  {
    id: "field-001",
    name: "Company Size",
    type: "select",
    required: false,
    options: ["1-10", "11-50", "51-200", "201-500", "500+"],
    order: 1,
  },
  {
    id: "field-002",
    name: "Budget Range",
    type: "select",
    required: false,
    options: ["Under ₹10K", "₹10K - ₹50K", "₹50K - ₹1L", "₹1L - ₹5L", "Above ₹5L"],
    order: 2,
  },
  {
    id: "field-003",
    name: "Preferred Contact Method",
    type: "select",
    required: false,
    options: ["Email", "Phone", "WhatsApp", "In-Person"],
    order: 3,
  },
  {
    id: "field-004",
    name: "Event Date",
    type: "date",
    required: false,
    order: 4,
  },
  {
    id: "field-005",
    name: "Special Requirements",
    type: "textarea",
    required: false,
    placeholder: "Any special requirements or notes...",
    order: 5,
  },
  {
    id: "field-006",
    name: "Referral Source",
    type: "select",
    required: false,
    options: ["Google", "Facebook", "Instagram", "Referral", "Walk-in", "Other"],
    order: 6,
  },
  {
    id: "field-007",
    name: "Industry",
    type: "select",
    required: false,
    options: ["IT", "Finance", "Healthcare", "Retail", "Education", "Other"],
    order: 7,
  },
];

export const sampleAutomationRules: AutomationRule[] = [
  {
    id: "rule-001",
    name: "Auto-assign High Score Leads",
    trigger: "lead_created",
    conditions: [
      {
        field: "score",
        operator: "greater_than",
        value: "80",
      },
    ],
    actions: [
      {
        type: "assign_agent",
        value: "agent-001",
      },
      {
        type: "add_tag",
        value: "hot-lead",
      },
      {
        type: "send_email",
        value: "template-welcome-high-value",
      },
    ],
    active: true,
  },
  {
    id: "rule-002",
    name: "Follow-up After 24 Hours",
    trigger: "lead_stage_changed",
    conditions: [
      {
        field: "stage",
        operator: "equals",
        value: "Contacted",
      },
    ],
    actions: [
      {
        type: "send_email",
        value: "template-follow-up-24h",
      },
    ],
    active: true,
  },
  {
    id: "rule-003",
    name: "Move to Lost After 30 Days",
    trigger: "days_since_update",
    conditions: [
      {
        field: "days_inactive",
        operator: "greater_than",
        value: "30",
      },
    ],
    actions: [
      {
        type: "change_stage",
        value: "Lost",
      },
    ],
    active: false,
  },
  {
    id: "rule-004",
    name: "Assign Corporate Leads",
    trigger: "lead_created",
    conditions: [
      {
        field: "company_name",
        operator: "is_empty",
        value: "false",
      },
    ],
    actions: [
      {
        type: "assign_agent",
        value: "agent-001",
      },
      {
        type: "add_tag",
        value: "corporate",
      },
      {
        type: "set_score",
        value: "+10",
      },
    ],
    active: true,
  },
  {
    id: "rule-005",
    name: "Welcome Email for New Leads",
    trigger: "lead_created",
    conditions: [],
    actions: [
      {
        type: "send_email",
        value: "template-welcome",
      },
    ],
    active: true,
  },
];

export const sampleEmailTemplates: EmailTemplate[] = [
  {
    id: "template-001",
    name: "Welcome Email",
    subject: "Welcome to {{salon_name}} - Let's Get Started!",
    body: `Hi {{lead_name}},

Thank you for your interest in {{salon_name}}! We're excited to help you look and feel your best.

Our team specializes in:
• Premium hair styling and coloring
• Professional grooming services
• Spa and wellness treatments
• Corporate packages

Would you like to schedule a consultation? We're here to answer any questions you may have.

Best regards,
{{agent_name}}
{{salon_name}}`,
    type: "welcome",
    variables: ["lead_name", "salon_name", "agent_name"],
  },
  {
    id: "template-002",
    name: "Follow-up After 24 Hours",
    subject: "Following up on your inquiry - {{salon_name}}",
    body: `Hi {{lead_name}},

I wanted to follow up on your recent inquiry about our services. I'm here to help you find the perfect solution for your needs.

Based on your interest in {{interest}}, I think you'd love our {{recommended_service}} package.

Would you like to schedule a call or visit? I'm available at your convenience.

Best regards,
{{agent_name}}
{{salon_name}}`,
    type: "follow_up",
    variables: ["lead_name", "salon_name", "interest", "recommended_service", "agent_name"],
  },
  {
    id: "template-003",
    name: "Proposal Sent",
    subject: "Your Custom Proposal - {{salon_name}}",
    body: `Hi {{lead_name}},

As discussed, I've prepared a customized proposal for your {{service_type}} needs.

The proposal includes:
• Detailed service breakdown
• Pricing information
• Timeline and scheduling options
• Terms and conditions

Please review and let me know if you have any questions. I'm here to help!

Best regards,
{{agent_name}}
{{salon_name}}`,
    type: "conversion",
    variables: ["lead_name", "salon_name", "service_type", "agent_name"],
  },
  {
    id: "template-004",
    name: "Nurture Campaign - Monthly",
    subject: "Monthly Tips & Updates from {{salon_name}}",
    body: `Hi {{lead_name}},

Hope you're doing well! Here are some grooming tips and updates from {{salon_name}}:

{{monthly_tips}}

We'd love to have you visit us soon. Book your appointment today and get 10% off your first service!

Best regards,
{{salon_name}} Team`,
    type: "nurture",
    variables: ["lead_name", "salon_name", "monthly_tips"],
  },
  {
    id: "template-005",
    name: "High-Value Lead Welcome",
    subject: "VIP Welcome - {{salon_name}}",
    body: `Hi {{lead_name}},

Thank you for your interest in our premium services! As a valued lead, we'd like to offer you:

• Complimentary consultation
• Priority scheduling
• Exclusive discounts
• Dedicated account manager

Let's schedule a call to discuss how we can best serve you.

Best regards,
{{agent_name}}
VIP Account Manager
{{salon_name}}`,
    type: "welcome",
    variables: ["lead_name", "salon_name", "agent_name"],
  },
];

export const sampleTags = [
  "hot-lead",
  "corporate",
  "premium",
  "bulk-booking",
  "referral",
  "event",
  "membership",
  "qualified",
  "high-value",
  "follow-up-needed",
  "proposal-sent",
  "negotiation",
];

export const sampleLeadSources = [
  "Website",
  "Referral",
  "Social Media",
  "Email",
  "Phone",
  "Walk-in",
  "Partner",
  "Google Ads",
  "Facebook Ads",
  "Instagram",
];

export const sampleLeadInterests = [
  "Premium Services",
  "Bulk Booking",
  "Regular Services",
  "Corporate Package",
  "Event Services",
  "Membership",
  "Bridal Services",
  "Workshops",
  "Keratin Program",
  "Corporate Wellness",
  "Spa Packages",
  "Grooming Services",
];

