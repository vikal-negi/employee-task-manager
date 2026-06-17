"use client";
import React from 'react';
import { FaCalendarAlt, FaHistory, FaCheck, FaTimes, FaUndo, FaFileExport, FaFilter, FaSearch } from 'react-icons/fa';
import { useTheme } from '@/context/ThemeContext';
import { getGoldButton } from '@/utils/glamourTheme';

interface AppointmentFiltersProps {
    statusFilter: string;
    onStatusChange: (status: string) => void;
    dateFilter: string;
    onDateChange: (date: string) => void;
    onApply: () => void;
    onClear: () => void;
    onRefresh: () => void;
    onExport: () => void;
    loading: boolean;
}

const AppointmentFilters: React.FC<AppointmentFiltersProps> = ({
    statusFilter,
    onStatusChange,
    dateFilter,
    onDateChange,
    onApply,
    onClear,
    onRefresh,
    onExport,
    loading,
}) => {
    const { theme } = useTheme();

    return (
        <div className="bg-gray-50 dark:bg-gray-800/40 rounded-2xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm mb-6">
            <div className="flex flex-wrap items-center gap-6">
                {/* Date Filter */}
                <div className="flex items-center gap-3">
                    <div className="flex items-center space-x-2">
                        <FaCalendarAlt className="w-4 h-4 text-gray-500" />
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Date</span>
                    </div>
                    <div className="relative group">
                        <input
                            type="date"
                            className="border border-gray-300 dark:border-gray-600 rounded-xl px-4 py-2 text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-all duration-200 w-full min-w-[150px] cursor-pointer"
                            value={dateFilter}
                            onChange={(e) => onDateChange(e.target.value)}
                            onClick={(e) => e.currentTarget.showPicker && e.currentTarget.showPicker()}
                        />
                    </div>
                </div>

                {/* Status Filter Pills */}
                <div className="flex items-center gap-3">
                    <div className="flex items-center space-x-2">
                        <FaFilter className="w-4 h-4 text-gray-500" />
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Status</span>
                    </div>
                    <div className="flex items-center gap-2 p-1 bg-gray-200/50 dark:bg-gray-700/50 rounded-xl border border-gray-200 dark:border-gray-600">
                        {[
                            { key: '', label: 'All', icon: FaHistory },
                            { key: 'confirmed', label: 'Confirmed', icon: FaCheck },
                            { key: 'cancelled', label: 'Cancelled', icon: FaTimes },
                        ].map((opt) => {
                            const Icon = opt.icon;
                            const isActive = statusFilter === opt.key;
                            return (
                                <button
                                    key={opt.key}
                                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-xs font-bold transition-all duration-200 ${isActive
                                        ? 'bg-brand-600 text-white shadow-md'
                                        : 'text-gray-600 dark:text-gray-400 hover:text-brand-600 dark:hover:text-brand-400 hover:bg-white dark:hover:bg-gray-600'
                                        }`}
                                    onClick={() => onStatusChange(opt.key)}
                                >
                                    <Icon className={`w-3 h-3 ${isActive ? 'text-white' : ''}`} />
                                    <span>{opt.label}</span>
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="ml-auto flex items-center gap-2">
                    <button
                        className="p-2.5 bg-white dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-xl border border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-600 transition-all shadow-sm"
                        onClick={onRefresh}
                        disabled={loading}
                        title="Refresh"
                    >
                        <FaUndo className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                    </button>
                    <button
                        className="px-6 py-2.5 text-white text-sm font-bold rounded-xl transition-all duration-200 shadow-sm flex items-center space-x-2"
                        style={getGoldButton(theme, "primary")}
                        onClick={onApply}
                    >
                        <FaSearch className="w-4 h-4" />
                        <span>Apply</span>
                    </button>
                    <button
                        className="px-6 py-2.5 bg-gray-500 text-white text-sm font-bold rounded-xl hover:bg-gray-600 transition-all duration-200 shadow-sm flex items-center space-x-2"
                        onClick={onClear}
                    >
                        <FaTimes className="w-4 h-4" />
                        <span>Clear</span>
                    </button>
                    <button
                        className="px-6 py-2.5 bg-[#D4AF37] text-white text-sm font-bold rounded-xl hover:bg-[#BF9B63] transition-all duration-200 shadow-sm flex items-center space-x-2"
                        onClick={onExport}
                    >
                        <FaFileExport className="w-4 h-4" />
                        <span>Export</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AppointmentFilters;
