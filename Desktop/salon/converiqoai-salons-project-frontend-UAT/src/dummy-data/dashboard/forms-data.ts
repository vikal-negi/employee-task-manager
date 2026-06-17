// Dummy data for Dashboard Forms (submodules)
// This file can be easily deleted when no longer needed

// Leads Form dummy data
export interface LeadOption {
  optionid: number;
  list_label: string;
}

export const sampleLeadOptions: LeadOption[] = [
  { optionid: 1, list_label: "Premium Services" },
  { optionid: 1, list_label: "Bulk Booking" },
  { optionid: 1, list_label: "Regular Services" },
  { optionid: 1, list_label: "Corporate Package" },
  { optionid: 1, list_label: "Event Services" },
  { optionid: 1, list_label: "Membership" },
  { optionid: 1, list_label: "Bridal Services" },
  { optionid: 1, list_label: "Workshops" },
  { optionid: 1, list_label: "Keratin Program" },
  { optionid: 1, list_label: "Corporate Wellness" },
  { optionid: 2, list_label: "Website" },
  { optionid: 2, list_label: "Referral" },
  { optionid: 2, list_label: "Social Media" },
  { optionid: 2, list_label: "Email" },
  { optionid: 2, list_label: "Phone" },
  { optionid: 2, list_label: "Walk-in" },
  { optionid: 2, list_label: "Partner" },
  { optionid: 2, list_label: "Campaign" },
];

export const sampleInterestOptions = [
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
];

export const sampleSourceOptions = [
  "Website",
  "Referral",
  "Social Media",
  "Email",
  "Phone",
  "Walk-in",
  "Partner",
  "Campaign",
];

// Job Application Form dummy data
export const sampleJobCategories = [
  "Hair Stylist",
  "Beard Specialist",
  "Color Specialist",
  "Spa Therapist",
  "Receptionist",
  "Manager",
  "Makeup Artist",
  "Trainer",
];

export const sampleJobExperiences = [
  "0-1 years",
  "1-3 years",
  "3-5 years",
  "5-10 years",
  "10+ years",
  "Internship",
];

// Employee Ticket Form dummy data
export const sampleEmployeeIssueTypes = [
  "Equipment",
  "IT Support",
  "HR",
  "Facilities",
  "Training",
  "Other",
  "Inventory",
];

export const sampleEmployeeIssues = [
  "Hair dryer not working",
  "Computer issue",
  "Leave request",
  "Room temperature",
  "New technique training",
  "General inquiry",
  "Product restock request",
];

export const sampleEmployeeOptionTree = [
  {
    parent: "Equipment",
    children: ["Hair dryer not working", "Scissors need sharpening", "Chair repair needed"],
  },
  {
    parent: "IT Support",
    children: ["Computer issue", "Software problem", "Network connectivity"],
  },
  {
    parent: "HR",
    children: ["Leave request", "Payroll inquiry", "Benefits question"],
  },
  {
    parent: "Facilities",
    children: ["Room temperature", "Lighting issue", "Water problem"],
  },
  {
    parent: "Training",
    children: ["New technique training", "Product knowledge", "Customer service"],
  },
  {
    parent: "Other",
    children: ["General inquiry", "Complaint", "Suggestion"],
  },
  {
    parent: "Inventory",
    children: ["Product restock request", "Expired stock removal", "New vendor request"],
  },
];

// Customer Ticket Form dummy data
export const sampleCustomerIssueTypes = [
  "Service Quality",
  "Billing",
  "Appointment",
  "Product",
  "Membership",
  "Other",
  "Loyalty Program",
];

export const sampleCustomerIssues = [
  "Service not satisfactory",
  "Billing discrepancy",
  "Appointment rescheduling",
  "Product inquiry",
  "Membership benefits",
  "General complaint",
  "Points not updated",
];

export const sampleCustomerOptionTree = [
  {
    parent: "Service Quality",
    children: ["Service not satisfactory", "Stylist issue", "Wait time too long"],
  },
  {
    parent: "Billing",
    children: ["Billing discrepancy", "Payment issue", "Invoice request"],
  },
  {
    parent: "Appointment",
    children: ["Appointment rescheduling", "Cancellation", "Availability inquiry"],
  },
  {
    parent: "Product",
    children: ["Product inquiry", "Product quality", "Product availability"],
  },
  {
    parent: "Membership",
    children: ["Membership benefits", "Membership renewal", "Membership cancellation"],
  },
  {
    parent: "Other",
    children: ["General complaint", "Feedback", "Suggestion"],
  },
  {
    parent: "Loyalty Program",
    children: ["Points not updated", "Tier upgrade issue", "Reward redemption"],
  },
];





