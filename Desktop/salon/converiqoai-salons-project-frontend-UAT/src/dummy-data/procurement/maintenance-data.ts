// Dummy data for Procurement Maintenance sub-module
// This file can be easily deleted when no longer needed

export interface MaintenanceRecord {
  id: string;
  equipment_id: string;
  equipment_name: string;
  equipment_type: string;
  maintenance_type: "Preventive" | "Corrective" | "Emergency" | "Routine";
  scheduled_date: string;
  completed_date?: string;
  status: "Scheduled" | "In Progress" | "Completed" | "Overdue" | "Cancelled";
  assigned_technician?: string;
  cost?: number;
  description: string;
  notes?: string;
  next_maintenance_date?: string;
  vendor?: string;
  warranty_expiry?: string;
}

export interface Equipment {
  id: string;
  name: string;
  type: string;
  location: string;
  purchase_date: string;
  warranty_expiry?: string;
  last_maintenance_date?: string;
  next_maintenance_date?: string;
  maintenance_frequency_days: number;
  status: "Active" | "Under Maintenance" | "Retired";
  vendor?: string;
  model_number?: string;
  serial_number?: string;
}

export const sampleMaintenanceRecords: MaintenanceRecord[] = [
  {
    id: "maint-001",
    equipment_id: "EQ-001",
    equipment_name: "Hair Dryer - Station 3",
    equipment_type: "Hair Dryer",
    maintenance_type: "Corrective",
    scheduled_date: "2025-01-22",
    status: "Scheduled",
    assigned_technician: "Tech Team A",
    description: "Hair dryer making strange noises and not heating properly",
    vendor: "SalonTech Machines",
  },
  {
    id: "maint-002",
    equipment_id: "EQ-002",
    equipment_name: "POS Terminal - Station 2",
    equipment_type: "POS Terminal",
    maintenance_type: "Emergency",
    scheduled_date: "2025-01-21",
    completed_date: "2025-01-21",
    status: "Completed",
    assigned_technician: "IT Support",
    cost: 2500,
    description: "System freezing issue resolved. Software update applied.",
    notes: "Issue resolved. System running smoothly now.",
  },
  {
    id: "maint-003",
    equipment_id: "EQ-003",
    equipment_name: "Steam Room Temperature Sensor",
    equipment_type: "HVAC",
    maintenance_type: "Corrective",
    scheduled_date: "2025-01-20",
    completed_date: "2025-01-20",
    status: "Completed",
    assigned_technician: "Facilities Team",
    cost: 1500,
    description: "Temperature sensor replaced. System now functioning correctly.",
    next_maintenance_date: "2025-07-20",
  },
  {
    id: "maint-004",
    equipment_id: "EQ-004",
    equipment_name: "Hair Straightener - Station 1",
    equipment_type: "Hair Straightener",
    maintenance_type: "Preventive",
    scheduled_date: "2025-01-25",
    status: "Scheduled",
    assigned_technician: "Tech Team B",
    description: "Routine maintenance and cleaning",
    next_maintenance_date: "2025-04-25",
  },
  {
    id: "maint-005",
    equipment_id: "EQ-005",
    equipment_name: "Massage Table - Spa Room 1",
    equipment_type: "Spa Equipment",
    maintenance_type: "Routine",
    scheduled_date: "2025-01-18",
    completed_date: "2025-01-18",
    status: "Completed",
    assigned_technician: "Spa Maintenance",
    cost: 800,
    description: "Regular cleaning and inspection. All systems working fine.",
    next_maintenance_date: "2025-02-18",
  },
  {
    id: "maint-006",
    equipment_id: "EQ-006",
    equipment_name: "Air Conditioning Unit - Main Hall",
    equipment_type: "HVAC",
    maintenance_type: "Preventive",
    scheduled_date: "2025-01-15",
    status: "Overdue",
    assigned_technician: "HVAC Team",
    description: "Quarterly maintenance - filter cleaning and system check",
    next_maintenance_date: "2025-04-15",
  },
];

export const sampleEquipment: Equipment[] = [
  {
    id: "EQ-001",
    name: "Hair Dryer - Station 3",
    type: "Hair Dryer",
    location: "Station 3",
    purchase_date: "2023-06-15",
    warranty_expiry: "2025-06-15",
    last_maintenance_date: "2024-12-15",
    next_maintenance_date: "2025-03-15",
    maintenance_frequency_days: 90,
    status: "Under Maintenance",
    vendor: "SalonTech Machines",
    model_number: "HD-2023-PRO",
    serial_number: "SN-123456",
  },
  {
    id: "EQ-002",
    name: "POS Terminal - Station 2",
    type: "POS Terminal",
    location: "Station 2",
    purchase_date: "2023-08-20",
    warranty_expiry: "2025-08-20",
    last_maintenance_date: "2025-01-21",
    next_maintenance_date: "2025-04-21",
    maintenance_frequency_days: 90,
    status: "Active",
    vendor: "TechSolutions Inc",
    model_number: "POS-2023-XL",
    serial_number: "SN-789012",
  },
  {
    id: "EQ-003",
    name: "Steam Room Temperature Sensor",
    type: "HVAC",
    location: "Steam Room",
    purchase_date: "2024-01-10",
    warranty_expiry: "2026-01-10",
    last_maintenance_date: "2025-01-20",
    next_maintenance_date: "2025-07-20",
    maintenance_frequency_days: 180,
    status: "Active",
    vendor: "ClimateControl Systems",
    model_number: "TS-2024-SMART",
    serial_number: "SN-345678",
  },
  {
    id: "EQ-004",
    name: "Hair Straightener - Station 1",
    type: "Hair Straightener",
    location: "Station 1",
    purchase_date: "2023-05-12",
    warranty_expiry: "2025-05-12",
    last_maintenance_date: "2024-10-25",
    next_maintenance_date: "2025-01-25",
    maintenance_frequency_days: 90,
    status: "Active",
    vendor: "HairPro Distributors",
    model_number: "HS-2023-ULTRA",
    serial_number: "SN-901234",
  },
  {
    id: "EQ-005",
    name: "Massage Table - Spa Room 1",
    type: "Spa Equipment",
    location: "Spa Room 1",
    purchase_date: "2023-09-05",
    warranty_expiry: "2025-09-05",
    last_maintenance_date: "2025-01-18",
    next_maintenance_date: "2025-02-18",
    maintenance_frequency_days: 30,
    status: "Active",
    vendor: "Wellness Equipment Co",
    model_number: "MT-2023-PREMIUM",
    serial_number: "SN-567890",
  },
];

export const sampleMaintenanceStats = {
  total_equipment: 45,
  active_equipment: 42,
  under_maintenance: 3,
  scheduled_maintenance: 8,
  overdue_maintenance: 2,
  total_maintenance_cost_this_month: 12500,
  average_maintenance_cost_per_equipment: 278,
  maintenance_completion_rate: 92.5,
};

export const sampleMaintenanceSchedule = [
  {
    date: "2025-01-21",
    equipment: ["POS Terminal - Station 2"],
    type: "Emergency",
    status: "Completed",
  },
  {
    date: "2025-01-22",
    equipment: ["Hair Dryer - Station 3"],
    type: "Corrective",
    status: "Scheduled",
  },
  {
    date: "2025-01-25",
    equipment: ["Hair Straightener - Station 1"],
    type: "Preventive",
    status: "Scheduled",
  },
  {
    date: "2025-02-01",
    equipment: ["Massage Table - Spa Room 2", "Hair Dryer - Station 4"],
    type: "Routine",
    status: "Scheduled",
  },
];

