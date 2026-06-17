// Global Approval Queue Store - Central Control Tower for all module approvals
import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';

// Approval Request Types
export type ApprovalType =
  // STAFF & HR
  | 'new_staff_approval'
  | 'salary_change_approval'
  | 'termination_approval'
  | 'role_change_approval'
  // LEAVES & ATTENDANCE
  | 'leave_request_approval'
  | 'overtime_approval'
  | 'manual_attendance_correction'
  | 'shift_change_approval'
  // FINANCE
  | 'refund_approval'
  | 'discount_approval'
  | 'salary_payout_approval'
  | 'commission_approval'
  | 'vendor_payment_approval'
  // INVENTORY
  | 'purchase_order_approval'
  | 'emergency_purchase_approval'
  | 'stock_write_off_approval'
  // APPOINTMENTS
  | 'vip_override_approval'
  | 'double_booking_approval'
  | 'stylist_reassignment_approval'
  | 'free_service_approval'
  // TICKETING
  | 'complaint_resolution_approval'
  | 'ticket_refund_approval'
  | 'staff_penalty_approval'
  | 'legal_medical_escalation'
  // AI / RAG SAFETY
  | 'medical_response_approval'
  | 'aftercare_broadcast_approval'
  | 'sensitive_answer_block'
  | 'doctor_escalation_approval';

export type Priority = 'Normal' | 'Medium' | 'High' | 'Critical';
export type RequestStatus = 'Pending' | 'Approved' | 'Rejected' | 'Escalated';
export type RequestSource = 'Staff' | 'Frontdesk' | 'System' | 'Customer';
export type LinkedModule =
  | 'ESS'
  | 'Finance'
  | 'Ticketing'
  | 'Inventory'
  | 'Appointments'
  | 'RAG'
  | 'HR'
  | 'Procurement';

export interface ApprovalRequest {
  requestId: string;
  requestType: ApprovalType;
  title: string;
  description: string;
  requestedBy: RequestSource;
  linkedModule: LinkedModule;
  amount?: number; // For finance-related requests
  priority: Priority;
  status: RequestStatus;
  managerNote?: string;
  createdAt: string;
  updatedAt: string;
  approvedBy?: string;
  approvedAt?: string;
  metadata?: Record<string, unknown>; // Additional request-specific data
}

// Store Interface
interface ApprovalQueueState {
  requests: ApprovalRequest[];

  // Actions
  addRequest: (request: Omit<ApprovalRequest, 'requestId' | 'createdAt' | 'updatedAt' | 'status'>) => string;
  approveRequest: (requestId: string, managerNote?: string, approvedBy?: string) => void;
  rejectRequest: (requestId: string, managerNote?: string, approvedBy?: string) => void;
  escalateRequest: (requestId: string, managerNote?: string, approvedBy?: string) => void;
  addNote: (requestId: string, note: string) => void;

  // Selectors
  getPendingRequests: () => ApprovalRequest[];
  getRequestsByModule: (module: LinkedModule) => ApprovalRequest[];
  getRequestsByType: (type: ApprovalType) => ApprovalRequest[];
  getRequestsByPriority: (priority: Priority) => ApprovalRequest[];
  getRequestById: (requestId: string) => ApprovalRequest | undefined;
  getPendingCount: () => number;
  getPendingCountByModule: (module: LinkedModule) => number;
  getPendingCountByType: (type: ApprovalType) => number;
  getCriticalRequests: () => ApprovalRequest[];

  // Bulk actions
  approveMultipleRequests: (requestIds: string[], managerNote?: string, approvedBy?: string) => void;
  rejectMultipleRequests: (requestIds: string[], managerNote?: string, approvedBy?: string) => void;

  // Cleanup
  clearCompletedRequests: () => void;
  clearOldRequests: (daysOld: number) => void;
}

