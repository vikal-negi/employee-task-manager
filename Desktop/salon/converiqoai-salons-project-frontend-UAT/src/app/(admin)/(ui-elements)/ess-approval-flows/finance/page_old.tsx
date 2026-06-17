
"use client";

import React, { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useTheme } from "@/context/ThemeContext";
import { getBackgroundStyle, getGlamourColors, GLAMOUR_COLORS, getGlassCard } from "@/utils/glamourTheme";
import { ShieldCheck, DollarSign, Receipt, Gift, Tag, Wallet, PiggyBank, AlertTriangle, Truck, Clock, IndianRupee, X, ArrowUp, ArrowDown, Filter, Eye, CheckCircle, XCircle } from "lucide-react";
import { type SVGProps } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface FinanceApprovalItem {
  title: string;
  description: string;
  pending: number;
  amount: string;
  icon: React.ComponentType<SVGProps<SVGSVGElement>>;
  color: string;
}


const financeKPIs = [
  { label: "Salon expense kits", value: "84", delta: "+12% stylists onboarded", tone: GLAMOUR_COLORS.gold },
  { label: "Commission overrides", value: "18", delta: "2 escalated cases", tone: GLAMOUR_COLORS.warmGold },
  { label: "Vendor payouts", value: "46", delta: "+6 same-day releases", tone: GLAMOUR_COLORS.goldAccent },
];

const complianceHighlights = [
  {
    title: "GST & POS sync",
    description: "Daily sync between salon POS, SAP and revenue recognition.",
    badge: "Real-time",
  },
  {
    title: "Membership wallets",
    description: "Wallet refunds auto-routed through maker-checker controls.",
    badge: "100% traceable",
  },
  {
    title: "Vendor SLAs",
    description: "Color houses & spa partners audited quarterly with AI scoring.",
    badge: "Audit-ready",
  },
];

const financeApprovals = [
  {
    title: "Customer Refund Approval",
    description: "12 full refund requests pending",
    pending: 12,
    amount: "₹2.4L",
    icon: DollarSign,
    color: GLAMOUR_COLORS.gold,
  },
  {
    title: "Partial Refund Approval",
    description: "8 partial refund requests",
    pending: 8,
    amount: "₹1.2L",
    icon: Receipt,
    color: GLAMOUR_COLORS.warmGold,
  },
  {
    title: "Discount / Complimentary Service Approval",
    description: "15 discount override requests",
    pending: 15,
    amount: "₹3.8L",
    icon: Gift,
    color: GLAMOUR_COLORS.goldAccent,
  },
  {
    title: "Special Offer Override Approval",
    description: "6 special offer waivers",
    pending: 6,
    amount: "₹1.5L",
    icon: Tag,
    color: GLAMOUR_COLORS.gold,
  },
  {
    title: "Staff Salary Payout Approval",
    description: "Monthly salary disbursements",
    pending: 1,
    amount: "₹12.5L",
    icon: Wallet,
    color: GLAMOUR_COLORS.warmGold,
  },
  {
    title: "Commission / Incentive Approval",
    description: "Performance bonuses and incentives",
    pending: 9,
    amount: "₹8.2L",
    icon: PiggyBank,
    color: GLAMOUR_COLORS.goldAccent,
  },
  {
    title: "Penalty / Fine Deduction Approval",
    description: "Staff penalty deductions",
    pending: 4,
    amount: "₹0.8L",
    icon: AlertTriangle,
    color: GLAMOUR_COLORS.gold,
  },
  {
    title: "Vendor Payment Approval",
    description: "Supplier payment releases",
    pending: 11,
    amount: "₹6.3L",
    icon: Truck,
    color: GLAMOUR_COLORS.warmGold,
  },
  {
    title: "Advance Payment Approval (Vendor)",
    description: "Vendor advance payments",
    pending: 7,
    amount: "₹4.1L",
    icon: Clock,
    color: GLAMOUR_COLORS.goldAccent,
  },
  {
    title: "Expense Reimbursement Approval",
    description: "Staff expense claims",
    pending: 13,
    amount: "₹2.9L",
    icon: IndianRupee,
    color: GLAMOUR_COLORS.gold,
  },
];

