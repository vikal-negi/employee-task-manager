/*
 * Admin Approval Center Dummy Data
 *
 * This file contains sample approval requests for testing the Mission Control Center.
 * Can be safely deleted when real data is available.
 */

import { ApprovalRequest, Priority, LinkedModule } from '@/lib/approvalQueueStore';

// Sample approval requests for different modules
export const sampleApprovalRequests: Omit<ApprovalRequest, 'requestId' | 'status' | 'createdAt' | 'updatedAt'>[] = [
  // HR Approvals - Requested by Staff
  {
    title: 'New Staff Hire - Senior Stylist',
    description: 'Hiring request for Sarah Johnson as Senior Stylist. 8 years experience, excellent portfolio.',
    requestType: 'new_staff_approval',
    requestedBy: 'Staff',
    linkedModule: 'HR',
    priority: 'High',
    amount: 55000,
    metadata: {
      employeeName: 'Sarah Johnson',
      role: 'Senior Stylist',
      department: 'Beauty Services',
      experience: '8 years',
      salary: 55000,
      startDate: '2024-12-15',
      impact: 'New recurring salary cost of ₹55,000/month'
    }
  },
  {
    title: 'Salary Increase - Lead Technician',
    description: 'Performance-based salary adjustment for Mike Davis, Lead Hair Technician.',
    requestType: 'role_change_approval',
    requestedBy: 'Staff',
    linkedModule: 'HR',
    priority: 'Normal',
    amount: 8500,
    metadata: {
      employeeName: 'Mike Davis',
      currentRole: 'Hair Technician',
      newRole: 'Lead Hair Technician',
      salaryIncrease: 8500,
      performanceRating: 'Excellent',
      impact: 'Salary increase of ₹8,500/month'
    }
  },
  {
    title: 'Termination - Performance Issues',
    description: 'Termination request for Alex Thompson due to repeated performance issues.',
    requestType: 'termination_approval',
    requestedBy: 'Staff',
    linkedModule: 'HR',
    priority: 'High',
    metadata: {
      employeeName: 'Alex Thompson',
      role: 'Junior Stylist',
      reason: 'Performance Issues',
      noticePeriod: '2 weeks'
    }
  },

  // Finance Approvals
  {
    title: 'Service Refund - Customer Dissatisfaction',
    description: 'Full refund request for premium hair treatment service. Customer reported severe allergic reaction.',
    requestType: 'refund_approval',
    requestedBy: 'Frontdesk',
    linkedModule: 'Finance',
    priority: 'Critical',
    amount: 250,
    metadata: {
      customerName: 'Jennifer Walsh',
      serviceType: 'Premium Hair Treatment',
      reason: 'Allergic Reaction',
      originalAmount: 250,
      refundType: 'Full Refund',
      impact: 'Full refund of ₹250 to customer'
    }
  },
  {
    title: 'Bulk Product Purchase',
    description: 'Monthly bulk purchase of premium hair care products from supplier.',
    requestType: 'vendor_payment_approval',
    requestedBy: 'Staff',
    linkedModule: 'Finance',
    priority: 'Normal',
    amount: 12500,
    metadata: {
      vendorName: 'Premium Beauty Supplies Inc.',
      items: 'Hair care products (shampoos, conditioners, treatments)',
      quantity: 500,
      paymentTerms: 'Net 30 days',
      impact: 'Payment of ₹75,000 for inventory procurement'
    }
  },
  {
    title: 'Staff Commission Adjustment',
    description: 'Bonus commission payout for exceptional sales performance this quarter.',
    requestType: 'salary_payout_approval',
    requestedBy: 'Staff',
    linkedModule: 'Finance',
    priority: 'Normal',
    amount: 3200,
    metadata: {
      employeeName: 'Emma Thompson',
      role: 'Senior Stylist',
      commissionType: 'Performance Bonus',
      period: 'Q4 2024',
      impact: 'Bonus payment of ₹25,000'
    }
  },

  // Attendance/ESS Approvals - Employee requests from Staff
  {
    title: 'Emergency Leave - Family Emergency',
    description: 'Urgent 3-day leave request due to family medical emergency.',
    requestType: 'leave_request_approval',
    requestedBy: 'Staff',
    linkedModule: 'ESS',
    priority: 'Critical',
    metadata: {
      employeeName: 'James Wilson',
      leaveType: 'Emergency Leave',
      duration: '3 days',
      reason: 'Family Medical Emergency',
      dates: 'Dec 20-22, 2024'
    }
  },
  {
    title: 'Overtime Approval - Event Coverage',
    description: 'Overtime request for weekend wedding event coverage.',
    requestType: 'overtime_approval',
    requestedBy: 'Staff',
    linkedModule: 'ESS',
    priority: 'High',
    amount: 480,
    metadata: {
      employeeName: 'Rachel Green',
      overtimeHours: 12,
      eventType: 'Wedding Reception',
      date: 'Dec 18, 2024',
      rate: 40,
      impact: 'Overtime payment of ₹480 for 12 hours'
    }
  },
  {
    title: 'Attendance Correction - System Error',
    description: 'Clock-in system malfunction caused incorrect time recording.',
    requestType: 'manual_attendance_correction',
    requestedBy: 'Staff',
    linkedModule: 'ESS',
    priority: 'Normal',
    metadata: {
      employeeName: 'David Brown',
      issue: 'System Error',
      incorrectTime: '9:15 AM',
      correctTime: '8:45 AM',
      date: 'Dec 15, 2024'
    }
  },

  // Inventory Approvals
  {
    title: 'Emergency Product Restock',
    description: 'Urgent restock of popular hair dye colors - running critically low.',
    requestType: 'emergency_purchase_approval',
    requestedBy: 'Staff',
    linkedModule: 'Inventory',
    priority: 'Critical',
    amount: 3200,
    metadata: {
      items: 'Premium Hair Dyes (Burgundy, Platinum Blonde, Jet Black)',
      quantity: '50 units each',
      reason: 'Critical stock depletion',
      supplier: 'FastTrack Beauty Supplies',
      impact: 'Emergency purchase of ₹45,000 for critical stock'
    }
  },
  {
    title: 'Equipment Maintenance',
    description: 'Monthly maintenance contract renewal for salon equipment.',
    requestType: 'purchase_order_approval',
    requestedBy: 'Staff',
    linkedModule: 'Inventory',
    priority: 'Normal',
    amount: 2800,
    metadata: {
      serviceType: 'Equipment Maintenance Contract',
      provider: 'SalonTech Services',
      coverage: 'Hair dryers, styling chairs, washing stations',
      duration: '12 months',
      impact: 'Annual maintenance contract of ₹60,000'
    }
  },
  {
    title: 'Damaged Product Write-off',
    description: 'Write-off request for damaged hair products from recent delivery.',
    requestType: 'stock_write_off_approval',
    requestedBy: 'Staff',
    linkedModule: 'Inventory',
    priority: 'Normal',
    amount: 1200,
    metadata: {
      items: 'Various hair care products',
      quantity: '35 units',
      reason: 'Damaged in transit',
      supplier: 'Beauty Warehouse Ltd',
      impact: 'Write-off of ₹12,000 for damaged inventory'
    }
  },

  // Appointment Approvals
  {
    title: 'VIP Client Special Request',
    description: 'Celebrity client requesting private after-hours appointment.',
    requestType: 'vip_override_approval',
    requestedBy: 'Staff',
    linkedModule: 'Appointments',
    priority: 'Critical',
    metadata: {
      clientName: 'Victoria Beckham',
      requestType: 'After-hours appointment',
      preferredTime: '8:00 PM',
      serviceType: 'Full styling session',
      specialRequirements: 'Private session, premium products only',
      impact: 'Free service valued at ₹8,000'
    }
  },
  {
    title: 'Double Booking Resolution',
    description: 'Two premium clients requesting same time slot - need to resolve conflict.',
    requestType: 'double_booking_approval',
    requestedBy: 'Frontdesk',
    linkedModule: 'Appointments',
    priority: 'High',
    metadata: {
      timeSlot: '2:00 PM - 4:00 PM',
      client1: 'Mrs. Johnson (Regular VIP)',
      client2: 'Ms. Davis (New client)',
      stylist: 'Sarah Johnson',
      date: 'Dec 20, 2024'
    }
  },
  {
    title: 'Stylist Reassignment',
    description: 'Client requested specific stylist change due to scheduling conflict.',
    requestType: 'stylist_reassignment_approval',
    requestedBy: 'Frontdesk',
    linkedModule: 'Appointments',
    priority: 'Normal',
    metadata: {
      clientName: 'Dr. Amanda White',
      originalStylist: 'Mike Davis',
      requestedStylist: 'Emma Thompson',
      reason: 'Client preference',
      appointmentDate: 'Dec 22, 2024'
    }
  },

  // Ticketing Approvals - Customer complaints from Customer, internal actions from Staff
  {
    title: 'Customer Complaint - Poor Service Quality',
    description: 'Customer Elizabeth Carter filed formal complaint about rude staff behavior and poor service quality.',
    requestType: 'complaint_resolution_approval',
    requestedBy: 'Customer',
    linkedModule: 'Ticketing',
    priority: 'Critical',
    amount: 150,
    metadata: {
      ticketId: 'TICKET-2024-0123',
      customerName: 'Elizabeth Carter',
      complaintType: 'Service Quality & Staff Behavior',
      requestedCompensation: '$150 gift certificate',
      incidentDate: 'Dec 12, 2024',
      severity: 'High',
      impact: 'Gift certificate compensation of ₹150'
    }
  },
  {
    title: 'Staff Performance Warning',
    description: 'Formal warning for staff member involved in customer service incident.',
    requestType: 'staff_penalty_approval',
    requestedBy: 'Staff',
    linkedModule: 'Ticketing',
    priority: 'High',
    metadata: {
      employeeName: 'Alex Thompson',
      incidentType: 'Customer Service Issue',
      penaltyType: 'Formal Warning',
      ticketReference: 'TICKET-2024-0118'
    }
  },
  {
    title: 'Legal Consultation Required',
    description: 'Customer threatening legal action over alleged allergic reaction to treatment.',
    requestType: 'legal_medical_escalation',
    requestedBy: 'Staff',
    linkedModule: 'Ticketing',
    priority: 'Critical',
    metadata: {
      ticketId: 'TICKET-2024-0128',
      customerName: 'Robert Mitchell',
      incidentType: 'Alleged Allergic Reaction',
      legalThreat: 'Yes',
      medicalReport: 'Required',
      potentialLiability: 'High'
    }
  },

  // AI Safety Approvals
  {
    title: 'Medical Advice Response Review',
    description: 'AI generated response contains medical advice that requires doctor verification.',
    requestType: 'medical_response_approval',
    requestedBy: 'System',
    linkedModule: 'RAG',
    priority: 'Critical',
    metadata: {
      queryType: 'Medical Condition',
      userQuestion: 'Treatment for severe scalp irritation',
      aiResponse: 'Contains medical recommendations',
      doctorVerification: 'Required',
      riskLevel: 'High'
    }
  },
  {
    title: 'Aftercare Broadcast Alert',
    description: 'Emergency broadcast about product recall affecting recent clients.',
    requestType: 'aftercare_broadcast_approval',
    requestedBy: 'System',
    linkedModule: 'RAG',
    priority: 'Critical',
    metadata: {
      broadcastType: 'Emergency Alert',
      affectedClients: '25 recent clients',
      productIssue: 'Hair dye batch contamination',
      urgencyLevel: 'Immediate',
      communicationChannel: 'SMS + Email'
    }
  },
  {
    title: 'Sensitive Content Filtering',
    description: 'AI detected potentially harmful content in user query - requires blocking.',
    requestType: 'sensitive_answer_block',
    requestedBy: 'System',
    linkedModule: 'RAG',
    priority: 'High',
    metadata: {
      queryContent: 'Contains sensitive medical information',
      blockReason: 'Patient confidentiality breach risk',
      userIntent: 'Questionable',
      escalationRequired: 'Yes'
    }
  }
];

// Helper function to get sample data for specific modules
export const getSampleApprovalsByModule = (module: LinkedModule) => {
  return sampleApprovalRequests.filter(request => request.linkedModule === module);
};

export const getSampleApprovalsByPriority = (priority: Priority) => {
  return sampleApprovalRequests.filter(request => request.priority === priority);
};

export const getCriticalApprovals = () => {
  return sampleApprovalRequests.filter(request => request.priority === 'Critical');
};

// Summary statistics for dashboard
export const sampleApprovalStats = {
  totalPending: sampleApprovalRequests.length,
  criticalCount: sampleApprovalRequests.filter(r => r.priority === 'Critical').length,
  highCount: sampleApprovalRequests.filter(r => r.priority === 'High').length,
  normalCount: sampleApprovalRequests.filter(r => r.priority === 'Normal').length,
  totalValue: sampleApprovalRequests.reduce((sum, req) => sum + (req.amount || 0), 0)
};
