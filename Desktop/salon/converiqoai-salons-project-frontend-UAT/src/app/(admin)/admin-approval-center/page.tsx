"use client";

import React, { useState, useMemo, useEffect } from 'react';
import { useTheme } from '@/context/ThemeContext';
import { getBackgroundStyle, GLAMOUR_COLORS } from '@/utils/glamourTheme';
import {
  Users,
  DollarSign,
  Package,
  Calendar,
  MessageSquare,
  Brain,
  CheckCircle,
  AlertTriangle,
  Search,
  X,
  Eye,
  FileText,
  Shield,
  Plus,
  Send,
  User,
  Globe,
  Megaphone
} from 'lucide-react';
import { useApprovalQueueStore } from '@/lib/approvalQueueStore';
import type { LinkedModule, ApprovalRequest } from '@/lib/approvalQueueStore';
import toast from 'react-hot-toast';
import DashboardHeader from '@/components/header/DashboardHeader';
import { sampleApprovalRequests } from '@/dummy-data/admin-approval-center/approval-data';

interface ApprovalTab {
  id: LinkedModule;
  label: string;
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
  color: string;
}

const approvalTabs: ApprovalTab[] = [
  {
    id: 'HR',
    label: 'Staff & Operations',
    icon: Users,
    color: GLAMOUR_COLORS.goldAccent
  },
  {
    id: 'Finance',
    label: 'Financial Approvals',
    icon: DollarSign,
    color: GLAMOUR_COLORS.gold
  },
  {
    id: 'ESS',
    label: 'Time & Attendance',
    icon: Calendar,
    color: GLAMOUR_COLORS.warmGold
  },
  {
    id: 'Inventory',
    label: 'Inventory & Supplies',
    icon: Package,
    color: GLAMOUR_COLORS.goldAccent
  },
  {
    id: 'Appointments',
    label: 'Client Bookings',
    icon: Calendar,
    color: GLAMOUR_COLORS.warmGold
  },
  {
    id: 'Ticketing',
    label: 'Customer Service',
    icon: MessageSquare,
    color: GLAMOUR_COLORS.gold
  },
  {
    id: 'RAG',
    label: 'AI & Safety',
    icon: Brain,
    color: GLAMOUR_COLORS.goldAccent
  }
];


// Risk-based color system

