// Dummy data for Procurement Refill sub-module
// This file can be easily deleted when no longer needed

export interface RefillRequest {
  id: string;
  item_name: string;
  item_category: string;
  current_stock: number;
  minimum_stock: number;
  requested_quantity: number;
  requested_by: string;
  requested_by_id: string;
  requested_at: string;
  status: "Pending" | "Approved" | "Ordered" | "Received" | "Rejected";
  priority: "Low" | "Medium" | "High" | "Urgent";
  location: string;
  estimated_cost?: number;
  approved_by?: string;
  approved_at?: string;
  order_id?: string;
  received_at?: string;
  notes?: string;
}

export interface StockAlert {
  id: string;
  item_name: string;
  item_category: string;
  current_stock: number;
  minimum_stock: number;
  reorder_point: number;
  location: string;
  status: "Alert" | "Critical" | "Out of Stock";
  days_until_out_of_stock?: number;
}

export const sampleRefillRequests: RefillRequest[] = [
  {
    id: "refill-001",
    item_name: "Keratin Treatment Kit",
    item_category: "Hair Products",
    current_stock: 2,
    minimum_stock: 10,
    requested_quantity: 15,
    requested_by: "Neha Gupta",
    requested_by_id: "EMP003",
    requested_at: "2025-01-18T11:45:00Z",
    status: "Received",
    priority: "High",
    location: "Store Room B",
    estimated_cost: 45000,
    approved_by: "Procurement Manager",
    approved_at: "2025-01-18T14:00:00Z",
    order_id: "PO-2025-015",
    received_at: "2025-01-19T14:00:00Z",
    notes: "Urgent restock before weekend bookings",
  },
  {
    id: "refill-002",
    item_name: "Hair Shampoo - Premium",
    item_category: "Hair Products",
    current_stock: 8,
    minimum_stock: 15,
    requested_quantity: 20,
    requested_by: "Amit Verma",
    requested_by_id: "EMP002",
    requested_at: "2025-01-20T09:00:00Z",
    status: "Approved",
    priority: "Medium",
    location: "Store Room A",
    estimated_cost: 12000,
    approved_by: "Procurement Manager",
    approved_at: "2025-01-20T10:00:00Z",
    order_id: "PO-2025-018",
  },
  {
    id: "refill-003",
    item_name: "Foundation - Medium Beige",
    item_category: "Makeup Products",
    current_stock: 3,
    minimum_stock: 10,
    requested_quantity: 12,
    requested_by: "Karishma Gill",
    requested_by_id: "EMP007",
    requested_at: "2025-01-20T13:00:00Z",
    status: "Pending",
    priority: "High",
    location: "Makeup Station",
    estimated_cost: 8400,
    notes: "Needed for upcoming bridal appointments",
  },
  {
    id: "refill-004",
    item_name: "Hair Color - Dark Brown",
    item_category: "Hair Products",
    current_stock: 5,
    minimum_stock: 12,
    requested_quantity: 15,
    requested_by: "Neha Gupta",
    requested_by_id: "EMP003",
    requested_at: "2025-01-19T10:00:00Z",
    status: "Ordered",
    priority: "Medium",
    location: "Color Station",
    estimated_cost: 18000,
    approved_by: "Procurement Manager",
    approved_at: "2025-01-19T11:00:00Z",
    order_id: "PO-2025-016",
  },
  {
    id: "refill-005",
    item_name: "Spa Oil - Lavender",
    item_category: "Spa Products",
    current_stock: 2,
    minimum_stock: 8,
    requested_quantity: 10,
    requested_by: "Sneha Patel",
    requested_by_id: "EMP005",
    requested_at: "2025-01-17T14:00:00Z",
    status: "Received",
    priority: "High",
    location: "Spa Room 1",
    estimated_cost: 5000,
    approved_by: "Procurement Manager",
    approved_at: "2025-01-17T15:00:00Z",
    order_id: "PO-2025-014",
    received_at: "2025-01-18T16:00:00Z",
  },
  {
    id: "refill-006",
    item_name: "Hair Conditioner - Premium",
    item_category: "Hair Products",
    current_stock: 6,
    minimum_stock: 15,
    requested_quantity: 20,
    requested_by: "Priya Sharma",
    requested_by_id: "EMP001",
    requested_at: "2025-01-21T08:00:00Z",
    status: "Pending",
    priority: "Medium",
    location: "Store Room A",
    estimated_cost: 14000,
  },
];

export const sampleStockAlerts: StockAlert[] = [
  {
    id: "alert-001",
    item_name: "Keratin Treatment Kit",
    item_category: "Hair Products",
    current_stock: 2,
    minimum_stock: 10,
    reorder_point: 5,
    location: "Store Room B",
    status: "Critical",
    days_until_out_of_stock: 2,
  },
  {
    id: "alert-002",
    item_name: "Foundation - Medium Beige",
    item_category: "Makeup Products",
    current_stock: 3,
    minimum_stock: 10,
    reorder_point: 5,
    location: "Makeup Station",
    status: "Critical",
    days_until_out_of_stock: 3,
  },
  {
    id: "alert-003",
    item_name: "Hair Shampoo - Premium",
    item_category: "Hair Products",
    current_stock: 8,
    minimum_stock: 15,
    reorder_point: 10,
    location: "Store Room A",
    status: "Alert",
    days_until_out_of_stock: 7,
  },
  {
    id: "alert-004",
    item_name: "Hair Color - Dark Brown",
    item_category: "Hair Products",
    current_stock: 5,
    minimum_stock: 12,
    reorder_point: 8,
    location: "Color Station",
    status: "Alert",
    days_until_out_of_stock: 5,
  },
  {
    id: "alert-005",
    item_name: "Spa Oil - Lavender",
    item_category: "Spa Products",
    current_stock: 2,
    minimum_stock: 8,
    reorder_point: 5,
    location: "Spa Room 1",
    status: "Critical",
    days_until_out_of_stock: 1,
  },
];

export const sampleRefillStats = {
  total_requests: 45,
  pending: 8,
  approved: 12,
  ordered: 15,
  received: 10,
  urgent_requests: 5,
  total_value: 285000,
  average_processing_time_hours: 24,
};

export const sampleRefillHistory = [
  {
    item_name: "Keratin Treatment Kit",
    quantity: 15,
    cost: 45000,
    ordered_date: "2025-01-18",
    received_date: "2025-01-19",
    vendor: "GlowSupply Co.",
  },
  {
    item_name: "Spa Oil - Lavender",
    quantity: 10,
    cost: 5000,
    ordered_date: "2025-01-17",
    received_date: "2025-01-18",
    vendor: "Wellness Products Ltd",
  },
  {
    item_name: "Hair Color - Dark Brown",
    quantity: 15,
    cost: 18000,
    ordered_date: "2025-01-19",
    received_date: null,
    vendor: "HairPro Distributors",
  },
];

