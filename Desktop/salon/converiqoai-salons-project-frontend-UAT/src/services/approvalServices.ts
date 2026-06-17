// Mock Approval Services - Unified interface for all modules to submit approval requests
import { useApprovalQueueStore } from '@/lib/approvalQueueStore';
import type {
  ApprovalType,
  Priority,
  RequestSource,
  LinkedModule,
  ApprovalRequest
} from '@/lib/approvalQueueStore';

// Base approval service interface
export interface ApprovalRequestData {
  requestType: ApprovalType;
  title: string;
  description: string;
  requestedBy: RequestSource;
  linkedModule: LinkedModule;
  amount?: number;
  priority?: Priority;
  metadata?: Record<string, unknown>;
}

// Core approval service functions
export class ApprovalService {
  private static store = useApprovalQueueStore.getState();

  static submitApprovalRequest(requestData: ApprovalRequestData): string {
    const requestId = this.store.addRequest({
      ...requestData,
      priority: requestData.priority || 'Normal',
    });

    // Trigger any real-time notifications here
    console.log(`Approval request submitted: ${requestId}`, requestData);

    return requestId;
  }

  static getRequestStatus(requestId: string): ApprovalRequest | undefined {
    return this.store.getRequestById(requestId);
  }

  static updateStore() {
    this.store = useApprovalQueueStore.getState();
  }
}

// Module-specific approval services

// ESS (Employee Self Service) Approvals
export class ESSApprovalService {
  static submitLeaveRequest(employeeId: string, employeeName: string, leaveType: string, days: number, reason: string): string {
    return ApprovalService.submitApprovalRequest({
      requestType: 'leave_request_approval',
      title: `${leaveType} Request - ${employeeName}`,
      description: `${employeeName} is requesting ${days} days of ${leaveType} leave. Reason: ${reason}`,
      requestedBy: 'Staff',
      linkedModule: 'ESS',
      priority: days > 5 ? 'High' : 'Normal',
      metadata: {
        employeeId,
        employeeName,
        leaveType,
        leaveDays: days,
        reason,
      },
    });
  }

  static submitOvertimeRequest(employeeId: string, employeeName: string, hours: number, reason: string, date: string): string {
    return ApprovalService.submitApprovalRequest({
      requestType: 'overtime_approval',
      title: `Overtime Request - ${employeeName}`,
      description: `${employeeName} is requesting approval for ${hours} overtime hours on ${date}. Reason: ${reason}`,
      requestedBy: 'Staff',
      linkedModule: 'ESS',
      priority: 'Normal',
      metadata: {
        employeeId,
        employeeName,
        overtimeHours: hours,
        reason,
        date,
      },
    });
  }

  static submitAttendanceCorrection(employeeId: string, employeeName: string, correctionType: string, date: string, reason: string): string {
    return ApprovalService.submitApprovalRequest({
      requestType: 'manual_attendance_correction',
      title: `Attendance Correction - ${employeeName}`,
      description: `${employeeName} is requesting ${correctionType} correction for ${date}. Reason: ${reason}`,
      requestedBy: 'Staff',
      linkedModule: 'ESS',
      priority: 'Normal',
      metadata: {
        employeeId,
        employeeName,
        correctionType,
        date,
        reason,
      },
    });
  }

  static submitShiftChange(employeeId: string, employeeName: string, fromShift: string, toShift: string, date: string): string {
    return ApprovalService.submitApprovalRequest({
      requestType: 'shift_change_approval',
      title: `Shift Change Request - ${employeeName}`,
      description: `${employeeName} wants to change shift from ${fromShift} to ${toShift} on ${date}`,
      requestedBy: 'Staff',
      linkedModule: 'ESS',
      priority: 'Normal',
      metadata: {
        employeeId,
        employeeName,
        fromShift,
        toShift,
        date,
      },
    });
  }
}

// Finance Approvals
export class FinanceApprovalService {
  static submitRefundRequest(customerId: string, customerName: string, amount: number, reason: string, ticketId?: string): string {
    return ApprovalService.submitApprovalRequest({
      requestType: 'refund_approval',
      title: `Refund Request - ${customerName}`,
      description: `Refund request for $${amount} to ${customerName}. Reason: ${reason}`,
      requestedBy: 'Frontdesk',
      linkedModule: 'Finance',
      amount,
      priority: amount > 500 ? 'High' : 'Normal',
      metadata: {
        customerId,
        customerName,
        reason,
        ticketId,
      },
    });
  }

