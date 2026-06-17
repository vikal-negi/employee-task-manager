// Dummy data for Procurement Purchase Orders module
// This file can be easily deleted when no longer needed

export interface PurchaseOrder {
  id: string;
  po_number: string;
  vendor_name: string;
  vendor_id: string;
  order_date: string;
  delivery_date: string;
  status: "Pending" | "Approved" | "In Transit" | "Delivered" | "Cancelled";
  total_amount: number;
  items: PurchaseOrderItem[];
  created_by: string;
  notes?: string;
}

export interface PurchaseOrderItem {
  id: string;
  product_name: string;
  quantity: number;
  unit_price: number;
  total: number;
  category: string;
}

export const samplePurchaseOrders: PurchaseOrder[] = [
  {
    id: "1",
    po_number: "PO-2025-001",
    vendor_name: "GlowSupply Co.",
    vendor_id: "1",
    order_date: "2025-01-10",
    delivery_date: "2025-01-20",
    status: "In Transit",
    total_amount: 125000,
    items: [
      {
        id: "1",
        product_name: "Hair Shampoo (Premium)",
        quantity: 50,
        unit_price: 500,
        total: 25000,
        category: "Products",
      },
      {
        id: "2",
        product_name: "Hair Conditioner",
        quantity: 50,
        unit_price: 600,
        total: 30000,
        category: "Products",
      },
      {
        id: "3",
        product_name: "Hair Styling Gel",
        quantity: 30,
        unit_price: 400,
        total: 12000,
        category: "Products",
      },
    ],
    created_by: "Admin User",
    notes: "Urgent delivery required",
  },
  {
    id: "2",
    po_number: "PO-2025-002",
    vendor_name: "Urban Groom Essentials",
    vendor_id: "2",
    order_date: "2025-01-12",
    delivery_date: "2025-01-22",
    status: "Approved",
    total_amount: 85000,
    items: [
      {
        id: "1",
        product_name: "Beard Oil",
        quantity: 40,
        unit_price: 800,
        total: 32000,
        category: "Consumables",
      },
      {
        id: "2",
        product_name: "Face Wash",
        quantity: 60,
        unit_price: 350,
        total: 21000,
        category: "Consumables",
      },
    ],
    created_by: "Manager",
  },
  {
    id: "3",
    po_number: "PO-2025-003",
    vendor_name: "SalonTech Machines",
    vendor_id: "4",
    order_date: "2025-01-08",
    delivery_date: "2025-01-18",
    status: "Delivered",
    total_amount: 250000,
    items: [
      {
        id: "1",
        product_name: "Hair Dryer (Professional)",
        quantity: 5,
        unit_price: 50000,
        total: 250000,
        category: "Equipment",
      },
    ],
    created_by: "Admin User",
    notes: "Equipment delivered and installed",
  },
  {
    id: "4",
    po_number: "PO-2025-004",
    vendor_name: "HairPro Distributors",
    vendor_id: "3",
    order_date: "2025-01-15",
    delivery_date: "2025-01-25",
    status: "Pending",
    total_amount: 95000,
    items: [
      {
        id: "1",
        product_name: "Hair Color (Various Shades)",
        quantity: 25,
        unit_price: 1200,
        total: 30000,
        category: "Products",
      },
      {
        id: "2",
        product_name: "Hair Treatment Serum",
        quantity: 40,
        unit_price: 800,
        total: 32000,
        category: "Products",
      },
    ],
    created_by: "Stylist Manager",
  },
  {
    id: "5",
    po_number: "PO-2025-005",
    vendor_name: "Beauty Essentials Plus",
    vendor_id: "6",
    order_date: "2025-01-09",
    delivery_date: "2025-01-19",
    status: "Approved",
    total_amount: 68500,
    items: [
      {
        id: "1",
        product_name: "Disposable Spa Kits",
        quantity: 100,
        unit_price: 250,
        total: 25000,
        category: "Consumables",
      },
      {
        id: "2",
        product_name: "Keratin Aftercare Set",
        quantity: 40,
        unit_price: 900,
        total: 36000,
        category: "Products",
      },
    ],
    created_by: "Spa Lead",
    notes: "Include tester packs for VIP kits",
  },
  {
    id: "6",
    po_number: "PO-2025-006",
    vendor_name: "SalonTech Machines",
    vendor_id: "4",
    order_date: "2025-01-05",
    delivery_date: "2025-01-28",
    status: "In Transit",
    total_amount: 142000,
    items: [
      {
        id: "1",
        product_name: "Infrared Steamers",
        quantity: 4,
        unit_price: 18000,
        total: 72000,
        category: "Equipment",
      },
      {
        id: "2",
        product_name: "Massage Beds",
        quantity: 3,
        unit_price: 23000,
        total: 69000,
        category: "Equipment",
      },
    ],
    created_by: "Procurement Team",
  },
  {
    id: "7",
    po_number: "PO-2025-007",
    vendor_name: "ScalpCare Naturals",
    vendor_id: "7",
    order_date: "2025-01-17",
    delivery_date: "2025-01-27",
    status: "Pending",
    total_amount: 54000,
    items: [
      {
        id: "1",
        product_name: "Herbal Scalp Detox Kits",
        quantity: 60,
        unit_price: 600,
        total: 36000,
        category: "Products",
      },
      {
        id: "2",
        product_name: "Essential Oil Ampoules",
        quantity: 80,
        unit_price: 225,
        total: 18000,
        category: "Products",
      },
    ],
    created_by: "Head Therapist",
  },
];