const FinanceApprovalsPage = () => {
  const { isLoading } = useAuth();
  const { theme } = useTheme();
  const colors = getGlamourColors(theme);

  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [showFilters, setShowFilters] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [processingAction, setProcessingAction] = useState<string | null>(null);
  const [selectedApproval, setSelectedApproval] = useState<FinanceApprovalItem | null>(null);
  const [showApprovalModal, setShowApprovalModal] = useState(false);
  const [sortField, setSortField] = useState<string>('pending');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc');


  const handleApprove = async () => {
    setProcessingAction('approve');
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    // In a real app, you'd update the request status
    setProcessingAction(null);
    setShowApprovalModal(false);
    setSelectedApproval(null);
  };

  const handleReject = async () => {
    setProcessingAction('reject');
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    // In a real app, you'd update the request status
    setProcessingAction(null);
    setShowApprovalModal(false);
    setSelectedApproval(null);
  };

  // Filter options with counts
  const filterOptions = React.useMemo(() => [
    {
      value: 'all',
      label: 'All Approvals',
      count: financeApprovals.length
    },
    {
      value: 'refunds',
      label: 'Refunds',
      count: financeApprovals.filter(item => item.title.toLowerCase().includes('refund')).length
    },
    {
      value: 'discounts',
      label: 'Discounts',
      count: financeApprovals.filter(item => item.title.toLowerCase().includes('discount')).length
    },
    {
      value: 'payments',
      label: 'Payments',
      count: financeApprovals.filter(item => item.title.toLowerCase().includes('payment') || item.title.toLowerCase().includes('vendor')).length
    },
    {
      value: 'salaries',
      label: 'Salaries',
      count: financeApprovals.filter(item => item.title.toLowerCase().includes('salary')).length
    },
    {
      value: 'reimbursements',
      label: 'Reimbursements',
      count: financeApprovals.filter(item => item.title.toLowerCase().includes('reimbursement')).length
    },
  ], []);

  // Filtered and sorted approvals
  const filteredApprovals = React.useMemo(() => {
    let filtered = financeApprovals;

    // Apply filter
    if (selectedFilter !== 'all') {
      switch (selectedFilter) {
        case 'refunds':
          filtered = filtered.filter(item =>
            item.title.toLowerCase().includes('refund')
          );
          break;
        case 'discounts':
          filtered = filtered.filter(item =>
            item.title.toLowerCase().includes('discount')
          );
          break;
        case 'payments':
          filtered = filtered.filter(item =>
            item.title.toLowerCase().includes('payment') ||
            item.title.toLowerCase().includes('vendor')
          );
          break;
        case 'salaries':
          filtered = filtered.filter(item =>
            item.title.toLowerCase().includes('salary')
          );
          break;
        case 'reimbursements':
          filtered = filtered.filter(item =>
            item.title.toLowerCase().includes('reimbursement')
          );
          break;
      }
    }

    // Apply sorting
    filtered.sort((a, b) => {
      let aValue: string | number, bValue: string | number;

      switch (sortField) {
        case 'pending':
          aValue = a.pending;
          bValue = b.pending;
          break;
        case 'amount':
          // Extract numeric value from amount string (e.g., "₹1.2L" -> 1200000)
          const parseAmount = (str: string): number => {
            const match = str.match(/₹(\d+(?:\.\d+)?)([LK]?)/);
            if (!match) return 0;
            let num = parseFloat(match[1]);
            if (match[2] === 'L') num *= 100000;
            if (match[2] === 'K') num *= 1000;
            return num;
          };
          aValue = parseAmount(a.amount);
          bValue = parseAmount(b.amount);
          break;
        case 'title':
          aValue = a.title;
          bValue = b.title;
          break;
        default:
          aValue = a.pending;
          bValue = b.pending;
      }

      if (sortDirection === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

    return filtered;
  }, [selectedFilter, sortField, sortDirection]);

  const handleSort = (field: string) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('desc');
    }
  };

  /* eslint-disable @typescript-eslint/no-unused-vars */

  // Navigation functions
  const handleNextApproval = () => {
    if (currentIndex < filteredApprovals.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePreviousApproval = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  // Individual approval actions
  const handleIndividualApprove = async (itemIndex: number) => {
    setProcessingAction(`approve-${itemIndex}`);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    // In a real app, you'd update the specific item status
    setProcessingAction(null);
  };

  const handleIndividualReject = async (itemIndex: number) => {
    setProcessingAction(`reject-${itemIndex}`);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    // In a real app, you'd update the specific item status
    setProcessingAction(null);
  };

  // Bulk actions
  const handleApproveAll = async () => {
    setProcessingAction('approve-all');
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    // In a real app, you'd update all items status
    setProcessingAction(null);
  };

  const handleRejectAll = async () => {
    setProcessingAction('reject-all');
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    // In a real app, you'd update all items status
    setProcessingAction(null);
  };
  /* eslint-enable @typescript-eslint/no-unused-vars */

  const handleRowClick = (approval: FinanceApprovalItem) => {
    setSelectedApproval(approval);
    setShowApprovalModal(true);
  };

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div 
          className="h-8 w-8 animate-spin rounded-full border-2 border-t-transparent" 
          style={{
            borderColor: colors.iconGold,
            borderTopColor: "transparent",
          }}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen py-10 px-4 sm:px-6 lg:px-10" style={getBackgroundStyle(theme)}>
      <div className="mx-auto max-w-6xl space-y-8">
        <section 
          className="overflow-hidden rounded-3xl border p-8 text-white shadow-2xl"
          style={{
            background: theme === "dark"
              ? "linear-gradient(165deg, #0D0C0F, #161518)"
              : "linear-gradient(135deg, #D4AF37, #BF9B63, #C8A45A)",
            borderWidth: "1px",
            borderStyle: "solid",
            borderColor: theme === "dark" ? "rgba(212,175,55,0.28)" : "rgba(212,175,55,0.3)",
          }}
        >
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-white/70">Salon Finance Tower</p>
              <h1 className="mt-2 text-4xl font-black tracking-tight">Strategic Cash & Retail Control</h1>
              <p className="mt-4 max-w-2xl text-white/80">
                Real-time visibility across salon expenses, stylist commissions, vendor payouts, and franchise CAPEX with compliance-ready workflows.
              </p>
            </div>
            <div className="grid w-full gap-4 sm:grid-cols-3 lg:w-auto">
              {financeKPIs.map((kpi) => (
                <div
                  key={kpi.label}
                  className="rounded-2xl px-5 py-4 backdrop-blur"
                  style={{
                    background: "rgba(255,255,255,0.12)",
                    border: "1px solid rgba(255,255,255,0.35)",
                  }}
                >
                  <p className="text-xs uppercase tracking-[0.3em] text-white/70">{kpi.label}</p>
                  <p className="mt-2 text-2xl font-semibold text-white">{kpi.value}</p>
                  <p className={`text-xs font-semibold ${kpi.tone}`}>{kpi.delta}</p>
                </div>
              ))}
            </div>
          </div>
        </section>


        <section
          className="rounded-3xl p-6 shadow-lg"
          style={getGlassCard(theme)}
        >
          <div className="flex items-center gap-3">
            <ShieldCheck className="h-5 w-5" style={{ color: GLAMOUR_COLORS.gold }} />
            <div>
              <p className="text-xs uppercase tracking-[0.3em]" style={{ color: colors.textLabel }}>Compliance & Controls</p>
              <h2 className="text-2xl font-semibold" style={{ color: colors.text }}>Audit readiness</h2>
            </div>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {complianceHighlights.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl p-4"
                style={getGlassCard(theme, "soft")}
              >
                <p className="text-xs uppercase tracking-[0.3em]" style={{ color: colors.textLabel }}>{item.badge}</p>
                <h3 className="mt-2 text-lg font-semibold" style={{ color: colors.text }}>{item.title}</h3>
                <p className="mt-2 text-sm" style={{ color: colors.textMuted }}>{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-3xl p-6 shadow-lg" style={getGlassCard(theme)}>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold" style={{ color: colors.text }}>
              Finance & Money Approvals
            </h2>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all"
                style={{
                  backgroundColor: showFilters ? colors.iconGold + '20' : colors.headerPanel,
                  color: showFilters ? colors.iconGold : colors.text,
                  border: `1px solid ${showFilters ? colors.iconGold : colors.border}`
                }}
              >
                <Filter className="h-4 w-4" />
                Filter
              </button>
              <span className="text-sm" style={{ color: colors.textMuted }}>
                {filteredApprovals.length} pending approvals
              </span>
            </div>
          </div>

          {/* Filters */}
          {showFilters && (
            <div className="mb-6 p-4 rounded-xl border" style={{ background: colors.headerPanel, borderColor: colors.border }}>
              <h3 className="text-sm font-semibold mb-3" style={{ color: colors.text }}>Filter by Category</h3>
              <div className="flex flex-wrap gap-2">
                {filterOptions.map((filter) => (
                  <button
                    key={filter.value}
                    onClick={() => setSelectedFilter(filter.value)}
                    className="px-3 py-1 text-xs rounded-full transition-all"
                    style={{
                      backgroundColor: selectedFilter === filter.value ? colors.iconGold + '20' : colors.headerPanel,
                      color: selectedFilter === filter.value ? colors.iconGold : colors.text,
                      border: `1px solid ${selectedFilter === filter.value ? colors.iconGold : colors.border}`
                    }}
                  >
                    {filter.label} ({filter.count})
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Table */}
          <div className="overflow-hidden rounded-xl border" style={{ borderColor: colors.border }}>
            <div className="w-full overflow-x-auto scrollbar-thin scrollbar-thumb-gray-300 dark:scrollbar-thumb-gray-600 scrollbar-track-gray-100 dark:scrollbar-track-gray-800">
              <Table className="w-full">
                <TableHeader style={{ background: colors.headerPanel }}>
                  <TableRow className="hover:bg-transparent border-b">
                    <TableHeader className="px-6 py-4 text-left font-semibold text-sm" style={{ color: colors.text }}>
                      <div
                        className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity"
                        onClick={() => handleSort('title')}
                      >
                        Type
                        {sortField === 'title' && (
                          sortDirection === 'asc' ?
                          <ArrowUp className="h-4 w-4" /> :
                          <ArrowDown className="h-4 w-4" />
                        )}
                      </div>
                    </TableHeader>
                    <TableHeader className="px-6 py-4 text-left font-semibold text-sm" style={{ color: colors.text }}>
                      Description
                    </TableHeader>
                    <TableHeader className="px-6 py-4 text-left font-semibold text-sm" style={{ color: colors.text }}>
                      <div
                        className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity"
                        onClick={() => handleSort('pending')}
                      >
                        Pending
                        {sortField === 'pending' && (
                          sortDirection === 'asc' ?
                          <ArrowUp className="h-4 w-4" /> :
                          <ArrowDown className="h-4 w-4" />
                        )}
                      </div>
                    </TableHeader>
                    <TableHeader className="px-6 py-4 text-left font-semibold text-sm" style={{ color: colors.text }}>
                      <div
                        className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity"
                        onClick={() => handleSort('amount')}
                      >
                        Amount
                        {sortField === 'amount' && (
                          sortDirection === 'asc' ?
                          <ArrowUp className="h-4 w-4" /> :
                          <ArrowDown className="h-4 w-4" />
                        )}
                      </div>
                    </TableHeader>
                    <TableHeader className="px-6 py-4 text-left font-semibold text-sm" style={{ color: colors.text }}>
                      Status
                    </TableHeader>
                    <TableHeader className="px-6 py-4 text-left font-semibold text-sm" style={{ color: colors.text }}>
                      Action
                    </TableHeader>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredApprovals.length > 0 && (
                    <TableRow
                      className="cursor-pointer border-b hover:bg-opacity-50 transition-all"
                      onClick={() => setCurrentIndex(0)}
                    >
                      <TableCell colSpan={6} className="px-6 py-8 text-center">
                        <div className="flex flex-col items-center gap-4">
                          {(() => {
                            const firstApproval = filteredApprovals[0];
                            if (!firstApproval) return null;
                            const IconComponent = firstApproval.icon;
                            return (
                              <div className="p-4 rounded-full" style={{ backgroundColor: firstApproval.color + '20' }}>
                                <IconComponent className="h-8 w-8" style={{ color: firstApproval.color }} />
                              </div>
                            );
                          })()}
                          <div>
                            <h3 className="text-lg font-semibold mb-2" style={{ color: colors.text }}>
                              {filteredApprovals[0].title}
                            </h3>
                            <p className="text-sm mb-4" style={{ color: colors.textMuted }}>
                              {filteredApprovals[0].description}
                            </p>
                            <button
                              className="px-6 py-3 rounded-lg transition-all"
                              style={{ backgroundColor: GLAMOUR_COLORS.gold, color: 'white' }}
                            >
                              View {filteredApprovals.length > 1 ? `First of ${filteredApprovals.length}` : 'Approval'}
                            </button>
                          </div>
                        </div>
                      </TableCell>
                    </TableRow>
                  )}

                  {filteredApprovals.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={6} className="px-6 py-8 text-center">
                        <p className="text-sm" style={{ color: colors.textMuted }}>
                          No approvals found matching the selected filter.
                        </p>
                      </TableCell>
                    </TableRow>
                  )}

                  {/* Show single approval view instead of table */}
                  {filteredApprovals.map((approval) =>
                    <TableRow
                      key={approval.title}
                      className="cursor-pointer border-b hover:bg-opacity-50 transition-all"
                      onClick={() => handleRowClick(approval)}
                    >
                      <TableCell className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div
                            className="p-2 rounded-lg"
                            style={{ backgroundColor: approval.color + '20' }}
                          >
                            <approval.icon className="h-5 w-5" style={{ color: approval.color }} />
                          </div>
                          <div>
                            <p className="text-sm font-semibold" style={{ color: colors.text }}>
                              {approval.title}
                            </p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="px-6 py-4">
                        <p className="text-sm" style={{ color: colors.textMuted }}>
                          {approval.description}
                        </p>
                      </TableCell>
                      <TableCell className="px-6 py-4">
                        <span
                          className="px-3 py-1 text-xs font-medium rounded-full"
                          style={{ backgroundColor: approval.color + '20', color: approval.color }}
                        >
                          {approval.pending}
                        </span>
                      </TableCell>
                      <TableCell className="px-6 py-4">
                        <p className="text-sm font-semibold" style={{ color: colors.text }}>
                          {approval.amount}
                        </p>
                      </TableCell>
                      <TableCell className="px-6 py-4">
                        <span
                          className="px-2 py-1 text-xs font-medium rounded-full"
                          style={{
                            backgroundColor: approval.pending > 0 ? '#fef3c7' : '#d1fae5',
                            color: approval.pending > 0 ? '#92400e' : '#065f46'
                          }}
                        >
                          {approval.pending > 0 ? 'Pending' : 'Clear'}
                        </span>
                      </TableCell>
                      <TableCell className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleRowClick(approval);
                            }}
                            className="flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-lg transition-all hover:opacity-80"
                            style={{
                              backgroundColor: colors.iconGold + '20',
                              color: colors.iconGold
                            }}
                          >
                            <Eye className="h-4 w-4" />
                            View Details
                          </button>
                          {approval.pending > 0 && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleRowClick(approval);
                              }}
                              className="px-3 py-2 text-xs font-medium rounded-lg transition-all"
                              style={{
                                backgroundColor: GLAMOUR_COLORS.gold,
                                color: 'white'
                              }}
                            >
                              Process Now
                            </button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  )}
                  {filteredApprovals.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={6} className="px-6 py-8 text-center">
                        <p className="text-sm" style={{ color: colors.textMuted }}>
                          No approvals found matching the selected filter.
                        </p>
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </div>
        </section>
      </div>

      {/* Approval Modal */}
      {showApprovalModal && selectedApproval && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div
            className="rounded-3xl p-6 w-full max-w-md shadow-2xl"
            style={getGlassCard(theme)}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div
                  className="p-3 rounded-xl"
                  style={{ backgroundColor: selectedApproval.color + '20' }}
                >
                  <selectedApproval.icon className="h-6 w-6" style={{ color: selectedApproval.color }} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold" style={{ color: colors.text }}>
                    {selectedApproval.title}
                  </h3>
                  <p className="text-sm" style={{ color: colors.textMuted }}>
                    {selectedApproval.pending} pending approvals • {selectedApproval.amount}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowApprovalModal(false)}
                className="p-1 rounded-lg hover:bg-opacity-20"
                style={{ color: colors.textMuted }}
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="mb-6">
              <p className="text-sm mb-4" style={{ color: colors.text }}>
                {selectedApproval.description}
              </p>

              {/* Sample Approval Items */}
              <div className="space-y-3 max-h-60 overflow-y-auto">
                {Array.from({ length: Math.min(selectedApproval.pending, 5) }, (_, i) => (
                  <div
                    key={i}
                    className="p-4 rounded-xl border"
                    style={{ background: colors.headerPanel, borderColor: colors.border }}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div
                          className="p-2 rounded-lg"
                          style={{ backgroundColor: selectedApproval.color + '20' }}
                        >
                          <selectedApproval.icon className="h-4 w-4" style={{ color: selectedApproval.color }} />
                        </div>
                        <div>
                          <p className="text-sm font-medium" style={{ color: colors.text }}>
                            Request #{String(i + 1).padStart(3, '0')}
                          </p>
                          <p className="text-xs" style={{ color: colors.textMuted }}>
                            Submitted {new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-semibold" style={{ color: colors.text }}>
                          ₹{Math.floor(Math.random() * 5000) + 500}
                        </p>
                        <span className="text-xs px-2 py-1 rounded-full" style={{
                          backgroundColor: selectedApproval.color + '20',
                          color: selectedApproval.color
                        }}>
                          Pending
                        </span>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={handleReject}
                        disabled={processingAction !== null}
                        className="flex items-center gap-2 flex-1 px-3 py-2 text-xs rounded-lg border transition-all disabled:opacity-50 hover:bg-red-50 dark:hover:bg-red-900/20"
                        style={{ borderColor: '#dc2626', color: '#dc2626' }}
                      >
                        <XCircle className="h-4 w-4" />
                        {processingAction === 'reject' ? 'Rejecting...' : 'Reject'}
                      </button>
                      <button
                        onClick={handleApprove}
                        disabled={processingAction !== null}
                        className="flex items-center gap-2 flex-1 px-3 py-2 text-xs rounded-lg transition-all disabled:opacity-50"
                        style={{ backgroundColor: GLAMOUR_COLORS.gold, color: 'white' }}
                      >
                        <CheckCircle className="h-4 w-4" />
                        {processingAction === 'approve' ? 'Approving...' : 'Approve'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Modal Actions */}
            <div className="flex gap-3">
              <button
                onClick={() => setShowApprovalModal(false)}
                className="flex-1 px-4 py-3 text-sm rounded-xl border transition-all hover:opacity-80"
                style={{ borderColor: colors.border, color: colors.text }}
              >
                Close
              </button>
              {selectedApproval.pending > 1 && (
                <button
                  onClick={handleApprove}
                  disabled={processingAction !== null}
                  className="flex-1 px-4 py-3 text-sm rounded-xl transition-all disabled:opacity-50"
                  style={{ backgroundColor: GLAMOUR_COLORS.gold, color: 'white' }}
                >
                  {processingAction === 'approve' ? 'Processing All...' : `Approve All (${selectedApproval.pending})`}
                </button>
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default FinanceApprovalsPage;