function AdminApprovalCenter() {
  const { theme } = useTheme();

  const [activeTab, setActiveTab] = useState<string>('HR');
  const [selectedRequest, setSelectedRequest] = useState<ApprovalRequest | null>(null);
  const [processingRequests, setProcessingRequests] = useState<Set<string>>(new Set());
  const [searchTerm, setSearchTerm] = useState('');
  const [showHistory, setShowHistory] = useState(false);
  const [managerNote, setManagerNote] = useState('');
  const [showConfirmDialog, setShowConfirmDialog] = useState<{show: boolean, action: 'approve' | 'reject' | 'escalate', requestId: string}>({show: false, action: 'approve', requestId: ''});

  // Approval history state
  const [approvalHistory, setApprovalHistory] = useState<Array<{
    id: string;
    requestId: string;
    approvedBy: string;
    decision: 'Approved' | 'Rejected' | 'Escalated';
    timestamp: Date;
    notes?: string;
    amount?: number;
  }>>([]);

  // Announcement form state
  const [showAnnouncementForm, setShowAnnouncementForm] = useState(false);
  const [announcements] = useState<Array<{
    id: string;
    title: string;
    content: string;
    type: 'staff' | 'customer' | 'all';
    priority: 'normal' | 'urgent' | 'critical';
    targetSalons: string[];
    createdAt: Date;
  }>>([]);
  const [announcementFormData, setAnnouncementFormData] = useState({
    title: '',
    content: '',
    type: 'all' as 'staff' | 'customer' | 'all',
    priority: 'normal' as 'normal' | 'urgent' | 'critical',
    targetSalons: ['All Salons'] as string[],
    scheduledFor: ''
  });
  const [isSubmittingAnnouncement, setIsSubmittingAnnouncement] = useState(false);

  // Approval queue store
  const store = useApprovalQueueStore();

  // Load dummy data on component mount
  useEffect(() => {
    const currentRequests = store.requests;
    // Only load dummy data if there are no existing requests
    if (currentRequests.length === 0) {
      sampleApprovalRequests.forEach(request => {
        store.addRequest(request);
      });
    }
  }, [store]);

  // Memoized computed values
  const pendingRequests = useMemo(() => {
    return store.requests.filter((req) => req.status === 'Pending');
  }, [store.requests]);

  // Risk level counts for KPI strip

  // Tab counts - only for tabs that are displayed
  const tabCounts: Record<string, number> = useMemo(() => ({
    HR: pendingRequests.filter(req => req.linkedModule === 'HR').length,
    Finance: pendingRequests.filter(req => req.linkedModule === 'Finance').length,
    ESS: pendingRequests.filter(req => req.linkedModule === 'ESS').length,
    Inventory: pendingRequests.filter(req => req.linkedModule === 'Inventory').length,
    Appointments: pendingRequests.filter(req => req.linkedModule === 'Appointments').length,
    Ticketing: pendingRequests.filter(req => req.linkedModule === 'Ticketing').length,
    RAG: pendingRequests.filter(req => req.linkedModule === 'RAG').length
  }), [pendingRequests]);

  // Filter requests based on active tab and search
  const filteredRequests = useMemo(() => {
    return pendingRequests.filter(request => {
      const matchesTab = request.linkedModule === activeTab;
      const matchesSearch = searchTerm === '' ||
        request.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        request.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (typeof request.metadata?.employeeName === 'string' && request.metadata.employeeName.toLowerCase().includes(searchTerm.toLowerCase())) ||
        request.requestId.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesTab && matchesSearch;
    }).sort((a, b) => {
      // Sort by priority first, then by date
      const priorityOrder = { Critical: 4, High: 3, Medium: 2, Normal: 1 };
      const priorityDiff = priorityOrder[b.priority] - priorityOrder[a.priority];
      if (priorityDiff !== 0) return priorityDiff;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
  }, [pendingRequests, activeTab, searchTerm]);

  const handleApprove = async (requestIds: string[], note?: string) => {
    // Check if any request requires double confirmation
    const requests = store.requests.filter(r => requestIds.includes(r.requestId));
    const requiresConfirmation = requests.some(r =>
      ['refund_approval', 'salary_payout_approval', 'vendor_payment_approval', 'medical_response_approval'].includes(r.requestType) ||
      r.priority === 'Critical'
    );

    if (requiresConfirmation && !note) {
      setShowConfirmDialog({show: true, action: 'approve', requestId: requestIds[0]});
      return;
    }

    setProcessingRequests(prev => new Set([...prev, ...requestIds]));

    try {
      await new Promise(resolve => setTimeout(resolve, 500)); // Simulate API call
      store.approveMultipleRequests(requestIds, note || managerNote, 'Admin Manager');

      // Add to history
      requestIds.forEach(requestId => {
        const request = store.requests.find(r => r.requestId === requestId);
        if (request) {
          setApprovalHistory(prev => [...prev, {
            id: `history-${Date.now()}-${requestId}`,
            requestId,
            approvedBy: 'Admin Manager',
            decision: 'Approved',
            timestamp: new Date(),
            notes: note || managerNote,
            amount: request.amount
          }]);
        }
      });

      toast.success(`Approved ${requestIds.length} request${requestIds.length > 1 ? 's' : ''}`);
      setManagerNote('');
      if (selectedRequest && requestIds.includes(selectedRequest.requestId)) {
        setSelectedRequest(null);
      }
    } catch {
      toast.error('Failed to approve requests');
    } finally {
      setProcessingRequests(prev => {
        const newSet = new Set(prev);
        requestIds.forEach(id => newSet.delete(id));
        return newSet;
      });
    }
  };

  const handleReject = async (requestIds: string[], note?: string) => {
    // Check if any request requires double confirmation
    const requests = store.requests.filter(r => requestIds.includes(r.requestId));
    const requiresConfirmation = requests.some(r =>
      ['refund_approval', 'salary_payout_approval', 'vendor_payment_approval', 'medical_response_approval'].includes(r.requestType) ||
      r.priority === 'Critical'
    );

    if (requiresConfirmation && !note) {
      setShowConfirmDialog({show: true, action: 'reject', requestId: requestIds[0]});
      return;
    }

    setProcessingRequests(prev => new Set([...prev, ...requestIds]));

    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      store.rejectMultipleRequests(requestIds, note || managerNote, 'Admin Manager');

      // Add to history
      requestIds.forEach(requestId => {
        const request = store.requests.find(r => r.requestId === requestId);
        if (request) {
          setApprovalHistory(prev => [...prev, {
            id: `history-${Date.now()}-${requestId}`,
            requestId,
            approvedBy: 'Admin Manager',
            decision: 'Rejected',
            timestamp: new Date(),
            notes: note || managerNote,
            amount: request.amount
          }]);
        }
      });

      toast.success(`Rejected ${requestIds.length} request${requestIds.length > 1 ? 's' : ''}`);
      setManagerNote('');
      if (selectedRequest && requestIds.includes(selectedRequest.requestId)) {
        setSelectedRequest(null);
      }
    } catch {
      toast.error('Failed to reject requests');
    } finally {
      setProcessingRequests(prev => {
        const newSet = new Set(prev);
        requestIds.forEach(id => newSet.delete(id));
        return newSet;
      });
    }
  };

  const handleEscalate = async (requestIds: string[], note?: string) => {
    setProcessingRequests(prev => new Set([...prev, ...requestIds]));

    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      requestIds.forEach(id => store.escalateRequest(id, note || managerNote, 'Admin Manager'));

      // Add to history
      requestIds.forEach(requestId => {
        const request = store.requests.find(r => r.requestId === requestId);
        if (request) {
          setApprovalHistory(prev => [...prev, {
            id: `history-${Date.now()}-${requestId}`,
            requestId,
            approvedBy: 'Admin Manager',
            decision: 'Escalated',
            timestamp: new Date(),
            notes: note || managerNote,
            amount: request.amount
          }]);
        }
      });

      toast.success(`Escalated ${requestIds.length} request${requestIds.length > 1 ? 's' : ''}`);
      setManagerNote('');
      if (selectedRequest && requestIds.includes(selectedRequest.requestId)) {
        setSelectedRequest(null);
      }
    } catch {
      toast.error('Failed to escalate requests');
    } finally {
      setProcessingRequests(prev => {
        const newSet = new Set(prev);
        requestIds.forEach(id => newSet.delete(id));
        return newSet;
      });
    }
  };






  // Announcement form handler
  const handleAnnouncementSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!announcementFormData.title.trim() || !announcementFormData.content.trim()) {
      toast.error('Please fill in all required fields');
      return;
    }

    setIsSubmittingAnnouncement(true);

    try {
      // Here you would send the data to your backend
      await new Promise(resolve => setTimeout(resolve, 1000));

      toast.success('Announcement created successfully!');
      setShowAnnouncementForm(false);
      setAnnouncementFormData({
        title: '',
        content: '',
        type: 'all',
        priority: 'normal',
        targetSalons: ['All Salons'],
        scheduledFor: ''
      });
    } catch {
      toast.error('Failed to create announcement');
    } finally {
      setIsSubmittingAnnouncement(false);
    }
  };

  // Strategic Health Bar Calculations
  const strategicMetrics = useMemo(() => {
    const pendingRequests = store.requests.filter(r => r.status === 'Pending');
    const criticalCount = pendingRequests.filter(r => r.priority === 'Critical').length;
    const highCount = pendingRequests.filter(r => r.priority === 'High').length;
    const mediumCount = pendingRequests.filter(r => r.priority === 'Medium').length;
    const normalCount = pendingRequests.filter(r => r.priority === 'Normal').length;

    const moneyAtRisk = pendingRequests.reduce((sum, r) => sum + (r.amount || 0), 0);

    const staffImpacted = new Set(
      pendingRequests
        .filter(r => ['HR', 'ESS'].includes(r.linkedModule))
        .map(r => r.metadata?.employeeName)
        .filter(Boolean)
    ).size;

    const customersImpacted = new Set(
      pendingRequests
        .filter(r => ['Appointments', 'Ticketing', 'Finance'].includes(r.linkedModule) && r.requestedBy === 'Customer')
        .map(r => r.metadata?.customerName || r.metadata?.clientName)
        .filter(Boolean)
    ).size;

    return {
      totalPending: pendingRequests.length,
      criticalCount,
      highCount,
      mediumCount,
      normalCount,
      moneyAtRisk,
      staffImpacted,
      customersImpacted
    };
  }, [store.requests]);

  // Handle confirmation dialog
  const handleConfirmAction = () => {
    const { action, requestId } = showConfirmDialog;
    if (action === 'approve') {
      handleApprove([requestId], managerNote);
    } else if (action === 'reject') {
      handleReject([requestId], managerNote);
    }
    setShowConfirmDialog({show: false, action: 'approve', requestId: ''});
  };

  // Helper functions
  const getRequestTypeLabel = (requestType: string) => {
    const labels: Record<string, string> = {
      'new_staff_approval': 'New Staff',
      'salary_change_approval': 'Salary Change',
      'termination_approval': 'Termination',
      'role_change_approval': 'Role Change',
      'leave_request_approval': 'Leave Request',
      'overtime_approval': 'Overtime',
      'manual_attendance_correction': 'Attendance Correction',
      'shift_change_approval': 'Shift Change',
      'refund_approval': 'Refund',
      'discount_approval': 'Discount',
      'salary_payout_approval': 'Salary Payout',
      'commission_approval': 'Commission',
      'vendor_payment_approval': 'Vendor Payment',
      'purchase_order_approval': 'Purchase Order',
      'emergency_purchase_approval': 'Emergency Purchase',
      'stock_write_off_approval': 'Stock Write-off',
      'vip_override_approval': 'VIP Override',
      'double_booking_approval': 'Double Booking',
      'stylist_reassignment_approval': 'Stylist Reassignment',
      'free_service_approval': 'Free Service',
      'complaint_resolution_approval': 'Complaint Resolution',
      'ticket_refund_approval': 'Ticket Refund',
      'staff_penalty_approval': 'Staff Penalty',
      'legal_medical_escalation': 'Legal/Medical Escalation',
      'medical_response_approval': 'Medical Response',
      'aftercare_broadcast_approval': 'Aftercare Broadcast',
      'sensitive_answer_block': 'Sensitive Content Block'
    };
    return labels[requestType] || requestType;
  };

  const getRequestSourceLabel = (source: string) => {
    const labels: Record<string, string> = {
      'Staff': 'Staff',
      'Frontdesk': 'Front Desk',
      'System': 'AI System',
      'Customer': 'Customer',
      'Vendor': 'Vendor'
    };
    return labels[source] || source;
  };

  const getAnnouncementPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical': return 'bg-red-100 text-red-800';
      case 'urgent': return 'bg-orange-100 text-orange-800';
      case 'normal': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getAnnouncementTypeColor = (type: string) => {
    switch (type) {
      case 'staff': return 'bg-blue-100 text-blue-800';
      case 'customer': return 'bg-green-100 text-green-800';
      case 'all': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden" style={getBackgroundStyle(theme)}>
      <div className="relative z-10 w-full p-4 sm:p-6 lg:p-8 space-y-8">

        {/* Salon Admin Approval Center Header */}
        <DashboardHeader
          title="Admin Approval Center"
          subtitle="Enterprise mission control for salon operations: HR, Finance, Inventory, Appointments, Tickets & AI Safety approvals"
          icon={() => (
            <Shield className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
          )}
          breadcrumbs={[
            { label: 'Home', href: '/Home' },
            { label: 'Admin Control Tower' }
          ]}
          badges={["Mission Control", "Enterprise Approvals", "Real-time Control"]}
          actions={
            <button
              onClick={() => setShowAnnouncementForm(true)}
              className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 transition-colors"
            >
              <Plus className="h-4 w-4" />
              Create Announcement
            </button>
          }
        />

        {/* STRATEGIC HEALTH BAR - ALWAYS VISIBLE */}
        <div className="sticky top-0 z-20 bg-gray-900 border-b border-gray-700 shadow-lg mb-6">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4 p-4">
            {/* Total Pending */}
            <div className="text-center">
              <div className="text-2xl font-bold text-white">{strategicMetrics.totalPending}</div>
              <div className="text-xs text-gray-400 uppercase tracking-wider">Total Pending</div>
            </div>

            {/* Critical */}
            <div className="text-center">
              <div className="text-2xl font-bold text-red-500">🟥 {strategicMetrics.criticalCount}</div>
              <div className="text-xs text-gray-400 uppercase tracking-wider">Critical</div>
            </div>

            {/* High Priority */}
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-500">🟠 {strategicMetrics.highCount}</div>
              <div className="text-xs text-gray-400 uppercase tracking-wider">High Priority</div>
            </div>

            {/* Normal */}
            <div className="text-center">
              <div className="text-2xl font-bold text-green-500">🟢 {strategicMetrics.normalCount}</div>
              <div className="text-xs text-gray-400 uppercase tracking-wider">Normal</div>
            </div>

            {/* Money at Risk */}
            <div className="text-center">
              <div className="text-2xl font-bold text-yellow-500">₹{strategicMetrics.moneyAtRisk.toLocaleString()}</div>
              <div className="text-xs text-gray-400 uppercase tracking-wider">Money at Risk</div>
            </div>

            {/* Staff Impacted */}
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-500">{strategicMetrics.staffImpacted}</div>
              <div className="text-xs text-gray-400 uppercase tracking-wider">Staff Impacted</div>
            </div>

            {/* Customers Impacted */}
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-500">{strategicMetrics.customersImpacted}</div>
              <div className="text-xs text-gray-400 uppercase tracking-wider">Customers Impacted</div>
            </div>

            {/* AI Safety Alert */}
            <div className="text-center">
              <div className="text-2xl font-bold text-red-600">
                {store.requests.filter(r => r.linkedModule === 'RAG' && r.status === 'Pending').length}
              </div>
              <div className="text-xs text-gray-400 uppercase tracking-wider">AI Safety</div>
            </div>
          </div>
        </div>

        {/* CATEGORY TABS */}
        <div className="mb-6">
          <div className="flex space-x-1 rounded-lg bg-gray-100 p-1 dark:bg-gray-800">
            {approvalTabs.map((tab) => {
              const count = tabCounts[tab.id];
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-white text-gray-900 shadow-sm dark:bg-gray-700 dark:text-white'
                      : 'text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {tab.label}
                  {count > 0 && (
                    <span className={`ml-1 rounded-full px-2 py-0.5 text-xs font-semibold ${
                      isActive ? 'bg-blue-100 text-blue-800' : 'bg-gray-200 text-gray-800 dark:bg-gray-600 dark:text-gray-200'
                    }`}>
                      {count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* MAIN APPROVAL DECISION TABLE */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Approval Table */}
          <div className="lg:col-span-2">
            <div className="glamour-card rounded-lg shadow">
              <div className="border-b border-gray-200 px-6 py-4 dark:border-gray-700">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-semibold font-heading text-gray-900 dark:text-white">
                      {activeTab === 'announcements' ? 'Announcements' : `${approvalTabs.find(tab => tab.id === activeTab)?.label || 'All'} Approvals`} ({activeTab === 'announcements' ? announcements.length : filteredRequests.length})
                    </h2>
                    {activeTab !== 'announcements' && (
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Mission Control - Real-time decision engine
                      </p>
                    )}
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Search requests..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="glamour-input rounded-lg py-2 pl-10 pr-4 text-sm"
                      />
                    </div>
                    <button
                      onClick={() => setShowHistory(!showHistory)}
                      className="rounded-lg border border-gray-300 px-4 py-2 text-sm hover:bg-gray-50 dark:border-gray-600 dark:hover:bg-gray-700"
                    >
                      {showHistory ? 'Hide History' : 'Show History'}
                    </button>
                  </div>
                </div>
              </div>

              {activeTab === 'announcements' ? (
                /* Announcements Section */
                <div className="p-6">
                  {announcements.length === 0 ? (
                    <div className="rounded-lg bg-gray-50 p-12 text-center dark:bg-gray-700">
                      <Megaphone className="mx-auto h-12 w-12 text-gray-400" />
                      <h3 className="mt-4 text-lg font-medium text-gray-900 dark:text-white">
                        No announcements yet
                      </h3>
                      <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                        Click &quot;Create Announcement&quot; to send your first message.
                      </p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                      {announcements.map((announcement) => (
                        <div key={announcement.id} className="rounded-lg bg-gray-50 p-6 dark:bg-gray-700">
                          <div className="flex items-center gap-2 mb-2">
                            <h4 className="font-semibold text-gray-900 dark:text-white">
                              {announcement.title}
                            </h4>
                            <span className={`rounded-full px-2 py-1 text-xs font-medium ${getAnnouncementPriorityColor(announcement.priority)}`}>
                              {announcement.priority}
                            </span>
                          </div>
                          <p className="mb-3 text-sm text-gray-600 dark:text-gray-400 line-clamp-3">
                            {announcement.content}
                          </p>
                          <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                            <span className={`${getAnnouncementTypeColor(announcement.type)} px-2 py-1 rounded-full text-xs`}>
                              {announcement.type}
                            </span>
                            <span>•</span>
                            <span>{announcement.createdAt.toLocaleDateString()}</span>
                            <span>•</span>
                            <span>{announcement.targetSalons.join(', ')}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ) : showHistory ? (
                /* APPROVAL HISTORY */
                <div className="p-6">
                  <h3 className="text-lg font-semibold font-heading text-gray-900 dark:text-white mb-4">
                    Approval History & Audit Trail
                  </h3>
                  {approvalHistory.length === 0 ? (
                    <div className="rounded-lg bg-gray-50 p-8 text-center dark:bg-gray-700">
                      <FileText className="mx-auto h-12 w-12 text-gray-400" />
                      <p className="mt-2 text-gray-500 dark:text-gray-400">No approval history yet</p>
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                        <thead className="bg-gray-50/80 dark:bg-gray-700/60">
                          <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-300">
                              Request ID
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-300">
                              Approved By
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-300">
                              Decision
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-300">
                              Amount
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-300">
                              Timestamp
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-300">
                              Notes
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200 bg-transparent dark:divide-gray-700">
                          {approvalHistory.map((history) => (
                            <tr key={history.id}>
                              <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-gray-900 dark:text-white">
                                {history.requestId}
                              </td>
                              <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-900 dark:text-white">
                                {history.approvedBy}
                              </td>
                              <td className="whitespace-nowrap px-6 py-4 text-sm">
                                <span className={`inline-flex rounded-full px-2 py-1 text-xs font-semibold ${
                                  history.decision === 'Approved' ? 'bg-green-100 text-green-800' :
                                  history.decision === 'Rejected' ? 'bg-red-100 text-red-800' :
                                  'bg-orange-100 text-orange-800'
                                }`}>
                                  {history.decision}
                                </span>
                              </td>
                              <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-900 dark:text-white">
                                {history.amount ? `₹${history.amount.toLocaleString()}` : '-'}
                              </td>
                              <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-900 dark:text-white">
                                {history.timestamp.toLocaleString()}
                              </td>
                              <td className="px-6 py-4 text-sm text-gray-900 dark:text-white max-w-xs truncate">
                                {history.notes || '-'}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              ) : (
                /* MAIN APPROVAL DECISION TABLE */
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                    <thead className="bg-gray-50/80 dark:bg-gray-700/60">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-300">
                          Approval ID
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-300">
                          Type
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-300">
                          Requested By
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-300">
                          Module
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-300">
                          Amount
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-300">
                          Risk Level
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-300">
                          Pending Since
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-300">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 bg-transparent dark:divide-gray-700">
                      {filteredRequests.length === 0 ? (
                        <tr>
                          <td colSpan={8} className="px-6 py-12 text-center text-gray-500 dark:text-gray-400">
                            <div className="flex flex-col items-center">
                              <CheckCircle className="h-12 w-12 text-gray-300 dark:text-gray-600" />
                              <p className="mt-2 text-sm">No pending approvals in this category</p>
                            </div>
                          </td>
                        </tr>
                      ) : (
                        filteredRequests.map((request) => (
                          <tr
                            key={request.requestId}
                            className={`cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 ${
                              request.priority === 'Critical' ? 'bg-red-50 dark:bg-red-900/10' :
                              request.priority === 'High' ? 'bg-orange-50 dark:bg-orange-900/10' :
                              request.priority === 'Medium' ? 'bg-yellow-50 dark:bg-yellow-900/10' :
                              'bg-green-50 dark:bg-green-900/10'
                            } ${selectedRequest?.requestId === request.requestId ? 'ring-2 ring-blue-500' : ''}`}
                            onClick={() => setSelectedRequest(selectedRequest?.requestId === request.requestId ? null : request)}
                          >
                            <td className="whitespace-nowrap px-6 py-4 text-sm font-mono text-gray-900 dark:text-white">
                              {request.requestId}
                            </td>
                            <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-900 dark:text-white">
                              {getRequestTypeLabel(request.requestType)}
                            </td>
                            <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-900 dark:text-white">
                              {getRequestSourceLabel(request.requestedBy)}
                            </td>
                            <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-900 dark:text-white">
                              {request.linkedModule}
                            </td>
                            <td className="whitespace-nowrap px-6 py-4 text-sm font-semibold text-gray-900 dark:text-white">
                              {request.amount ? `₹${request.amount.toLocaleString()}` : '-'}
                            </td>
                            <td className="whitespace-nowrap px-6 py-4 text-sm">
                              <span className={`inline-flex rounded-full px-2 py-1 text-xs font-bold ${
                                request.priority === 'Critical' ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200' :
                                request.priority === 'High' ? 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200' :
                                request.priority === 'Medium' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' :
                                'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                              }`}>
                                {request.priority === 'Critical' ? '🟥' : request.priority === 'High' ? '🟠' : request.priority === 'Medium' ? '🟡' : '🟢'} {request.priority}
                              </span>
                            </td>
                            <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-900 dark:text-white">
                              {new Date(request.createdAt).toLocaleString()}
                            </td>
                            <td className="whitespace-nowrap px-6 py-4 text-sm font-medium">
                              <div className="flex space-x-2">
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleApprove([request.requestId]);
                                  }}
                                  disabled={processingRequests.has(request.requestId)}
                                  className="text-green-600 hover:text-green-900 disabled:opacity-50 p-1 hover:bg-green-50 rounded"
                                  title="Approve"
                                >
                                  <CheckCircle className="h-5 w-5" />
                                </button>
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleReject([request.requestId]);
                                  }}
                                  disabled={processingRequests.has(request.requestId)}
                                  className="text-red-600 hover:text-red-900 disabled:opacity-50 p-1 hover:bg-red-50 rounded"
                                  title="Reject"
                                >
                                  <X className="h-5 w-5" />
                                </button>
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleEscalate([request.requestId]);
                                  }}
                                  disabled={processingRequests.has(request.requestId)}
                                  className="text-orange-600 hover:text-orange-900 disabled:opacity-50 p-1 hover:bg-orange-50 rounded"
                                  title="Escalate"
                                >
                                  <AlertTriangle className="h-5 w-5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>

          {/* RIGHT-SIDE LIVE PREVIEW PANEL */}
          <div className="lg:col-span-1">
            {selectedRequest ? (
              <div className="sticky top-6 rounded-lg bg-white shadow dark:bg-gray-800">
                <div className="border-b border-gray-200 px-6 py-4 dark:border-gray-700">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                      Impact Analysis
                    </h3>
                    <div className="flex items-center gap-2">
                      <span className={`inline-flex rounded-full px-2 py-1 text-xs font-bold ${
                        selectedRequest.priority === 'Critical' ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200' :
                        selectedRequest.priority === 'High' ? 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200' :
                        selectedRequest.priority === 'Medium' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' :
                        'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                      }`}>
                        {selectedRequest.priority === 'Critical' ? '🟥' : selectedRequest.priority === 'High' ? '🟠' : selectedRequest.priority === 'Medium' ? '🟡' : '🟢'} {selectedRequest.priority}
                      </span>
                      <button
                        onClick={() => setSelectedRequest(null)}
                        className="rounded-full p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-700"
                      >
                        <X className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                </div>
                <div className="p-6 space-y-6">
                  {/* REQUEST DESCRIPTION */}
                  <div>
                    <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-2">
                      Request Description
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {selectedRequest.description}
                    </p>
                  </div>

                  {/* FINANCIAL IMPACT */}
                  {(selectedRequest.amount || (typeof selectedRequest.metadata?.impact === 'string' && selectedRequest.metadata.impact)) && (
                    <div>
                      <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-2">
                        Financial Impact
                      </h4>
                      <div className="bg-yellow-50 dark:bg-yellow-900/20 p-3 rounded-lg">
                        <div className="text-lg font-semibold text-yellow-800 dark:text-yellow-200">
                          ₹{selectedRequest.amount?.toLocaleString() || '0'}
                        </div>
                        <div className="text-sm text-yellow-600 dark:text-yellow-400">
                          {typeof selectedRequest.metadata?.impact === 'string' ? selectedRequest.metadata.impact : 'Direct financial transaction'}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* LEGAL/MEDICAL RISK WARNING */}
                  {(selectedRequest.priority === 'Critical' || selectedRequest.requestType.includes('medical') || selectedRequest.requestType.includes('legal')) && (
                    <div>
                      <h4 className="text-sm font-medium text-red-800 dark:text-red-200 mb-2">
                        ⚠️ Critical Risk Warning
                      </h4>
                      <div className="bg-red-50 dark:bg-red-900/20 p-3 rounded-lg border border-red-200 dark:border-red-800">
                        <div className="text-sm text-red-800 dark:text-red-200">
                          {selectedRequest.requestType.includes('medical') && 'Medical advice requires doctor verification'}
                          {selectedRequest.requestType.includes('legal') && 'Legal consultation required - potential liability'}
                          {selectedRequest.priority === 'Critical' && !selectedRequest.requestType.includes('medical') && !selectedRequest.requestType.includes('legal') && 'High-risk decision requiring careful consideration'}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* IMPACT ANALYSIS */}
                  <div>
                    <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-3">
                      Impact Analysis
                    </h4>
                    <div className="space-y-3">
                      {/* Staff Impact */}
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Staff Impacted:</span>
                        <span className="text-sm font-medium text-blue-600 dark:text-blue-400">
                          {typeof selectedRequest.metadata?.employeeName === 'string' ? '1 employee' :
                           selectedRequest.linkedModule === 'HR' ? 'Multiple staff' :
                           selectedRequest.linkedModule === 'ESS' ? 'Staff operations' : 'None'}
                        </span>
                      </div>

                      {/* Customer Impact */}
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Customer Impacted:</span>
                        <span className="text-sm font-medium text-purple-600 dark:text-purple-400">
                          {selectedRequest.requestedBy === 'Customer' ? 'Direct customer' :
                           typeof selectedRequest.metadata?.customerName === 'string' ? '1 customer' :
                           selectedRequest.linkedModule === 'Ticketing' ? 'Customer service' :
                           selectedRequest.linkedModule === 'Finance' && selectedRequest.requestedBy === 'Frontdesk' ? 'Customer refund' : 'None'}
                        </span>
                      </div>

                      {/* Related Entities */}
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Related Ticket/Appointment:</span>
                        <span className="text-sm font-medium text-gray-900 dark:text-white">
                          {(typeof selectedRequest.metadata?.ticketId === 'string' ? selectedRequest.metadata.ticketId : '') || (typeof selectedRequest.metadata?.appointmentId === 'string' ? selectedRequest.metadata.appointmentId : '') || 'None'}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* MANAGER NOTE INPUT */}
                  {(selectedRequest.priority === 'Critical' || ['refund_approval', 'salary_payout_approval', 'vendor_payment_approval', 'medical_response_approval'].includes(selectedRequest.requestType)) && (
                    <div>
                      <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-2">
                        Manager Notes (Required)
                      </h4>
                      <textarea
                        value={managerNote}
                        onChange={(e) => setManagerNote(e.target.value)}
                        placeholder="Enter detailed reasoning for this decision..."
                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                        rows={3}
                        required
                      />
                    </div>
                  )}

                  {/* ACTION BUTTONS */}
                  <div className="space-y-3">
                    <button
                      onClick={() => handleApprove([selectedRequest.requestId])}
                      disabled={processingRequests.has(selectedRequest.requestId) || (selectedRequest.priority === 'Critical' && !managerNote)}
                      className="w-full flex items-center justify-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <CheckCircle className="h-4 w-4" />
                      Approve Request
                    </button>
                    <button
                      onClick={() => handleReject([selectedRequest.requestId])}
                      disabled={processingRequests.has(selectedRequest.requestId) || (selectedRequest.priority === 'Critical' && !managerNote)}
                      className="w-full flex items-center justify-center gap-2 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <X className="h-4 w-4" />
                      Reject Request
                    </button>
                    <button
                      onClick={() => handleEscalate([selectedRequest.requestId])}
                      disabled={processingRequests.has(selectedRequest.requestId)}
                      className="w-full flex items-center justify-center gap-2 bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <AlertTriangle className="h-4 w-4" />
                      Escalate to Management
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="sticky top-6 rounded-lg bg-white shadow dark:bg-gray-800">
                <div className="p-12 text-center">
                  <Eye className="mx-auto h-12 w-12 text-gray-300 dark:text-gray-600" />
                  <h3 className="mt-4 text-lg font-medium text-gray-900 dark:text-white">
                    Select an Approval
                  </h3>
                  <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                    Click on any approval in the table to view detailed information and take action.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* CONFIRMATION DIALOG FOR CRITICAL APPROVALS */}
        {showConfirmDialog.show && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
            <div className="w-full max-w-md rounded-lg bg-white shadow-xl dark:bg-gray-800">
              <div className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex-shrink-0">
                    <AlertTriangle className="h-6 w-6 text-red-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                      Confirm {showConfirmDialog.action === 'approve' ? 'Approval' : 'Rejection'}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      This is a critical/high-risk decision requiring manager confirmation.
                    </p>
                  </div>
                </div>

                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Manager Notes (Required)
                  </label>
                  <textarea
                    value={managerNote}
                    onChange={(e) => setManagerNote(e.target.value)}
                    placeholder="Explain your decision reasoning..."
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-red-500 focus:border-transparent dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                    rows={3}
                    required
                  />
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setShowConfirmDialog({show: false, action: 'approve', requestId: ''})}
                    className="flex-1 px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleConfirmAction}
                    disabled={!managerNote.trim()}
                    className={`flex-1 px-4 py-2 text-sm font-medium text-white rounded-lg ${
                      showConfirmDialog.action === 'approve'
                        ? 'bg-green-600 hover:bg-green-700'
                        : 'bg-red-600 hover:bg-red-700'
                    } disabled:opacity-50 disabled:cursor-not-allowed`}
                  >
                    Confirm {showConfirmDialog.action === 'approve' ? 'Approve' : 'Reject'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Announcement Form Modal */}
        {showAnnouncementForm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
            <div className="w-full max-w-2xl rounded-lg bg-white shadow-xl dark:bg-gray-800 max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between border-b border-gray-200 p-6 dark:border-gray-700">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Create Announcement
                </h3>
                <button
                  onClick={() => setShowAnnouncementForm(false)}
                  className="rounded-full p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-700"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <form onSubmit={handleAnnouncementSubmit} className="p-6 space-y-6">
                {/* Title */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Announcement Title
                  </label>
                  <input
                    type="text"
                    value={announcementFormData.title}
                    onChange={(e) => setAnnouncementFormData(prev => ({ ...prev, title: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                    placeholder="Enter announcement title..."
                    required
                  />
                </div>

                {/* Content */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Announcement Content
                  </label>
                  <textarea
                    value={announcementFormData.content}
                    onChange={(e) => setAnnouncementFormData(prev => ({ ...prev, content: e.target.value }))}
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                    placeholder="Enter your announcement message..."
                    required
                  />
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    {announcementFormData.content.length}/1000 characters
                  </p>
                </div>

                {/* Type and Priority */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                  {/* Audience Type */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                      Target Audience
                    </label>
                    <div className="space-y-2">
                      {[
                        { value: 'all', label: 'All Stakeholders', desc: 'Staff + Customers' },
                        { value: 'staff', label: 'Staff Only', desc: 'Internal team' },
                        { value: 'customer', label: 'Customers Only', desc: 'External clients' }
                      ].map((option) => (
                        <label key={option.value} className="flex items-center space-x-3 cursor-pointer">
                          <input
                            type="radio"
                            name="announcementType"
                            value={option.value}
                            checked={announcementFormData.type === option.value}
                            onChange={(e) => setAnnouncementFormData(prev => ({ ...prev, type: e.target.value as 'staff' | 'customer' | 'all' }))}
                            className="text-blue-600 focus:ring-blue-500"
                          />
                          <div className="flex items-center space-x-2">
                            <span className={`p-1 rounded ${
                              option.value === 'staff' ? 'bg-purple-100 text-purple-600' :
                              option.value === 'customer' ? 'bg-green-100 text-green-600' :
                              'bg-blue-100 text-blue-600'
                            }`}>
                              {option.value === 'staff' ? <User className="h-3 w-3" /> :
                               option.value === 'customer' ? <Users className="h-3 w-3" /> :
                               <Globe className="h-3 w-3" />}
                            </span>
                            <div>
                              <div className="font-medium text-gray-900 dark:text-white text-sm">{option.label}</div>
                              <div className="text-xs text-gray-500 dark:text-gray-400">{option.desc}</div>
                            </div>
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Priority Level */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                      Priority Level
                    </label>
                    <div className="space-y-2">
                      {[
                        { value: 'normal', label: 'Normal', desc: 'Standard announcement', color: 'bg-green-100 text-green-600' },
                        { value: 'urgent', label: 'Urgent', desc: 'Requires immediate attention', color: 'bg-orange-100 text-orange-600' },
                        { value: 'critical', label: 'Critical', desc: 'Emergency announcement', color: 'bg-red-100 text-red-600' }
                      ].map((option) => (
                        <label key={option.value} className="flex items-center space-x-3 cursor-pointer">
                          <input
                            type="radio"
                            name="announcementPriority"
                            value={option.value}
                            checked={announcementFormData.priority === option.value}
                            onChange={(e) => setAnnouncementFormData(prev => ({ ...prev, priority: e.target.value as 'normal' | 'urgent' | 'critical' }))}
                            className="text-blue-600 focus:ring-blue-500"
                          />
                          <div className="flex items-center space-x-2">
                            <span className={`p-1 rounded ${option.color}`}>
                              <AlertTriangle className="h-3 w-3" />
                            </span>
                            <div>
                              <div className="font-medium text-gray-900 dark:text-white text-sm">{option.label}</div>
                              <div className="text-xs text-gray-500 dark:text-gray-400">{option.desc}</div>
                            </div>
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Target Salons */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Target Salons
                  </label>
                  <select
                    multiple
                    value={announcementFormData.targetSalons}
                    onChange={(e) => {
                      const values = Array.from(e.target.selectedOptions, option => option.value);
                      setAnnouncementFormData(prev => ({ ...prev, targetSalons: values }));
                    }}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                  >
                    <option value="All Salons">All Salons</option>
                    <option value="Downtown Salon">Downtown Salon</option>
                    <option value="Mall Branch">Mall Branch</option>
                    <option value="Airport Location">Airport Location</option>
                    <option value="Residential Area">Residential Area</option>
                  </select>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    Hold Ctrl/Cmd to select multiple salons
                  </p>
                </div>

                {/* Scheduled For */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Schedule For (Optional)
                  </label>
                  <input
                    type="datetime-local"
                    value={announcementFormData.scheduledFor}
                    onChange={(e) => setAnnouncementFormData(prev => ({ ...prev, scheduledFor: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                  />
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    Leave empty to send immediately
                  </p>
                </div>

                {/* Submit Buttons */}
                <div className="flex justify-end gap-3 pt-4 border-t border-gray-200 dark:border-gray-700">
                  <button
                    type="button"
                    onClick={() => setShowAnnouncementForm(false)}
                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmittingAnnouncement || !announcementFormData.title.trim() || !announcementFormData.content.trim()}
                    className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmittingAnnouncement ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        Send Announcement
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminApprovalCenter;
