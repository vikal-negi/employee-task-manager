// Dummy data for Procurement Ratings sub-module
// This file can be easily deleted when no longer needed

export interface VendorRating {
  id: string;
  vendor_id: string;
  vendor_name: string;
  rating: number;
  review: string;
  rated_by: string;
  rated_by_role: string;
  rated_at: string;
  categories: {
    quality: number;
    delivery: number;
    pricing: number;
    communication: number;
    reliability: number;
  };
  order_id?: string;
  product_service?: string;
}

export interface VendorOverallRating {
  vendor_id: string;
  vendor_name: string;
  overall_rating: number;
  total_ratings: number;
  category_ratings: {
    quality: number;
    delivery: number;
    pricing: number;
    communication: number;
    reliability: number;
  };
  recent_ratings: VendorRating[];
}

export const sampleVendorRatings: VendorRating[] = [
  {
    id: "rating-001",
    vendor_id: "vendor-001",
    vendor_name: "GlowSupply Co.",
    rating: 4.5,
    review: "Excellent quality products. Delivery was on time and packaging was good. Pricing is competitive.",
    rated_by: "Priya Sharma",
    rated_by_role: "Procurement Manager",
    rated_at: "2025-01-20T10:00:00Z",
    categories: {
      quality: 5,
      delivery: 4,
      pricing: 4,
      communication: 5,
      reliability: 4,
    },
    order_id: "PO-2025-001",
    product_service: "Hair Products - Shampoo & Conditioner",
  },
  {
    id: "rating-002",
    vendor_id: "vendor-002",
    vendor_name: "Urban Groom Essentials",
    rating: 4.8,
    review: "Very reliable vendor. Products are always top quality. Great communication throughout the order process.",
    rated_by: "Amit Verma",
    rated_by_role: "Inventory Manager",
    rated_at: "2025-01-19T14:30:00Z",
    categories: {
      quality: 5,
      delivery: 5,
      pricing: 4,
      communication: 5,
      reliability: 5,
    },
    order_id: "PO-2025-002",
    product_service: "Grooming Products",
  },
  {
    id: "rating-003",
    vendor_id: "vendor-003",
    vendor_name: "HairPro Distributors",
    rating: 4.2,
    review: "Good products but delivery was delayed by 2 days. Pricing is reasonable.",
    rated_by: "Neha Gupta",
    rated_by_role: "Stylist",
    rated_at: "2025-01-18T11:00:00Z",
    categories: {
      quality: 4,
      delivery: 3,
      pricing: 5,
      communication: 4,
      reliability: 4,
    },
    order_id: "PO-2025-003",
    product_service: "Hair Color Products",
  },
  {
    id: "rating-004",
    vendor_id: "vendor-004",
    vendor_name: "SalonTech Machines",
    rating: 4.7,
    review: "Excellent equipment. Very professional service and quick response to maintenance requests.",
    rated_by: "Rajesh Kumar",
    rated_by_role: "Facilities Manager",
    rated_at: "2025-01-17T09:00:00Z",
    categories: {
      quality: 5,
      delivery: 5,
      pricing: 4,
      communication: 5,
      reliability: 4,
    },
    order_id: "PO-2025-004",
    product_service: "Hair Dryer Equipment",
  },
  {
    id: "rating-005",
    vendor_id: "vendor-005",
    vendor_name: "Premium Hair Solutions",
    rating: 3.9,
    review: "Products are okay but pricing is on the higher side. Delivery was on time.",
    rated_by: "Sneha Patel",
    rated_by_role: "Spa Manager",
    rated_at: "2025-01-16T15:00:00Z",
    categories: {
      quality: 4,
      delivery: 4,
      pricing: 3,
      communication: 4,
      reliability: 4,
    },
    order_id: "PO-2025-005",
    product_service: "Spa Products",
  },
  {
    id: "rating-006",
    vendor_id: "vendor-001",
    vendor_name: "GlowSupply Co.",
    rating: 4.6,
    review: "Consistent quality. Always delivers on time. Good value for money.",
    rated_by: "Divya Rao",
    rated_by_role: "Procurement Assistant",
    rated_at: "2025-01-15T12:00:00Z",
    categories: {
      quality: 5,
      delivery: 5,
      pricing: 4,
      communication: 4,
      reliability: 5,
    },
    order_id: "PO-2025-006",
    product_service: "Keratin Products",
  },
];