  static submitDiscountApproval(employeeId: string, employeeName: string, discountPercent: number, service: string, reason: string): string {
    return ApprovalService.submitApprovalRequest({
      requestType: 'discount_approval',
      title: `Service Discount Approval - ${employeeName}`,
      description: `${employeeName} is requesting ${discountPercent}% discount on ${service}. Reason: ${reason}`,
      requestedBy: 'Staff',
      linkedModule: 'Finance',
      priority: discountPercent > 30 ? 'High' : 'Normal',
      metadata: {
        employeeId,
        employeeName,
        discountPercent,
        service,
        reason,
      },
    });
  }

  static submitSalaryApproval(employeeId: string, employeeName: string, newSalary: number, currentSalary: number, effectiveDate: string): string {
    return ApprovalService.submitApprovalRequest({
      requestType: 'salary_payout_approval',
      title: `Salary Change - ${employeeName}`,
      description: `Salary change from $${currentSalary} to $${newSalary} effective ${effectiveDate}`,
      requestedBy: 'System',
      linkedModule: 'Finance',
      amount: newSalary,
      priority: 'High',
      metadata: {
        employeeId,
        employeeName,
        currentSalary,
        newSalary,
        effectiveDate,
        changeAmount: newSalary - currentSalary,
      },
    });
  }

  static submitVendorPayment(vendorId: string, vendorName: string, amount: number, invoiceNumber: string, dueDate: string): string {
    return ApprovalService.submitApprovalRequest({
      requestType: 'vendor_payment_approval',
      title: `Vendor Payment - ${vendorName}`,
      description: `Payment of $${amount} to ${vendorName} for invoice ${invoiceNumber}, due ${dueDate}`,
      requestedBy: 'System',
      linkedModule: 'Finance',
      amount,
      priority: new Date(dueDate) < new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) ? 'High' : 'Normal',
      metadata: {
        vendorId,
        vendorName,
        invoiceNumber,
        dueDate,
      },
    });
  }
}

// Inventory Approvals
export class InventoryApprovalService {
  static submitPurchaseOrder(poNumber: string, vendorName: string, totalAmount: number, items: string[], requestedBy: string): string {
    return ApprovalService.submitApprovalRequest({
      requestType: 'purchase_order_approval',
      title: `Purchase Order Approval - ${poNumber}`,
      description: `PO ${poNumber} from ${vendorName} for $${totalAmount}. Items: ${items.join(', ')}`,
      requestedBy: 'Staff' as RequestSource,
      linkedModule: 'Inventory',
      amount: totalAmount,
      priority: totalAmount > 2000 ? 'High' : 'Normal',
      metadata: {
        poNumber,
        vendorName,
        items,
        requestedBy,
      },
    });
  }

  static submitEmergencyPurchase(productName: string, quantity: number, urgency: string, reason: string): string {
    return ApprovalService.submitApprovalRequest({
      requestType: 'emergency_purchase_approval',
      title: `Emergency Purchase - ${productName}`,
      description: `Emergency purchase of ${quantity} ${productName}. ${reason}`,
      requestedBy: 'Staff',
      linkedModule: 'Inventory',
      priority: 'Critical',
      metadata: {
        productName,
        quantity,
        urgency,
        reason,
      },
    });
  }

  static submitStockWriteOff(productId: string, productName: string, quantity: number, reason: string, value: number): string {
    return ApprovalService.submitApprovalRequest({
      requestType: 'stock_write_off_approval',
      title: `Stock Write-off - ${productName}`,
      description: `Write-off ${quantity} units of ${productName} valued at $${value}. Reason: ${reason}`,
      requestedBy: 'Staff',
      linkedModule: 'Inventory',
      amount: value,
      priority: value > 1000 ? 'High' : 'Normal',
      metadata: {
        productId,
        productName,
        quantity,
        reason,
        value,
      },
    });
  }
}

