"use client";

import React, { useState, useMemo } from "react";
import { useTheme } from "@/context/ThemeContext";
import { getBackgroundStyle, getGlamourColors, GLAMOUR_COLORS, getGlassCard } from "@/utils/glamourTheme";
import { DollarSign, CheckCircle, Filter, Search } from "lucide-react";
import { FinanceApprovalService } from '@/services/approvalServices';
import toast from 'react-hot-toast';

interface FinanceRequest {
  id: string;
  requestId: string;
  title: string;
  description: string;
  submittedDate: string;
  priority: 'High' | 'Medium' | 'Low';
  amount: string;
  status: 'pending' | 'approved' | 'rejected';
  category: string;
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
  color: string;
  requesterName: string;
  requesterId: string;
  requesterRole: string;
  reason: string;
  customerName?: string;
  customerId?: string;
  serviceType?: string;
}

// Employee and customer name pools
const employeeNames = [
  "Priya Sharma", "Rahul Kumar", "Anjali Singh", "Vikram Patel", "Kavita Gupta",
  "Amit Joshi", "Meera Reddy", "Suresh Nair", "Pooja Iyer", "Rajesh Verma",
  "Sunita Agarwal", "Deepak Sharma", "Neha Jain", "Ravi Kumar", "Kiran Patel"
];

const customerNames = [
  "Aisha Khan", "Rohit Mehta", "Sneha Kapoor", "Arjun Rao", "Divya Malhotra",
  "Karan Singh", "Maya Venkatesh", "Vishal Bhatia", "Riya Choudhury", "Aditya Narayan",
  "Nisha Saxena", "Prateek Gupta", "Sakshi Tiwari", "Yash Agarwal", "Ananya Roy"
];

const serviceTypes = [
  "Hair Cut & Styling", "Facial Treatment", "Manicure & Pedicure", "Hair Coloring",
  "Body Massage", "Bridal Makeup", "Nail Art", "Hair Treatment", "Skin Care",
  "Spa Package", "Waxing Service", "Eyebrow Threading", "Hair Spa", "Detox Therapy"
];