export const sampleVendorOverallRatings: VendorOverallRating[] = [
  {
    vendor_id: "vendor-001",
    vendor_name: "GlowSupply Co.",
    overall_rating: 4.55,
    total_ratings: 24,
    category_ratings: {
      quality: 4.7,
      delivery: 4.5,
      pricing: 4.3,
      communication: 4.6,
      reliability: 4.5,
    },
    recent_ratings: [
      {
        id: "rating-001",
        vendor_id: "vendor-001",
        vendor_name: "GlowSupply Co.",
        rating: 4.5,
        review: "Excellent quality products. Delivery was on time and packaging was good.",
        rated_by: "Priya Sharma",
        rated_by_role: "Procurement Manager",
        rated_at: "2025-01-20T10:00:00Z",
        categories: {
          quality: 5,
          delivery: 4,
          pricing: 4,
          communication: 5,
          reliability: 4,
        },
      },
      {
        id: "rating-006",
        vendor_id: "vendor-001",
        vendor_name: "GlowSupply Co.",
        rating: 4.6,
        review: "Consistent quality. Always delivers on time. Good value for money.",
        rated_by: "Divya Rao",
        rated_by_role: "Procurement Assistant",
        rated_at: "2025-01-15T12:00:00Z",
        categories: {
          quality: 5,
          delivery: 5,
          pricing: 4,
          communication: 4,
          reliability: 5,
        },
      },
    ],
  },
  {
    vendor_id: "vendor-002",
    vendor_name: "Urban Groom Essentials",
    overall_rating: 4.75,
    total_ratings: 18,
    category_ratings: {
      quality: 4.8,
      delivery: 4.7,
      pricing: 4.6,
      communication: 4.8,
      reliability: 4.7,
    },
    recent_ratings: [
      {
        id: "rating-002",
        vendor_id: "vendor-002",
        vendor_name: "Urban Groom Essentials",
        rating: 4.8,
        review: "Very reliable vendor. Products are always top quality.",
        rated_by: "Amit Verma",
        rated_by_role: "Inventory Manager",
        rated_at: "2025-01-19T14:30:00Z",
        categories: {
          quality: 5,
          delivery: 5,
          pricing: 4,
          communication: 5,
          reliability: 5,
        },
      },
    ],
  },
  {
    vendor_id: "vendor-003",
    vendor_name: "HairPro Distributors",
    overall_rating: 4.15,
    total_ratings: 15,
    category_ratings: {
      quality: 4.2,
      delivery: 3.8,
      pricing: 4.5,
      communication: 4.0,
      reliability: 4.1,
    },
    recent_ratings: [
      {
        id: "rating-003",
        vendor_id: "vendor-003",
        vendor_name: "HairPro Distributors",
        rating: 4.2,
        review: "Good products but delivery was delayed by 2 days.",
        rated_by: "Neha Gupta",
        rated_by_role: "Stylist",
        rated_at: "2025-01-18T11:00:00Z",
        categories: {
          quality: 4,
          delivery: 3,
          pricing: 5,
          communication: 4,
          reliability: 4,
        },
      },
    ],
  },
];

export const sampleRatingDistribution = {
  "5": 45,
  "4": 35,
  "3": 15,
  "2": 4,
  "1": 1,
};

export const sampleTopRatedVendors = [
  { vendor_name: "Urban Groom Essentials", rating: 4.75, total_ratings: 18 },
  { vendor_name: "SalonTech Machines", rating: 4.7, total_ratings: 12 },
  { vendor_name: "GlowSupply Co.", rating: 4.55, total_ratings: 24 },
  { vendor_name: "HairPro Distributors", rating: 4.15, total_ratings: 15 },
  { vendor_name: "Premium Hair Solutions", rating: 3.9, total_ratings: 10 },
];