// Helper functions
const generateRequestId = (): string => {
  return `REQ_${Date.now()}_${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
};

const getPriorityWeight = (priority: Priority): number => {
  switch (priority) {
    case 'Critical': return 3;
    case 'High': return 2;
    case 'Normal': return 1;
    default: return 1;
  }
};

// Store implementation
export const useApprovalQueueStore = create<ApprovalQueueState>()(
  devtools(
    persist(
      (set, get) => ({
        requests: [],

        addRequest: (requestData) => {
          const requestId = generateRequestId();
          const newRequest: ApprovalRequest = {
            ...requestData,
            requestId,
            status: 'Pending',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          };

          set((state) => ({
            requests: [...state.requests, newRequest],
          }));

          return requestId;
        },

        approveRequest: (requestId, managerNote, approvedBy) => {
          set((state) => ({
            requests: state.requests.map((req) =>
              req.requestId === requestId
                ? {
                    ...req,
                    status: 'Approved',
                    managerNote,
                    approvedBy,
                    approvedAt: new Date().toISOString(),
                    updatedAt: new Date().toISOString(),
                  }
                : req
            ),
          }));
        },

        rejectRequest: (requestId, managerNote, approvedBy) => {
          set((state) => ({
            requests: state.requests.map((req) =>
              req.requestId === requestId
                ? {
                    ...req,
                    status: 'Rejected',
                    managerNote,
                    approvedBy,
                    approvedAt: new Date().toISOString(),
                    updatedAt: new Date().toISOString(),
                  }
                : req
            ),
          }));
        },

        escalateRequest: (requestId, managerNote, approvedBy) => {
          set((state) => ({
            requests: state.requests.map((req) =>
              req.requestId === requestId
                ? {
                    ...req,
                    status: 'Escalated',
                    managerNote,
                    approvedBy,
                    approvedAt: new Date().toISOString(),
                    updatedAt: new Date().toISOString(),
                  }
                : req
            ),
          }));
        },

        addNote: (requestId, note) => {
          set((state) => ({
            requests: state.requests.map((req) =>
              req.requestId === requestId
                ? {
                    ...req,
                    managerNote: req.managerNote ? `${req.managerNote}\n${note}` : note,
                    updatedAt: new Date().toISOString(),
                  }
                : req
            ),
          }));
        },

        // Selectors
        getPendingRequests: () => {
          return get().requests
            .filter((req) => req.status === 'Pending')
            .sort((a, b) => {
              // Sort by priority (Critical > High > Normal), then by creation date
              const priorityDiff = getPriorityWeight(b.priority) - getPriorityWeight(a.priority);
              if (priorityDiff !== 0) return priorityDiff;
              return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
            });
        },

        getRequestsByModule: (module) => {
          return get().requests.filter((req) => req.linkedModule === module);
        },

        getRequestsByType: (type) => {
          return get().requests.filter((req) => req.requestType === type);
        },

        getRequestsByPriority: (priority) => {
          return get().requests.filter((req) => req.priority === priority);
        },

        getRequestById: (requestId) => {
          return get().requests.find((req) => req.requestId === requestId);
        },

        getPendingCount: () => {
          return get().requests.filter((req) => req.status === 'Pending').length;
        },

        getPendingCountByModule: (module) => {
          return get().requests.filter((req) => req.status === 'Pending' && req.linkedModule === module).length;
        },

        getPendingCountByType: (type) => {
          return get().requests.filter((req) => req.status === 'Pending' && req.requestType === type).length;
        },

        getCriticalRequests: () => {
          return get().requests.filter((req) => req.status === 'Pending' && req.priority === 'Critical');
        },

        // Bulk actions
        approveMultipleRequests: (requestIds, managerNote, approvedBy) => {
          const timestamp = new Date().toISOString();
          set((state) => ({
            requests: state.requests.map((req) =>
              requestIds.includes(req.requestId)
                ? {
                    ...req,
                    status: 'Approved',
                    managerNote,
                    approvedBy,
                    approvedAt: timestamp,
                    updatedAt: timestamp,
                  }
                : req
            ),
          }));
        },

        rejectMultipleRequests: (requestIds, managerNote, approvedBy) => {
          const timestamp = new Date().toISOString();
          set((state) => ({
            requests: state.requests.map((req) =>
              requestIds.includes(req.requestId)
                ? {
                    ...req,
                    status: 'Rejected',
                    managerNote,
                    approvedBy,
                    approvedAt: timestamp,
                    updatedAt: timestamp,
                  }
                : req
            ),
          }));
        },

        // Cleanup
        clearCompletedRequests: () => {
          set((state) => ({
            requests: state.requests.filter((req) => req.status === 'Pending'),
          }));
        },

        clearOldRequests: (daysOld) => {
          const cutoffDate = new Date();
          cutoffDate.setDate(cutoffDate.getDate() - daysOld);

          set((state) => ({
            requests: state.requests.filter((req) =>
              req.status === 'Pending' || new Date(req.updatedAt) > cutoffDate
            ),
          }));
        },
      }),
      {
        name: 'approval-queue-storage',
        // Only persist pending and escalated requests
        partialize: (state) => ({
          requests: state.requests.filter(req =>
            req.status === 'Pending' || req.status === 'Escalated'
          ),
        }),
      }
    ),
    {
      name: 'approval-queue-store',
    }
  )
);

// Note: Avoid creating hooks that return computed arrays to prevent infinite loops.
// Instead, use the store directly in components and compute with useMemo.