// Individual finance requests for the list view
const financeRequests: FinanceRequest[] = [
  // Customer Refunds
  ...Array.from({ length: 12 }, (_, i) => {
    const reasons = [
      "Service not satisfactory - hair cut too short",
      "Allergic reaction to salon products",
      "Double booking issue - couldn't get appointment",
      "Staff member was rude and unprofessional",
      "Hair color didn't match the expected shade",
      "Late arrival caused inconvenience",
      "Equipment malfunction during service",
      "Customer changed mind about service"
    ];

    return {
      id: `refund-${i + 1}`,
      requestId: String(i + 1).padStart(3, '0'),
      title: "Customer Refund Approval",
      description: `Full refund request for customer dissatisfaction`,
      submittedDate: `${i + 1} days ago`,
      priority: (i % 3 === 0 ? 'High' : i % 3 === 1 ? 'Medium' : 'Low') as 'High' | 'Medium' | 'Low',
      amount: `₹${1500 + (i * 500)}`,
      status: 'pending' as const,
      category: 'customer-refund',
      icon: DollarSign,
      color: GLAMOUR_COLORS.gold,
      requesterName: employeeNames[i % employeeNames.length],
      requesterId: `EMP${String(1001 + i).padStart(4, '0')}`,
      requesterRole: i % 2 === 0 ? "Senior Stylist" : "Receptionist",
      reason: reasons[i % reasons.length],
      customerName: customerNames[i % customerNames.length],
      customerId: `CUST${String(2001 + i).padStart(4, '0')}`,
      serviceType: serviceTypes[i % serviceTypes.length]
    };
  }),
  // Partial Refunds
  ...Array.from({ length: 8 }, (_, i) => {
    const reasons = [
      "Partial service completed due to customer emergency",
      "Hair color patch test showed allergic reaction",
      "Customer arrived late, only half service done",
      "Staff member made a mistake during service",
      "Equipment failure midway through treatment",
      "Customer health issue during service"
    ];

    return {
      id: `partial-${i + 1}`,
      requestId: String(i + 1).padStart(3, '0'),
      title: "Partial Refund Approval",
      description: `Partial refund due to service interruption`,
      submittedDate: `${i + 2} days ago`,
      priority: 'Medium' as const,
      amount: `₹${800 + (i * 200)}`,
      status: 'pending' as const,
      category: 'partial-refund',
      icon: DollarSign,
      color: GLAMOUR_COLORS.warmGold,
      requesterName: employeeNames[(i + 3) % employeeNames.length],
      requesterId: `EMP${String(1013 + i).padStart(4, '0')}`,
      requesterRole: "Receptionist",
      reason: reasons[i % reasons.length],
      customerName: customerNames[(i + 5) % customerNames.length],
      customerId: `CUST${String(2013 + i).padStart(4, '0')}`,
      serviceType: serviceTypes[(i + 2) % serviceTypes.length]
    };
  }),
  // Discount Approvals
  ...Array.from({ length: 15 }, (_, i) => {
    const reasons = [
      "Regular customer loyalty discount",
      "First-time customer special offer",
      "Service package bundle discount",
      "Birthday special discount request",
      "Referral program discount",
      "Corporate client discount",
      "Student discount for college ID",
      "Senior citizen discount",
      "Emergency service discount",
      "Complimentary service for complaint resolution"
    ];

    return {
      id: `discount-${i + 1}`,
      requestId: String(i + 1).padStart(3, '0'),
      title: "Discount / Complimentary Service Approval",
      description: `Discount approval for customer service enhancement`,
      submittedDate: `${i + 1} days ago`,
      priority: 'High' as const,
      amount: `₹${2000 + (i * 300)}`,
      status: 'pending' as const,
      category: 'discount-service',
      icon: DollarSign,
      color: GLAMOUR_COLORS.goldAccent,
      requesterName: employeeNames[(i + 7) % employeeNames.length],
      requesterId: `EMP${String(1025 + i).padStart(4, '0')}`,
      requesterRole: i % 3 === 0 ? "Senior Stylist" : i % 3 === 1 ? "Receptionist" : "Manager",
      reason: reasons[i % reasons.length],
      customerName: customerNames[(i + 8) % customerNames.length],
      customerId: `CUST${String(2025 + i).padStart(4, '0')}`,
      serviceType: serviceTypes[(i + 4) % serviceTypes.length]
    };
  }),
  // Special Offer Override Approvals
  ...Array.from({ length: 6 }, (_, i) => ({
    id: `special-offer-${i + 1}`,
    requestId: String(i + 1).padStart(3, '0'),
    title: "Special Offer Override Approval",
    description: `Special promotional offer override for premium customer`,
    submittedDate: `${i + 1} days ago`,
    priority: 'Medium' as const,
    amount: `₹${5000 + (i * 2000)}`,
    status: 'pending' as const,
    category: 'special-offer',
    icon: DollarSign,
    color: GLAMOUR_COLORS.warmGold,
    requesterName: employeeNames[(i + 20) % employeeNames.length],
    requesterId: `EMP${String(1040 + i).padStart(4, '0')}`,
    requesterRole: "Sales Manager",
    reason: `Premium customer requesting special discount override for festival season`,
    customerName: customerNames[(i + 15) % customerNames.length],
    customerId: `CUST${String(2040 + i).padStart(4, '0')}`,
    serviceType: serviceTypes[(i + 8) % serviceTypes.length]
  })),
  // Commission / Incentive Approvals
  ...Array.from({ length: 8 }, (_, i) => ({
    id: `commission-${i + 1}`,
    requestId: String(i + 1).padStart(3, '0'),
    title: "Commission / Incentive Approval",
    description: `Performance bonus and commission payout`,
    submittedDate: `${i + 1} days ago`,
    priority: 'Medium' as const,
    amount: `₹${15000 + (i * 5000)}`,
    status: 'pending' as const,
    category: 'commission-incentive',
    icon: DollarSign,
    color: GLAMOUR_COLORS.goldAccent,
    requesterName: employeeNames[(i + 25) % employeeNames.length],
    requesterId: `EMP${String(1050 + i).padStart(4, '0')}`,
    requesterRole: "Branch Manager",
    reason: `Monthly performance incentives for top performers - exceeded sales targets`,
    serviceType: "Commission Payout"
  })),
  // Penalty / Fine Deduction Approvals
  ...Array.from({ length: 4 }, (_, i) => {
    const penaltyReasons = [
      "Late coming violation - 3 instances this month",
      "Equipment damage due to negligence",
      "Customer complaint due to poor service",
      "Violation of company dress code policy"
    ];

    return {
      id: `penalty-${i + 1}`,
      requestId: String(i + 1).padStart(3, '0'),
      title: "Penalty / Fine Deduction Approval",
      description: `Staff penalty deduction for policy violation`,
      submittedDate: `${i + 2} days ago`,
      priority: 'Low' as const,
      amount: `₹${500 + (i * 500)}`,
      status: 'pending' as const,
      category: 'penalty-deduction',
      icon: DollarSign,
      color: GLAMOUR_COLORS.warmGold,
      requesterName: employeeNames[(i + 30) % employeeNames.length],
      requesterId: `EMP${String(1060 + i).padStart(4, '0')}`,
      requesterRole: "Operations Manager",
      reason: penaltyReasons[i % penaltyReasons.length],
      serviceType: "Penalty Deduction"
    };
  }),
  // Salary Payouts
  {
    id: 'salary-001',
    requestId: '001',
    title: "Staff Salary Payout Approval",
    description: "Monthly salary disbursements for all staff members",
    submittedDate: '1 day ago',
    priority: 'High' as const,
    amount: '₹12.5L',
    status: 'pending' as const,
    category: 'salary-payout',
    icon: DollarSign,
    color: GLAMOUR_COLORS.gold,
    requesterName: "Rajesh Kumar",
    requesterId: "EMP0001",
    requesterRole: "HR Manager",
    reason: "Monthly payroll processing for December 2024",
    serviceType: "Staff Salary"
  },
  // Regular Vendor Payments
  ...Array.from({ length: 9 }, (_, i) => {
    const vendorTypes = [
      "Hair Product Supplier", "Equipment Maintenance", "Cleaning Service Provider",
      "Beauty Product Distributor", "Spa Equipment Supplier", "Marketing Agency",
      "Software Service Provider", "Utility Provider", "Insurance Company"
    ];

    return {
      id: `vendor-payment-${i + 1}`,
      requestId: String(i + 1).padStart(3, '0'),
      title: "Vendor Payment Approval",
      description: `Payment release for vendor services`,
      submittedDate: `${i + 1} days ago`,
      priority: 'Medium' as const,
      amount: `₹${45000 + (i * 5000)}`,
      status: 'pending' as const,
      category: 'vendor-payment',
      icon: DollarSign,
      color: GLAMOUR_COLORS.warmGold,
      requesterName: employeeNames[(i + 12) % employeeNames.length],
      requesterId: `EMP${String(1037 + i).padStart(4, '0')}`,
      requesterRole: "Procurement Manager",
      reason: `Monthly payment for ${vendorTypes[i % vendorTypes.length]} services`,
      customerName: vendorTypes[i % vendorTypes.length],
      customerId: `VEND${String(3001 + i).padStart(4, '0')}`,
      serviceType: "Vendor Payment"
    };
  }),
  // Advance Vendor Payments
  ...Array.from({ length: 7 }, (_, i) => {
    const advanceReasons = [
      "Advance payment for bulk product order",
      "Equipment installation advance payment",
      "Marketing campaign setup costs",
      "Software development advance",
      "Renovation project advance payment",
      "Seasonal inventory advance",
      "Event sponsorship advance"
    ];

    return {
      id: `advance-payment-${i + 1}`,
      requestId: String(i + 1).padStart(3, '0'),
      title: "Advance Payment Approval (Vendor)",
      description: `Advance payment for upcoming project/services`,
      submittedDate: `${i + 2} days ago`,
      priority: 'High' as const,
      amount: `₹${25000 + (i * 10000)}`,
      status: 'pending' as const,
      category: 'advance-payment',
      icon: DollarSign,
      color: GLAMOUR_COLORS.goldAccent,
      requesterName: employeeNames[(i + 40) % employeeNames.length],
      requesterId: `EMP${String(1070 + i).padStart(4, '0')}`,
      requesterRole: "Finance Manager",
      reason: advanceReasons[i % advanceReasons.length],
      customerName: `Premium Vendor ${String(i + 1).padStart(2, '0')}`,
      customerId: `VEND${String(3100 + i).padStart(4, '0')}`,
      serviceType: "Advance Payment"
    };
  }),
  // Expense Reimbursements
  ...Array.from({ length: 12 }, (_, i) => {
    const expenseTypes = [
      "Travel expenses for client meeting",
      "Mobile phone bill reimbursement",
      "Office supplies and stationery",
      "Training course fees",
      "Client entertainment expenses",
      "Vehicle maintenance costs",
      "Software subscription renewal",
      "Marketing material printing",
      "Professional certification fees",
      "Medical expenses reimbursement",
      "Internet and communication costs",
      "Equipment purchase for workstation"
    ];

    return {
      id: `expense-${i + 1}`,
      requestId: String(i + 1).padStart(3, '0'),
      title: "Expense Reimbursement Approval",
      description: `Reimbursement for work-related expenses`,
      submittedDate: `${i + 1} days ago`,
      priority: 'Low' as const,
      amount: `₹${2000 + (i * 1500)}`,
      status: 'pending' as const,
      category: 'expense-reimbursement',
      icon: DollarSign,
      color: GLAMOUR_COLORS.gold,
      requesterName: employeeNames[(i + 50) % employeeNames.length],
      requesterId: `EMP${String(1080 + i).padStart(4, '0')}`,
      requesterRole: i % 2 === 0 ? "Senior Stylist" : "Receptionist",
      reason: expenseTypes[i % expenseTypes.length],
      serviceType: "Expense Reimbursement"
    };
  })
];

