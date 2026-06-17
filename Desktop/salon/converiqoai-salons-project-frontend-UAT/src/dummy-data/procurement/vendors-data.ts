// Dummy data for Procurement Vendors module
// This file can be easily deleted when no longer needed
// Note: This extends the vendorStore.ts data

import { Vendor } from "@/components/vendor/VendorCard";
import { ProcurementRAGClassification } from "@/components/procurement/RAGBadge";

export const sampleVendors: Vendor[] = [
  {
    id: "1",
    name: "GlowSupply Co.",
    category: "Products",
    rating: 4.5,
    lastDelivery: "2 days ago",
    contact: {
      person: "John Smith",
      phone: "+1 234-567-8900",
      email: "john@glowsupply.com",
      address: "123 Beauty St, New York, NY 10001",
    },
    status: "Active",
    gstNo: "GST123456789",
    classification: "normal" as ProcurementRAGClassification,
  },
  {
    id: "2",
    name: "Urban Groom Essentials",
    category: "Consumables",
    rating: 4.8,
    lastDelivery: "1 week ago",
    contact: {
      person: "Sarah Johnson",
      phone: "+1 234-567-8901",
      email: "sarah@urbangroom.com",
      address: "456 Groom Ave, Los Angeles, CA 90001",
    },
    status: "Active",
    gstNo: "GST987654321",
    classification: "vendor-updates" as ProcurementRAGClassification,
  },
  {
    id: "3",
    name: "HairPro Distributors",
    category: "Products",
    rating: 4.2,
    lastDelivery: "3 days ago",
    contact: {
      person: "Mike Davis",
      phone: "+1 234-567-8902",
      email: "mike@hairpro.com",
      address: "789 Hair Blvd, Chicago, IL 60601",
    },
    status: "Active",
    gstNo: "GST456789123",
    classification: "mismatch" as ProcurementRAGClassification,
  },
  {
    id: "4",
    name: "SalonTech Machines",
    category: "Equipment",
    rating: 4.7,
    lastDelivery: "5 days ago",
    contact: {
      person: "Emily Chen",
      phone: "+1 234-567-8903",
      email: "emily@salontech.com",
      address: "321 Tech Way, San Francisco, CA 94102",
    },
    status: "Active",
    gstNo: "GST789123456",
    classification: "normal" as ProcurementRAGClassification,
  },
  {
    id: "5",
    name: "Premium Hair Solutions",
    category: "Products",
    rating: 3.9,
    lastDelivery: "2 weeks ago",
    contact: {
      person: "David Wilson",
      phone: "+1 234-567-8904",
      email: "david@premiumhair.com",
      address: "654 Premium Rd, Miami, FL 33101",
    },
    status: "On Hold",
    gstNo: "GST321654987",
    classification: "contamination" as ProcurementRAGClassification,
  },
  {
    id: "6",
    name: "Beauty Essentials Plus",
    category: "Consumables",
    rating: 4.6,
    lastDelivery: "4 days ago",
    contact: {
      person: "Lisa Anderson",
      phone: "+1 234-567-8905",
      email: "lisa@beautyplus.com",
      address: "987 Beauty Lane, Seattle, WA 98101",
    },
    status: "Active",
    gstNo: "GST654321987",
    classification: "normal" as ProcurementRAGClassification,
  },
  {
    id: "7",
    name: "ScalpCare Naturals",
    category: "Products",
    rating: 4.4,
    lastDelivery: "1 day ago",
    contact: {
      person: "Harper Lee",
      phone: "+1 234-567-8906",
      email: "harper@scalpcare.com",
      address: "111 Botanical Dr, Austin, TX 73301",
    },
    status: "Active",
    gstNo: "GST852963741",
    classification: "normal" as ProcurementRAGClassification,
  },
  {
    id: "8",
    name: "Offset Logistics",
    category: "Consumables",
    rating: 4.1,
    lastDelivery: "6 days ago",
    contact: {
      person: "Marco Ruiz",
      phone: "+1 234-567-8907",
      email: "marco@offsetlogistics.com",
      address: "222 Harbor St, Newark, NJ 07101",
    },
    status: "Active",
    gstNo: "GST159357486",
    classification: "vendor-updates" as ProcurementRAGClassification,
  },
  {
    id: "9",
    name: "GlowLab Packaging",
    category: "Products",
    rating: 3.8,
    lastDelivery: "3 weeks ago",
    contact: {
      person: "Sofia Patel",
      phone: "+1 234-567-8908",
      email: "sofia@glowlabpack.com",
      address: "333 Craft Ave, Denver, CO 80014",
    },
    status: "On Hold",
    gstNo: "GST147258369",
    classification: "mismatch" as ProcurementRAGClassification,
  },
];