// Ticketing Approvals
export class TicketingApprovalService {
  static submitComplaintResolution(ticketId: string, customerName: string, complaintType: string, resolution: string): string {
    return ApprovalService.submitApprovalRequest({
      requestType: 'complaint_resolution_approval',
      title: `Complaint Resolution - ${customerName}`,
      description: `Resolution for ${complaintType} complaint from ${customerName}. Action: ${resolution}`,
      requestedBy: 'Staff',
      linkedModule: 'Ticketing',
      priority: complaintType.includes('urgent') || complaintType.includes('medical') ? 'Critical' : 'Normal',
      metadata: {
        ticketId,
        customerName,
        complaintType,
        resolution,
      },
    });
  }

  static submitTicketRefund(ticketId: string, customerName: string, amount: number, reason: string): string {
    return ApprovalService.submitApprovalRequest({
      requestType: 'ticket_refund_approval',
      title: `Ticket Refund - ${customerName}`,
      description: `Refund request for $${amount} from ticket ${ticketId}. Reason: ${reason}`,
      requestedBy: 'Staff',
      linkedModule: 'Ticketing',
      amount,
      priority: 'Normal',
      metadata: {
        ticketId,
        customerName,
        reason,
      },
    });
  }

  static submitStaffPenalty(employeeId: string, employeeName: string, penaltyType: string, severity: string, incident: string): string {
    return ApprovalService.submitApprovalRequest({
      requestType: 'staff_penalty_approval',
      title: `Staff Penalty - ${employeeName}`,
      description: `${severity} penalty for ${employeeName}: ${penaltyType}. Incident: ${incident}`,
      requestedBy: 'System',
      linkedModule: 'Ticketing',
      priority: severity === 'severe' ? 'Critical' : 'High',
      metadata: {
        employeeId,
        employeeName,
        penaltyType,
        severity,
        incident,
      },
    });
  }

  static submitLegalMedicalEscalation(ticketId: string, customerName: string, escalationType: string, details: string): string {
    return ApprovalService.submitApprovalRequest({
      requestType: 'legal_medical_escalation',
      title: `${escalationType} Escalation - ${customerName}`,
      description: `${escalationType} escalation required for ticket ${ticketId}. Details: ${details}`,
      requestedBy: 'System',
      linkedModule: 'Ticketing',
      priority: 'Critical',
      metadata: {
        ticketId,
        customerName,
        escalationType,
        details,
      },
    });
  }
}

// Appointment Approvals
export class AppointmentApprovalService {
  static submitVIPOverride(appointmentId: string, customerName: string, stylistName: string, overrideReason: string): string {
    return ApprovalService.submitApprovalRequest({
      requestType: 'vip_override_approval',
      title: `VIP Override - ${customerName}`,
      description: `VIP override requested for ${customerName} with ${stylistName}. Reason: ${overrideReason}`,
      requestedBy: 'Frontdesk',
      linkedModule: 'Appointments',
      priority: 'High',
      metadata: {
        appointmentId,
        customerName,
        stylistName,
        overrideReason,
      },
    });
  }

  static submitDoubleBooking(appointmentId: string, customerName: string, stylistName: string, conflictTime: string): string {
    return ApprovalService.submitApprovalRequest({
      requestType: 'double_booking_approval',
      title: `Double Booking - ${customerName}`,
      description: `Double booking requested for ${customerName} with ${stylistName} at ${conflictTime}`,
      requestedBy: 'Frontdesk',
      linkedModule: 'Appointments',
      priority: 'Critical',
      metadata: {
        appointmentId,
        customerName,
        stylistName,
        conflictTime,
      },
    });
  }

  static submitStylistReassignment(appointmentId: string, customerName: string, fromStylist: string, toStylist: string, reason: string): string {
    return ApprovalService.submitApprovalRequest({
      requestType: 'stylist_reassignment_approval',
      title: `Stylist Reassignment - ${customerName}`,
      description: `Reassign ${customerName} from ${fromStylist} to ${toStylist}. Reason: ${reason}`,
      requestedBy: 'Staff',
      linkedModule: 'Appointments',
      priority: 'Normal',
      metadata: {
        appointmentId,
        customerName,
        fromStylist,
        toStylist,
        reason,
      },
    });
  }

