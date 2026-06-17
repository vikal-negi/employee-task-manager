// Mock data stores for procurement module

export interface StockItem {
  id: string;
  productName: string;
  currentStock: number;
  threshold: number;
  vendor: string;
  unit: string;
  classification?: "normal" | "mismatch" | "contamination" | "vendor-updates";
}

export interface RefillRequest {
  id: string;
  productId: string;
  productName: string;
  requestedQuantity: number;
  priority: "Low" | "Medium" | "High";
  note: string;
  status: "Pending" | "Approved" | "Rejected";
  createdAt: string;
}

export interface Equipment {
  id: string;
  name: string;
  status: "Working" | "Needs Service" | "Out of Order";
  lastServiceDate?: string;
  nextServiceDate?: string;
  vendor?: string;
  classification?: "normal" | "mismatch" | "contamination" | "vendor-updates";
}

export interface MaintenanceRequest {
  id: string;
  equipmentId: string;
  equipmentName: string;
  issueDescription: string;
  urgency: "Low" | "Medium" | "High";
  assignedVendor?: string;
  photoUrl?: string;
  status: "Pending" | "In Progress" | "Completed" | "Cancelled";
  createdAt: string;
}

export interface PurchaseOrder {
  id: string;
  poNumber: string;
  vendor: string;
  totalItems: number;
  totalAmount: number;
  createdDate: string;
  status: "Pending" | "Approved" | "In Transit" | "Delivered" | "Cancelled";
  items: Array<{
    name: string;
    quantity: number;
    unitPrice: number;
  }>;
  classification?: "normal" | "mismatch" | "contamination" | "vendor-updates";
}

export interface VendorRating {
  id: string;
  vendorId: string;
  vendorName: string;
  overallRating: number;
  deliveryTime: number;
  productQuality: number;
  accuracy: number;
  packaging: number;
  comment: string;
  createdAt: string;
}

// Mock Stock Items
export const stockItems: StockItem[] = [
  {
    id: "1",
    productName: "Shampoo 1L",
    currentStock: 3,
    threshold: 10,
    vendor: "GlowSupply Co.",
    unit: "bottles",
    classification: "normal",
  },
  {
    id: "2",
    productName: "Conditioner",
    currentStock: 2,
    threshold: 8,
    vendor: "Urban Groom Essentials",
    unit: "bottles",
    classification: "mismatch",
  },
  {
    id: "3",
    productName: "Wax Strips",
    currentStock: 10,
    threshold: 15,
    vendor: "HairPro Distributors",
    unit: "boxes",
    classification: "normal",
  },
  {
    id: "4",
    productName: "Hair Color 7.3",
    currentStock: 4,
    threshold: 12,
    vendor: "GlowSupply Co.",
    unit: "tubes",
    classification: "contamination",
  },
  {
    id: "5",
    productName: "Hair Gel",
    currentStock: 5,
    threshold: 10,
    vendor: "Urban Groom Essentials",
    unit: "tubes",
    classification: "normal",
  },
];

// Mock Equipment
export const equipment: Equipment[] = [
  {
    id: "1",
    name: "Wahl Trimmer",
    status: "Working",
    lastServiceDate: "2024-01-15",
    nextServiceDate: "2024-04-15",
    vendor: "SalonTech Machines",
    classification: "normal",
  },
  {
    id: "2",
    name: "Nova Dryer",
    status: "Needs Service",
    lastServiceDate: "2023-12-10",
    nextServiceDate: "2024-03-10",
    vendor: "SalonTech Machines",
    classification: "mismatch",
  },
  {
    id: "3",
    name: "Facial Steamer",
    status: "Working",
    lastServiceDate: "2024-02-01",
    nextServiceDate: "2024-05-01",
    vendor: "SalonTech Machines",
    classification: "normal",
  },
  {
    id: "4",
    name: "Wax Heater",
    status: "Out of Order",
    lastServiceDate: "2023-11-20",
    vendor: "SalonTech Machines",
    classification: "vendor-updates",
  },
];

// Mock Purchase Orders
export const purchaseOrders: PurchaseOrder[] = [
  {
    id: "1",
    poNumber: "PO-1123",
    vendor: "GlowSupply Co.",
    totalItems: 5,
    totalAmount: 1250.00,
    createdDate: "2024-03-01",
    status: "Pending",
    items: [
      { name: "Shampoo 1L", quantity: 10, unitPrice: 25.00 },
      { name: "Conditioner", quantity: 8, unitPrice: 20.00 },
    ],
    classification: "normal",
  },
  {
    id: "2",
    poNumber: "PO-1124",
    vendor: "Urban Groom Essentials",
    totalItems: 3,
    totalAmount: 850.00,
    createdDate: "2024-02-28",
    status: "In Transit",
    items: [
      { name: "Hair Gel", quantity: 15, unitPrice: 30.00 },
    ],
    classification: "mismatch",
  },
  {
    id: "3",
    poNumber: "PO-1125",
    vendor: "HairPro Distributors",
    totalItems: 8,
    totalAmount: 2100.00,
    createdDate: "2024-02-25",
    status: "Delivered",
    items: [
      { name: "Wax Strips", quantity: 20, unitPrice: 15.00 },
    ],
    classification: "normal",
  },
  {
    id: "4",
    poNumber: "PO-1126",
    vendor: "GlowSupply Co.",
    totalItems: 2,
    totalAmount: 450.00,
    createdDate: "2024-02-20",
    status: "Cancelled",
    items: [
      { name: "Hair Color 7.3", quantity: 5, unitPrice: 45.00 },
    ],
    classification: "contamination",
  },
];

// Functions
export const getStockItems = (): StockItem[] => [...stockItems];
export const getLowStockItems = (): StockItem[] => 
  stockItems.filter(item => item.currentStock <= item.threshold);

export const addRefillRequest = (request: Omit<RefillRequest, "id" | "createdAt" | "status">): RefillRequest => {
  const newRequest: RefillRequest = {
    ...request,
    id: String(Date.now()),
    createdAt: new Date().toISOString(),
    status: "Pending",
  };
  return newRequest;
};

export const getEquipment = (): Equipment[] => [...equipment];
export const addMaintenanceRequest = (request: Omit<MaintenanceRequest, "id" | "createdAt" | "status">): MaintenanceRequest => {
  const newRequest: MaintenanceRequest = {
    ...request,
    id: String(Date.now()),
    createdAt: new Date().toISOString(),
    status: "Pending",
  };
  return newRequest;
};

export const getPurchaseOrders = (): PurchaseOrder[] => [...purchaseOrders];

export const addVendorRating = (rating: Omit<VendorRating, "id" | "createdAt">): VendorRating => {
  const newRating: VendorRating = {
    ...rating,
    id: String(Date.now()),
    createdAt: new Date().toISOString(),
  };
  return newRating;
};