const FinanceApprovalsPage = () => {
  const { theme } = useTheme();
  const colors = getGlamourColors(theme);

  // Search and filter state
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedPriority, setSelectedPriority] = useState("all");
  const [selectedRequest, setSelectedRequest] = useState<FinanceRequest | null>(null);
  const [showModal, setShowModal] = useState(false);

  // Filter categories
  const categories = [
    { value: "all", label: "All Approvals" },
    { value: "customer-refund", label: "Customer Refund Approval" },
    { value: "partial-refund", label: "Partial Refund Approval" },
    { value: "discount-service", label: "Discount / Complimentary Service Approval" },
    { value: "special-offer", label: "Special Offer Override Approval" },
    { value: "salary-payout", label: "Staff Salary Payout Approval" },
    { value: "commission-incentive", label: "Commission / Incentive Approval" },
    { value: "penalty-deduction", label: "Penalty / Fine Deduction Approval" },
    { value: "vendor-payment", label: "Vendor Payment Approval" },
    { value: "advance-payment", label: "Advance Payment Approval (Vendor)" },
    { value: "expense-reimbursement", label: "Expense Reimbursement Approval" },
  ];

  // Priority options
  const priorities = [
    { value: "all", label: "All Priorities" },
    { value: "High", label: "High Priority" },
    { value: "Medium", label: "Medium Priority" },
    { value: "Low", label: "Low Priority" },
  ];

  // Filtered requests based on search, category, and priority
  const filteredRequests = useMemo(() => {
    let filtered = financeRequests;

    // Apply category filter
    if (selectedCategory !== "all") {
      switch (selectedCategory) {
        case "customer-refund":
          filtered = filtered.filter(request => request.title === "Customer Refund Approval");
          break;
        case "partial-refund":
          filtered = filtered.filter(request => request.title === "Partial Refund Approval");
          break;
        case "discount-service":
          filtered = filtered.filter(request => request.title === "Discount / Complimentary Service Approval");
          break;
        case "special-offer":
          filtered = filtered.filter(request => request.title === "Special Offer Override Approval");
          break;
        case "salary-payout":
          filtered = filtered.filter(request => request.title === "Staff Salary Payout Approval");
          break;
        case "commission-incentive":
          filtered = filtered.filter(request => request.title === "Commission / Incentive Approval");
          break;
        case "penalty-deduction":
          filtered = filtered.filter(request => request.title === "Penalty / Fine Deduction Approval");
          break;
        case "vendor-payment":
          filtered = filtered.filter(request => request.title === "Vendor Payment Approval");
          break;
        case "advance-payment":
          filtered = filtered.filter(request => request.title === "Advance Payment Approval (Vendor)");
          break;
        case "expense-reimbursement":
          filtered = filtered.filter(request => request.title === "Expense Reimbursement Approval");
          break;
      }
    }

    // Apply priority filter
    if (selectedPriority !== "all") {
      filtered = filtered.filter(request => request.priority === selectedPriority);
    }

    // Apply search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(request =>
        request.title.toLowerCase().includes(query) ||
        request.description.toLowerCase().includes(query) ||
        request.requestId.toLowerCase().includes(query) ||
        request.requesterName.toLowerCase().includes(query) ||
        request.reason.toLowerCase().includes(query)
      );
    }

    return filtered;
  }, [searchQuery, selectedCategory, selectedPriority]);

  // Handle request click to open modal
  const handleRequestClick = (request: FinanceRequest) => {
    setSelectedRequest(request);
    setShowModal(true);
  };

  // Approval actions - now submits to centralized Admin Approval Center
  const handleApprove = (requestId: string) => {
    const request = financeRequests.find(r => r.id === requestId);
    if (!request) return;

    try {
      // Determine the type of finance request and submit to appropriate service
      if (request.category === 'Customer Refunds') {
        FinanceApprovalService.submitRefundRequest(
          request.customerId || 'CUST001',
          request.customerName || 'Unknown Customer',
          parseFloat(request.amount.replace('$', '')),
          request.reason
        );
      } else if (request.category === 'Service Discounts') {
        FinanceApprovalService.submitDiscountApproval(
          request.requesterId,
          request.requesterName,
          15, // Mock discount percentage
          request.serviceType || 'General Service',
          request.reason
        );
      } else if (request.category === 'Salary Adjustments') {
        FinanceApprovalService.submitSalaryApproval(
          request.requesterId,
          request.requesterName,
          50000, // Mock new salary
          45000, // Mock current salary
          '2024-12-01' // Mock effective date
        );
      } else {
        // Default to vendor payment
        FinanceApprovalService.submitVendorPayment(
          'VEND001', // Mock vendor ID
          'Beauty Supply Co.', // Mock vendor name
          parseFloat(request.amount.replace('$', '')),
          `INV-${Date.now()}`, // Mock invoice number
          '2024-12-15' // Mock due date
        );
      }

      toast.success('Finance request submitted to Admin Approval Center');
      setShowModal(false);
      setSelectedRequest(null);
    } catch {
      toast.error('Failed to submit approval request');
    }
  };

  const handleReject = (requestId: string) => {
    const request = financeRequests.find(r => r.id === requestId);
    if (!request) return;

    try {
      // For rejection, we still submit to centralized queue but with different handling
      if (request.category === 'Customer Refunds') {
        FinanceApprovalService.submitRefundRequest(
          request.customerId || 'CUST001',
          request.customerName || 'Unknown Customer',
          parseFloat(request.amount.replace('$', '')),
          `Rejection: ${request.reason}`
        );
      } else {
        // Default handling for other types
        FinanceApprovalService.submitVendorPayment(
          'VEND001',
          'Beauty Supply Co.',
          parseFloat(request.amount.replace('$', '')),
          `REJ-${Date.now()}`,
          '2024-12-15'
        );
      }

      toast.success('Finance request submitted to Admin Approval Center');
      setShowModal(false);
      setSelectedRequest(null);
    } catch {
      toast.error('Failed to submit approval request');
    }
  };

  return (
    <div className="h-screen overflow-hidden px-4 sm:px-6 lg:px-10" style={getBackgroundStyle(theme)}>
      <div className="mx-auto max-w-6xl h-full flex flex-col py-4">
        {/* Header */}
        <section className="flex-shrink-0 overflow-hidden rounded-3xl border p-6 text-white shadow-2xl mb-4" style={{
          background: "linear-gradient(135deg, #D4AF37, #BF9B63, #C8A45A)",
          borderColor: "rgba(212,175,55,0.3)"
        }}>
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-white/70">Salon Finance Tower</p>
              <h1 className="mt-1 text-2xl font-black tracking-tight">Strategic Cash & Retail Control</h1>
              <p className="mt-2 max-w-2xl text-white/80 text-sm">
              Real-time visibility across salon expenses, stylist commissions, vendor payouts, and franchise CAPEX.
              </p>
            </div>
        </section>

        {/* Search and Filter Bar */}
        <section className="flex-shrink-0 rounded-3xl p-4 shadow-lg mb-4" style={getGlassCard(theme)}>
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between mb-6">
            <div className="flex-1 max-w-md">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4" style={{ color: colors.textMuted }} />
                <input
                  type="text"
                  placeholder="Search approvals..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 rounded-xl border transition-all"
                  style={{
                    backgroundColor: colors.headerPanel,
                    borderColor: colors.border,
                    color: colors.text
                  }}
                />
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Filter className="h-4 w-4" style={{ color: colors.textMuted }} />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-2 rounded-xl border transition-all"
                style={{
                  backgroundColor: colors.headerPanel,
                  borderColor: colors.border,
                  color: colors.text
                }}
              >
                {categories.map(category => (
                  <option key={category.value} value={category.value}>
                    {category.label}
                  </option>
                ))}
              </select>
              <select
                value={selectedPriority}
                onChange={(e) => setSelectedPriority(e.target.value)}
                className="px-4 py-2 rounded-xl border transition-all"
                style={{
                  backgroundColor: colors.headerPanel,
                  borderColor: colors.border,
                  color: colors.text
                }}
              >
                {priorities.map(priority => (
                  <option key={priority.value} value={priority.value}>
                    {priority.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold" style={{ color: colors.text }}>
              Finance & Money Approvals
            </h2>
            <span className="text-sm" style={{ color: colors.textMuted }}>
              {filteredRequests.length} pending requests
            </span>
          </div>
        </section>

        {/* Requests List */}
        <section className="flex-1 rounded-3xl p-6 shadow-lg overflow-hidden flex flex-col" style={getGlassCard(theme)}>
          <div className="flex-1 overflow-y-auto space-y-4">
            {filteredRequests.length > 0 ? (
              filteredRequests.map((request) => (
                <div
                  key={request.id}
                  className="p-6 rounded-xl border cursor-pointer hover:shadow-lg transition-all duration-200 hover:-translate-y-1"
                  style={{
                    background: colors.headerPanel,
                    borderColor: colors.border
                  }}
                  onClick={() => handleRequestClick(request)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="p-3 rounded-xl" style={{ backgroundColor: request.color + '20' }}>
                        <request.icon className="h-6 w-6" style={{ color: request.color }} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-lg font-semibold" style={{ color: colors.text }}>
                            {request.title}
                          </h3>
                          <span className="px-3 py-1 text-xs font-medium rounded-full" style={{
                            backgroundColor: request.priority === 'High' ? '#fef3c7' : request.priority === 'Medium' ? '#dbeafe' : '#d1fae5',
                            color: request.priority === 'High' ? '#92400e' : request.priority === 'Medium' ? '#1e40af' : '#065f46'
                          }}>
                            {request.priority}
                          </span>
                        </div>
                        <p className="text-sm mb-2" style={{ color: colors.textMuted }}>
                          {request.description}
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm mb-3">
                          <div>
                            <span className="font-medium" style={{ color: colors.text }}>Requested by:</span>
                            <span style={{ color: colors.textMuted }}> {request.requesterName} ({request.requesterId})</span>
                          </div>
                          <div>
                            <span className="font-medium" style={{ color: colors.text }}>Reason:</span>
                            <span style={{ color: colors.textMuted }}> {request.reason.length > 40 ? request.reason.substring(0, 40) + '...' : request.reason}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-4 text-sm" style={{ color: colors.textMuted }}>
                          <span>Request #{request.requestId}</span>
                          <span>•</span>
                          <span>Submitted {request.submittedDate}</span>
                          {request.customerName && (
                            <>
                              <span>•</span>
                              <span>{request.customerName}</span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold mb-1" style={{ color: colors.text }}>
                        {request.amount}
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-1 text-xs font-medium rounded-full" style={{
                          backgroundColor: request.color + '20',
                          color: request.color
                        }}>
                          {request.status}
                        </span>
                        <div className="flex gap-2">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleRequestClick(request);
                            }}
                            className="flex items-center gap-2 px-4 py-2 text-sm rounded-lg transition-all hover:opacity-80"
                            style={{ backgroundColor: GLAMOUR_COLORS.gold, color: 'white' }}
                          >
                            View Details
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-12">
                <p className="text-lg" style={{ color: colors.textMuted }}>
                  No requests found matching your search criteria.
                </p>
              </div>
            )}
          </div>
        </section>

        {/* Demo: Submit Finance Approval Requests */}
        <section className="rounded-3xl p-6 shadow-lg" style={getGlassCard(theme)}>
          <h2 className="text-xl font-semibold mb-6" style={{ color: colors.text }}>
            Demo: Submit Finance Approval Requests
          </h2>
          <p className="text-sm mb-4" style={{ color: colors.textMuted }}>
            Click these buttons to submit different types of finance approval requests to the centralized Admin Approval Center
          </p>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <button
              onClick={() => {
                FinanceApprovalService.submitRefundRequest(
                  'CUST001', 'Sarah Johnson', 150, 'Service dissatisfaction - color not matching request'
                );
                toast.success('Refund request submitted to Admin Approval Center');
              }}
              className="p-4 rounded-xl border-2 border-dashed transition-all hover:border-solid hover:shadow-md"
              style={{ borderColor: GLAMOUR_COLORS.gold, backgroundColor: theme === "dark" ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.8)" }}
            >
              <DollarSign className="h-6 w-6 mb-2 mx-auto" style={{ color: GLAMOUR_COLORS.gold }} />
              <p className="text-sm font-medium" style={{ color: colors.text }}>Submit Refund Request</p>
            </button>

            <button
              onClick={() => {
                FinanceApprovalService.submitDiscountApproval(
                  'EMP002', 'Mike Chen', 25, 'Hair Coloring Service', 'VIP customer loyalty program'
                );
                toast.success('Discount approval submitted to Admin Approval Center');
              }}
              className="p-4 rounded-xl border-2 border-dashed transition-all hover:border-solid hover:shadow-md"
              style={{ borderColor: GLAMOUR_COLORS.warmGold, backgroundColor: theme === "dark" ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.8)" }}
            >
              <CheckCircle className="h-6 w-6 mb-2 mx-auto" style={{ color: GLAMOUR_COLORS.warmGold }} />
              <p className="text-sm font-medium" style={{ color: colors.text }}>Submit Discount Approval</p>
            </button>

            <button
              onClick={() => {
                FinanceApprovalService.submitSalaryApproval(
                  'EMP003', 'Emma Davis', 55000, 50000, '2024-12-01'
                );
                toast.success('Salary change submitted to Admin Approval Center');
              }}
              className="p-4 rounded-xl border-2 border-dashed transition-all hover:border-solid hover:shadow-md"
              style={{ borderColor: GLAMOUR_COLORS.goldAccent, backgroundColor: theme === "dark" ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.8)" }}
            >
              <DollarSign className="h-6 w-6 mb-2 mx-auto" style={{ color: GLAMOUR_COLORS.goldAccent }} />
              <p className="text-sm font-medium" style={{ color: colors.text }}>Submit Salary Approval</p>
            </button>

            <button
              onClick={() => {
                FinanceApprovalService.submitVendorPayment(
                  'VEND001', 'Beauty Supply Co.', 2500, 'INV-2024-001', '2024-12-15'
                );
                toast.success('Vendor payment submitted to Admin Approval Center');
              }}
              className="p-4 rounded-xl border-2 border-dashed transition-all hover:border-solid hover:shadow-md"
              style={{ borderColor: GLAMOUR_COLORS.gold, backgroundColor: theme === "dark" ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.8)" }}
            >
              <DollarSign className="h-6 w-6 mb-2 mx-auto" style={{ color: GLAMOUR_COLORS.gold }} />
              <p className="text-sm font-medium" style={{ color: colors.text }}>Submit Vendor Payment</p>
            </button>
          </div>
          <p className="text-xs mt-4 text-center" style={{ color: colors.textMuted }}>
            All finance requests go to the centralized Admin Approval Center for unified control
          </p>
        </section>

        {/* Request Detail Modal */}
        {showModal && selectedRequest && (
          <>
            {/* Backdrop */}
            <div className="fixed inset-0 z-40 bg-black/10 backdrop-blur-[2px]" onClick={() => {
              setShowModal(false);
              setSelectedRequest(null);
            }} />

            {/* Modal Content */}
            <div className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden p-1 sm:p-4">
              <div
                className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl shadow-2xl animate-in zoom-in-95 duration-200 p-6"
                style={getGlassCard(theme)}
                onClick={(e) => e.stopPropagation()}
              >
              {/* Modal Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div
                    className="p-3 rounded-xl"
                    style={{ backgroundColor: selectedRequest.color + '20' }}
                  >
                    <selectedRequest.icon className="h-6 w-6" style={{ color: selectedRequest.color }} />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold" style={{ color: colors.text }}>
                      {selectedRequest.title}
                    </h3>
                    <p className="text-sm" style={{ color: colors.textMuted }}>
                      Request #{selectedRequest.requestId}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setShowModal(false);
                    setSelectedRequest(null);
                  }}
                  className="p-2 rounded-lg hover:bg-opacity-20"
                  style={{ color: colors.textMuted }}
                >
                  ✕
                </button>
              </div>

              {/* Request Details */}
              <div className="space-y-6">
                {/* Main Request Info */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 rounded-xl" style={{ background: colors.headerPanel, border: `1px solid ${colors.border}` }}>
                    <h4 className="text-sm font-medium mb-2" style={{ color: colors.textMuted }}>Amount</h4>
                    <p className="text-2xl font-bold" style={{ color: colors.text }}>{selectedRequest.amount}</p>
                  </div>
                  <div className="p-4 rounded-xl" style={{ background: colors.headerPanel, border: `1px solid ${colors.border}` }}>
                    <h4 className="text-sm font-medium mb-2" style={{ color: colors.textMuted }}>Priority</h4>
                    <span className="px-3 py-1 text-sm font-medium rounded-full" style={{
                      backgroundColor: selectedRequest.priority === 'High' ? '#fef3c7' : selectedRequest.priority === 'Medium' ? '#dbeafe' : '#d1fae5',
                      color: selectedRequest.priority === 'High' ? '#92400e' : selectedRequest.priority === 'Medium' ? '#1e40af' : '#065f46'
                    }}>
                      {selectedRequest.priority}
                    </span>
                  </div>
                  <div className="p-4 rounded-xl" style={{ background: colors.headerPanel, border: `1px solid ${colors.border}` }}>
                    <h4 className="text-sm font-medium mb-2" style={{ color: colors.textMuted }}>Status</h4>
                    <span className="px-3 py-1 text-sm font-medium rounded-full" style={{
                      backgroundColor: selectedRequest.color + '20',
                      color: selectedRequest.color
                    }}>
                      {selectedRequest.status}
                    </span>
                  </div>
                </div>

                {/* Requester Information */}
                <div className="p-4 rounded-xl" style={{ background: colors.headerPanel, border: `1px solid ${colors.border}` }}>
                  <h4 className="text-lg font-semibold mb-4" style={{ color: colors.text }}>Requester Information</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <h5 className="text-sm font-medium mb-1" style={{ color: colors.textMuted }}>Name</h5>
                      <p className="text-base font-medium" style={{ color: colors.text }}>{selectedRequest.requesterName}</p>
                    </div>
                    <div>
                      <h5 className="text-sm font-medium mb-1" style={{ color: colors.textMuted }}>Employee ID</h5>
                      <p className="text-base font-medium" style={{ color: colors.text }}>{selectedRequest.requesterId}</p>
                    </div>
                    <div>
                      <h5 className="text-sm font-medium mb-1" style={{ color: colors.textMuted }}>Role</h5>
                      <p className="text-base" style={{ color: colors.text }}>{selectedRequest.requesterRole}</p>
                    </div>
                    <div>
                      <h5 className="text-sm font-medium mb-1" style={{ color: colors.textMuted }}>Submitted</h5>
                      <p className="text-base" style={{ color: colors.text }}>{selectedRequest.submittedDate}</p>
                    </div>
                  </div>
                </div>

                {/* Customer/Vendor Information */}
                {(selectedRequest.customerName || selectedRequest.customerId) && (
                  <div className="p-4 rounded-xl" style={{ background: colors.headerPanel, border: `1px solid ${colors.border}` }}>
                    <h4 className="text-lg font-semibold mb-4" style={{ color: colors.text }}>
                      {selectedRequest.category === 'payments' && selectedRequest.serviceType === 'Vendor Payment' ? 'Vendor Information' : 'Customer Information'}
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {selectedRequest.customerName && (
                        <div>
                          <h5 className="text-sm font-medium mb-1" style={{ color: colors.textMuted }}>Name</h5>
                          <p className="text-base font-medium" style={{ color: colors.text }}>{selectedRequest.customerName}</p>
                        </div>
                      )}
                      {selectedRequest.customerId && (
                        <div>
                          <h5 className="text-sm font-medium mb-1" style={{ color: colors.textMuted }}>ID</h5>
                          <p className="text-base font-medium" style={{ color: colors.text }}>{selectedRequest.customerId}</p>
                        </div>
                      )}
                      {selectedRequest.serviceType && (
                        <div className="md:col-span-2">
                          <h5 className="text-sm font-medium mb-1" style={{ color: colors.textMuted }}>Service Type</h5>
                          <p className="text-base" style={{ color: colors.text }}>{selectedRequest.serviceType}</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Request Reason */}
                <div className="p-4 rounded-xl" style={{ background: colors.headerPanel, border: `1px solid ${colors.border}` }}>
                  <h4 className="text-lg font-semibold mb-4" style={{ color: colors.text }}>Request Details</h4>
                  <div className="space-y-3">
                    <div>
                      <h5 className="text-sm font-medium mb-2" style={{ color: colors.textMuted }}>Reason for Request</h5>
                      <p className="text-base" style={{ color: colors.text }}>{selectedRequest.reason}</p>
                    </div>
                    <div>
                      <h5 className="text-sm font-medium mb-2" style={{ color: colors.textMuted }}>Description</h5>
                      <p className="text-base" style={{ color: colors.text }}>{selectedRequest.description}</p>
                    </div>
                  </div>
                </div>

                {/* Processing Information */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 rounded-xl text-center" style={{ background: colors.headerPanel, border: `1px solid ${colors.border}` }}>
                    <div className="text-2xl mb-2">🏢</div>
                    <p className="text-sm font-medium" style={{ color: colors.text }}>Finance Department</p>
                    <p className="text-xs" style={{ color: colors.textMuted }}>Processing Dept</p>
                  </div>
                  <div className="p-4 rounded-xl text-center" style={{ background: colors.headerPanel, border: `1px solid ${colors.border}` }}>
                    <div className="text-2xl mb-2">⏰</div>
                    <p className="text-sm font-medium" style={{ color: colors.text }}>
                      {selectedRequest.priority === 'High' ? '2-4 hours' : selectedRequest.priority === 'Medium' ? '24-48 hours' : '3-5 days'}
                    </p>
                    <p className="text-xs" style={{ color: colors.textMuted }}>Processing Time</p>
                  </div>
                  <div className="p-4 rounded-xl text-center" style={{ background: colors.headerPanel, border: `1px solid ${colors.border}` }}>
                    <div className="text-2xl mb-2">📋</div>
                    <p className="text-sm font-medium" style={{ color: colors.text }}>
                      {parseFloat(selectedRequest.amount.replace('₹', '').replace('L', '00000').replace('K', '000')) <= 10000 ? 'Auto-approved' : 'Manual Review'}
                    </p>
                    <p className="text-xs" style={{ color: colors.textMuted }}>
                      {parseFloat(selectedRequest.amount.replace('₹', '').replace('L', '00000').replace('K', '000')) <= 10000 ? 'Under ₹10,000' : 'Over ₹10,000'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Modal Actions */}
              <div className="flex flex-col sm:flex-row gap-3 mt-8 pt-6 border-t" style={{ borderColor: colors.border }}>
                <button
                  onClick={() => {
                    setShowModal(false);
                    setSelectedRequest(null);
                  }}
                  className="px-6 py-3 text-sm rounded-xl border transition-all hover:opacity-80 order-3 sm:order-1"
                  style={{ borderColor: colors.border, color: colors.text }}
                >
                  Close & Review Later
                </button>
                <div className="flex gap-3 order-1 sm:order-2 flex-1 sm:flex-none">
                  <button
                    onClick={() => handleReject(selectedRequest.id)}
                    className="flex-1 px-6 py-3 text-sm rounded-xl border transition-all hover:bg-red-50 dark:hover:bg-red-900/20"
                    style={{ borderColor: '#dc2626', color: '#dc2626' }}
                  >
                    Reject Request
                  </button>
                  <button
                    onClick={() => handleApprove(selectedRequest.id)}
                    className="flex-1 px-6 py-3 text-sm rounded-xl transition-all hover:opacity-90"
                    style={{ backgroundColor: GLAMOUR_COLORS.gold, color: 'white' }}
                  >
                    Approve Request
                  </button>
                </div>
                <div className="text-center text-xs order-2 sm:order-3" style={{ color: colors.textMuted }}>
                  Request #{selectedRequest.requestId} • {selectedRequest.amount}
                </div>
              </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default FinanceApprovalsPage;