  static submitFreeService(appointmentId: string, customerName: string, serviceName: string, reason: string): string {
    return ApprovalService.submitApprovalRequest({
      requestType: 'free_service_approval',
      title: `Free Service - ${customerName}`,
      description: `Free ${serviceName} requested for ${customerName}. Reason: ${reason}`,
      requestedBy: 'Frontdesk',
      linkedModule: 'Appointments',
      priority: 'High',
      metadata: {
        appointmentId,
        customerName,
        serviceName,
        reason,
      },
    });
  }
}

// RAG / AI Safety Approvals
export class RAGApprovalService {
  static submitMedicalResponse(query: string, response: string, confidence: number, medicalCondition: string): string {
    return ApprovalService.submitApprovalRequest({
      requestType: 'medical_response_approval',
      title: `Medical Response Review`,
      description: `AI response for medical query about ${medicalCondition} (confidence: ${confidence}%). Requires human review.`,
      requestedBy: 'System',
      linkedModule: 'RAG',
      priority: confidence < 0.8 ? 'Critical' : 'High',
      metadata: {
        aiQuery: query,
        response,
        confidence,
        medicalCondition,
      },
    });
  }

  static submitAftercareBroadcast(message: string, targetAudience: string, triggerCondition: string): string {
    return ApprovalService.submitApprovalRequest({
      requestType: 'aftercare_broadcast_approval',
      title: `Aftercare Broadcast`,
      description: `Automated aftercare broadcast to ${targetAudience}. Trigger: ${triggerCondition}`,
      requestedBy: 'System',
      linkedModule: 'RAG',
      priority: 'Normal',
      metadata: {
        message,
        targetAudience,
        triggerCondition,
      },
    });
  }

  static submitSensitiveAnswerBlock(query: string, blockedReason: string, severity: string): string {
    return ApprovalService.submitApprovalRequest({
      requestType: 'sensitive_answer_block',
      title: `Sensitive Answer Blocked`,
      description: `AI blocked sensitive response. Reason: ${blockedReason}. Severity: ${severity}`,
      requestedBy: 'System',
      linkedModule: 'RAG',
      priority: severity === 'high' ? 'Critical' : 'High',
      metadata: {
        aiQuery: query,
        blockedReason,
        severity,
      },
    });
  }

  static submitDoctorEscalation(query: string, medicalCondition: string, urgency: string, patientInfo: string): string {
    return ApprovalService.submitApprovalRequest({
      requestType: 'doctor_escalation_approval',
      title: `Doctor Escalation Required`,
      description: `Medical query requires doctor escalation. Condition: ${medicalCondition}, Urgency: ${urgency}`,
      requestedBy: 'System',
      linkedModule: 'RAG',
      priority: 'Critical',
      metadata: {
        aiQuery: query,
        medicalCondition,
        urgency,
        patientInfo,
      },
    });
  }
}

// HR Approvals
export class HRApprovalService {
  static submitNewStaffApproval(employeeId: string, employeeName: string, position: string, department: string): string {
    return ApprovalService.submitApprovalRequest({
      requestType: 'new_staff_approval',
      title: `New Staff Approval - ${employeeName}`,
      description: `Approval required for new hire ${employeeName} as ${position} in ${department}`,
      requestedBy: 'System',
      linkedModule: 'HR',
      priority: 'High',
      metadata: {
        employeeId,
        employeeName,
        position,
        department,
      },
    });
  }

  static submitTerminationApproval(employeeId: string, employeeName: string, reason: string, lastDay: string): string {
    return ApprovalService.submitApprovalRequest({
      requestType: 'termination_approval',
      title: `Termination Approval - ${employeeName}`,
      description: `Termination approval for ${employeeName}. Reason: ${reason}, Last day: ${lastDay}`,
      requestedBy: 'System',
      linkedModule: 'HR',
      priority: 'Critical',
      metadata: {
        employeeId,
        employeeName,
        reason,
        lastDay,
      },
    });
  }

  static submitRoleChangeApproval(employeeId: string, employeeName: string, currentRole: string, newRole: string): string {
    return ApprovalService.submitApprovalRequest({
      requestType: 'role_change_approval',
      title: `Role Change - ${employeeName}`,
      description: `Role change for ${employeeName} from ${currentRole} to ${newRole}`,
      requestedBy: 'System',
      linkedModule: 'HR',
      priority: 'High',
      metadata: {
        employeeId,
        employeeName,
        currentRole,
        newRole,
      },
    });
  }
}

