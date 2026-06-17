"use client";
import React from "react";
import { Search, Filter, Upload, Download, RefreshCw, Plus } from "lucide-react";

interface LeadFilterBarProps {
    searchQuery: string;
    onSearchChange: (value: string) => void;
    statusFilter: string;
    onStatusChange: (value: string) => void;
    onAddLead: () => void;
    onUpload: () => void;
    onDownload: () => void;
    onRefresh: () => void;
}

const LeadFilterBar: React.FC<LeadFilterBarProps> = ({
    searchQuery,
    onSearchChange,
    statusFilter,
    onStatusChange,
    onAddLead,
    onUpload,
    onDownload,
    onRefresh,
}) => {
    return (
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8 p-4 bg-white/50 dark:bg-gray-800/50 backdrop-blur-xl rounded-2xl border border-brand-50/50 dark:border-brand-900/20 shadow-sm">
            <div className="flex flex-col sm:flex-row items-center gap-3 flex-1">
                {/* Search Input */}
                <div className="relative flex-1 w-full">
                    <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-400" />
                    <input
                        type="text"
                        placeholder="Search leads by name, email, or phone..."
                        value={searchQuery}
                        onChange={(e) => onSearchChange(e.target.value)}
                        className="w-full pl-11 pr-4 py-2.5 bg-white dark:bg-gray-800 border border-brand-100/50 dark:border-brand-900/30 rounded-xl focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500/50 dark:text-white transition-all outline-none text-sm placeholder:text-gray-400 dark:placeholder:text-gray-500"
                    />
                </div>

                {/* Status Filter */}
                <div className="relative w-full sm:w-48">
                    <Filter className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-400 pointer-events-none" />
                    <select
                        value={statusFilter}
                        onChange={(e) => onStatusChange(e.target.value)}
                        className="w-full pl-11 pr-10 py-2.5 bg-white dark:bg-gray-800 border border-brand-100/50 dark:border-brand-900/30 rounded-xl focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500/50 dark:text-white appearance-none transition-all outline-none cursor-pointer text-sm font-medium"
                    >
                        <option value="all">All Status</option>
                        <option value="new">New</option>
                        <option value="open">Open</option>
                        <option value="in process">In Process</option>
                        <option value="won">Won</option>
                        <option value="lost">Lost</option>
                    </select>
                    <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
                        <svg className="w-4 h-4 text-brand-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                    </div>
                </div>
            </div>

            <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap">
                <button
                    onClick={onRefresh}
                    title="Refresh Data"
                    className="p-2.5 bg-white dark:bg-gray-800 border border-brand-100/50 dark:border-brand-900/30 text-gray-700 dark:text-gray-300 rounded-xl hover:bg-brand-50/50 dark:hover:bg-brand-900/10 transition-all shadow-sm group"
                >
                    <RefreshCw className="w-4 h-4 group-hover:rotate-180 transition-transform duration-500" />
                </button>

                <button
                    onClick={onUpload}
                    title="Upload CSV/Excel"
                    className="p-2.5 bg-white dark:bg-gray-800 border border-brand-100/50 dark:border-brand-900/30 text-gray-700 dark:text-gray-300 rounded-xl hover:bg-brand-50/50 dark:hover:bg-brand-900/10 transition-all shadow-sm"
                >
                    <Upload className="w-4 h-4" />
                </button>

                <button
                    onClick={onDownload}
                    title="Download Report"
                    className="p-2.5 bg-white dark:bg-gray-800 border border-brand-100/50 dark:border-brand-900/30 text-gray-700 dark:text-gray-300 rounded-xl hover:bg-brand-50/50 dark:hover:bg-brand-900/10 transition-all shadow-sm mr-2"
                >
                    <Download className="w-4 h-4" />
                </button>

                <button
                    onClick={onAddLead}
                    className="px-5 py-2.5 bg-gradient-to-r from-brand-400 to-brand-600 text-white rounded-xl hover:from-brand-500 hover:to-brand-700 transition-all flex items-center gap-2 font-bold shadow-lg shadow-brand-500/20 hover:scale-[1.02] active:scale-[0.98] text-sm whitespace-nowrap"
                >
                    <Plus className="w-4 h-4" />
                    Create Lead
                </button>
            </div>
        </div>
    );
};

export default LeadFilterBar;
