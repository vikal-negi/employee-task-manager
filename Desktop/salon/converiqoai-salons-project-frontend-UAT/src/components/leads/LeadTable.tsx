"use client";
import React from "react";
import Link from "next/link";
import { Table, TableHeader, TableBody, TableRow, TableCell } from "@/components/ui/table";
import StatusBadge from "@/components/ui-core/StatusBadge";
import { getLeadId, isTrueDuplicate, getLeadScore } from "@/utils/leadUtils";
import { Lead } from "@/hooks/useLeadFilters";

interface LeadTableProps {
    leads: Lead[];
    loading: boolean;
    selectedIds: (number | string)[];
    onSelectAll: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onSelectOne: (id: number | string) => (e: React.ChangeEvent<HTMLInputElement>) => void;
    onEdit: (lead: Lead) => void;
    onDelete: (id: number | string) => void;
    onOpenAppointments: (lead: Lead) => void;
}

const LeadTable: React.FC<LeadTableProps> = ({
    leads,
    loading,
    selectedIds,
    onSelectAll,
    onSelectOne,
    onEdit,
    onDelete,
    onOpenAppointments,
}) => {
    if (loading) {
        return (
            <div className="w-full bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-sm p-4 animate-pulse">
                <div className="h-10 bg-gray-100 dark:bg-gray-700/50 mb-4 rounded" />
                {Array.from({ length: 5 }).map((_, i) => (
                    <div key={i} className="h-16 bg-gray-50 dark:bg-gray-700/30 mb-2 rounded" />
                ))}
            </div>
        );
    }

    if (leads.length === 0) {
        return (
            <div className="text-center py-20 bg-white dark:bg-gray-800 rounded-xl shadow-sm">
                <div className="w-20 h-20 bg-brand-50/50 dark:bg-brand-900/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-10 h-10 text-brand-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                </div>
                <h3 className="text-xl font-bold dark:text-white">No Leads Found</h3>
                <p className="text-gray-500">Your search didn&apos;t match any leads.</p>
            </div>
        );
    }

    return (
        <div className="w-full">
            {/* Desktop & Tablet Table View */}
            <div className="hidden md:block w-full overflow-x-auto bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-brand-50/50 dark:border-brand-900/20">
                <Table className="w-full">
                    <TableHeader className="bg-brand-50/20 dark:bg-brand-900/10 border-b border-brand-100 dark:border-brand-800/50">
                        <TableRow>
                            <TableCell isHeader className="px-3 py-5">
                                <input
                                    type="checkbox"
                                    checked={leads.length > 0 && selectedIds.length === leads.length}
                                    onChange={onSelectAll}
                                    className="w-4 h-4 text-brand-500 bg-white border-brand-200 rounded-lg focus:ring-brand-500 transition-all cursor-pointer"
                                />
                            </TableCell>
                            <TableCell isHeader className="px-3 py-5 text-left text-sm font-bold text-gray-700 dark:text-gray-300 tracking-wider">Lead ID</TableCell>
                            <TableCell isHeader className="px-3 py-5 text-left text-sm font-bold text-gray-700 dark:text-gray-300 tracking-wider">Contact</TableCell>
                            <TableCell isHeader className="px-3 py-5 text-left text-sm font-bold text-gray-700 dark:text-gray-300 tracking-wider">Communication</TableCell>
                            <TableCell isHeader className="px-3 py-5 text-left text-sm font-bold text-gray-700 dark:text-gray-300 tracking-wider">Source</TableCell>
                            <TableCell isHeader className="px-3 py-5 text-left text-sm font-bold text-gray-700 dark:text-gray-300 tracking-wider">Luxe Score</TableCell>
                            <TableCell isHeader className="px-3 py-5 text-left text-sm font-bold text-gray-700 dark:text-gray-300 tracking-wider">Status</TableCell>
                            <TableCell isHeader className="px-3 py-5 text-center text-sm font-bold text-gray-700 dark:text-gray-300 tracking-wider">Management</TableCell>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {leads.map((lead) => (
                            <TableRow key={lead.id} className="border-b border-brand-50 dark:border-brand-900/10 hover:bg-brand-50/20 dark:hover:bg-brand-500/5 transition-all duration-200 group">
                                <TableCell className="px-3 py-6">
                                    <input
                                        type="checkbox"
                                        checked={selectedIds.includes(lead.id)}
                                        onChange={onSelectOne(lead.id)}
                                        className="w-4 h-4 text-brand-500 bg-white border-brand-200 rounded-lg focus:ring-brand-500 cursor-pointer"
                                    />
                                </TableCell>

                                <TableCell className="px-3 py-6">
                                    <Link
                                        href={`/crm-leads/crm-threads/${lead.id}`}
                                        className={`${isTrueDuplicate(lead) ? 'bg-brand-50 text-brand-600' : 'text-brand-500'} font-bold flex items-center gap-1 hover:underline`}
                                    >
                                        {getLeadId(lead)}
                                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                        </svg>
                                    </Link>
                                </TableCell>

                                <TableCell className="px-3 py-6 min-w-[200px] max-w-[300px]">
                                    <div className="flex items-center gap-3 overflow-hidden">
                                        <div className="w-10 h-10 flex-shrink-0 bg-gradient-to-br from-brand-400 to-brand-600 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-md">
                                            {lead.name?.charAt(0)?.toUpperCase() || '?'}
                                        </div>
                                        <div className="flex flex-col overflow-hidden">
                                            <span className="font-bold text-gray-900 dark:text-white truncate" title={lead.name}>{lead.name}</span>
                                        </div>
                                    </div>
                                </TableCell>

                                <TableCell className="px-3 py-6 min-w-[200px] max-w-[250px]">
                                    <div className="flex flex-col space-y-1 overflow-hidden">
                                        {lead.email && (
                                            <span className="text-xs text-brand-600 dark:text-brand-400 font-medium bg-brand-50/50 dark:bg-brand-900/20 px-2 py-0.5 rounded-md w-fit truncate max-w-full" title={lead.email}>
                                                {lead.email}
                                            </span>
                                        )}
                                        <span className="text-sm font-semibold text-gray-700 dark:text-gray-300 truncate">{lead.phone || 'No phone'}</span>
                                    </div>
                                </TableCell>

                                <TableCell className="px-3 py-6 font-bold text-gray-600 dark:text-gray-400">{lead.source}</TableCell>

                                <TableCell className="px-3 py-6">
                                    <div className="px-3 py-1 bg-brand-50/50 dark:bg-brand-900/10 border border-brand-100 dark:border-brand-800 text-brand-600 dark:text-brand-400 rounded-full text-xs font-bold w-fit">
                                        {getLeadScore(lead)}
                                    </div>
                                </TableCell>

                                <TableCell className="px-3 py-6">
                                    <StatusBadge status={lead.status} />
                                </TableCell>

                                <TableCell className="px-3 py-6">
                                    <div className="flex items-center justify-center gap-2">
                                        <button
                                            onClick={() => onEdit(lead)}
                                            className="p-2 rounded-xl bg-gray-50 dark:bg-gray-800 text-gray-400 hover:text-brand-500 hover:bg-brand-50 dark:hover:bg-brand-900/20 transition-all group-hover:scale-110"
                                        >
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                            </svg>
                                        </button>
                                        <button
                                            onClick={() => onDelete(lead.id)}
                                            className="p-2 rounded-xl bg-gray-50 dark:bg-gray-800 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all group-hover:scale-110"
                                        >
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                            </svg>
                                        </button>
                                    </div>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>

            {/* Mobile Card Layout */}
            <div className="md:hidden space-y-4">
                {leads.map((lead) => (
                    <div key={lead.id} className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-sm border border-brand-100 dark:border-brand-900/20">
                        <div className="flex items-start justify-between mb-4">
                            <div className="flex items-center gap-3">
                                <input
                                    type="checkbox"
                                    checked={selectedIds.includes(lead.id)}
                                    onChange={onSelectOne(lead.id)}
                                    className="w-5 h-5 text-brand-500 bg-white border-brand-200 rounded-lg focus:ring-brand-500"
                                />
                                <Link
                                    href={`/crm-leads/crm-threads/${lead.id}`}
                                    className="text-brand-500 font-bold text-sm hover:underline flex items-center gap-1"
                                >
                                    {getLeadId(lead)}
                                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                    </svg>
                                </Link>
                            </div>
                            <StatusBadge status={lead.status} />
                        </div>

                        <div className="flex items-center gap-4 mb-4">
                            <div className="w-12 h-12 bg-gradient-to-br from-brand-400 to-brand-600 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-md">
                                {lead.name?.charAt(0)?.toUpperCase()}
                            </div>
                            <div className="flex flex-col overflow-hidden">
                                <span className="font-bold text-gray-900 dark:text-white text-lg truncate" title={lead.name}>{lead.name}</span>
                                <span className="text-sm text-gray-500">{lead.source}</span>
                            </div>
                        </div>

                        <div className="space-y-3 mb-5">
                            <div className="flex items-center gap-3 text-sm">
                                <svg className="w-4 h-4 text-brand-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                                <span className="text-gray-600 dark:text-gray-300 truncate">{lead.email}</span>
                            </div>
                            <div className="flex items-center gap-3 text-sm">
                                <svg className="w-4 h-4 text-brand-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                </svg>
                                <span className="text-gray-700 dark:text-gray-200 font-semibold">{lead.phone}</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Luxe Score:</span>
                                <div className="px-3 py-0.5 bg-brand-50 dark:bg-brand-900/20 border border-brand-100 dark:border-brand-800 text-brand-600 dark:text-brand-400 rounded-full text-xs font-bold">
                                    {getLeadScore(lead)}
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center gap-2 pt-4 border-t border-gray-100 dark:border-gray-700">
                            <button
                                onClick={() => onEdit(lead)}
                                className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-brand-50 dark:bg-brand-900/20 text-brand-600 dark:text-brand-400 font-bold text-sm hover:bg-brand-100 transition-colors"
                            >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                </svg>
                                Edit
                            </button>
                            <button
                                onClick={() => onDelete(lead.id)}
                                className="px-4 py-2.5 rounded-xl bg-red-50 dark:bg-red-900/10 text-red-500 hover:bg-red-100 transition-colors"
                            >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                </svg>
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default LeadTable;
