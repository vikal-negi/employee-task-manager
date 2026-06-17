"use client";
import React from 'react';
import { FaEdit, FaTrash, FaCheckCircle, FaExclamationCircle, FaUserTag, FaClock, FaEye } from 'react-icons/fa';
import { useTheme } from '@/context/ThemeContext';
import { getGlamourColors, getGoldButton, GLAMOUR_COLORS } from '@/utils/glamourTheme';
import { ServiceRow, Role } from '@/types/appointment';

interface ServiceGridProps {
    services: ServiceRow[];
    loading: boolean;
    error: string | null;
    isSuperAdmin: boolean;
    availableRoles: Role[];
    currentUserRole: string | null;
    onView: (service: ServiceRow) => void;
    onEdit?: (service: ServiceRow) => void;
    onDelete?: (service: ServiceRow) => void;
}

const ServiceGrid: React.FC<ServiceGridProps> = ({
    services,
    loading,
    error,
    isSuperAdmin,
    availableRoles,
    currentUserRole,
    onView,
    onEdit,
    onDelete,
}) => {
    const { theme } = useTheme();
    const colors = getGlamourColors(theme);

    if (loading) {
        return (
            <div className="grid gap-6 grid-cols-1 md:grid-cols-2">
                {Array.from({ length: 4 }).map((_, i) => (
                    <div key={i} className="h-64 bg-gray-100 dark:bg-gray-700/50 rounded-2xl animate-pulse shadow-sm" />
                ))}
            </div>
        );
    }

    if (error) {
        return (
            <div className="p-6 rounded-2xl bg-brand-50/50 dark:bg-brand-900/10 border border-brand-100 dark:border-brand-800 text-brand-600 dark:text-brand-400 flex items-center space-x-3">
                <FaExclamationCircle className="w-5 h-5 flex-shrink-0" />
                <span className="font-medium">{error}</span>
            </div>
        );
    }

    if (services.length === 0) {
        return (
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 p-8 text-center">
                <div className="w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
                    <FaCheckCircle className="w-8 h-8 text-gray-400" />
                </div>
                <p className="text-gray-600 dark:text-gray-300 font-medium">
                    {isSuperAdmin
                        ? 'No services found.'
                        : `No services assigned to your role (${currentUserRole || 'Unknown'}).`}
                </p>
                {!isSuperAdmin && <p className="text-sm text-gray-400 mt-2">Contact an administrator to assign services.</p>}
            </div>
        );
    }

    return (
        <div className="grid gap-6 grid-cols-1 md:grid-cols-2">
            {services.map((s) => (
                <div key={s.id} className="group bg-white dark:bg-gray-800 rounded-2xl shadow-md border border-gray-200 dark:border-gray-700 p-6 hover:shadow-xl hover:border-brand-200 dark:hover:border-brand-800 transition-all duration-300 transform hover:-translate-y-1">
                    <div className="flex items-start justify-between mb-6">
                        <div className="flex-1">
                            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">{s.name}</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-300 mb-4 line-clamp-2 min-h-[40px] leading-relaxed">{s.description || 'No description provided'}</p>

                            <div className="flex flex-wrap items-center gap-4">
                                <div className="flex items-center space-x-2 text-xs font-semibold px-2.5 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-full border border-gray-200 dark:border-gray-600">
                                    <FaClock className="w-3 h-3 text-brand-500" />
                                    <span>{s.duration || 60} min</span>
                                </div>
                                {s.role_id && (
                                    <div className="flex items-center space-x-2 text-xs font-semibold px-2.5 py-1 bg-brand-50 dark:bg-brand-900/20 text-brand-600 dark:text-brand-400 rounded-full border border-brand-100 dark:border-brand-800">
                                        <FaUserTag className="w-3 h-3" />
                                        <span>
                                            {availableRoles.find(r => r.id === s.role_id)?.name || 'Unknown Role'}
                                        </span>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-6">
                        <div className="rounded-2xl p-4 border border-brand-100 dark:border-brand-900/30 bg-gradient-to-br from-white to-brand-50/30 dark:from-gray-800 dark:to-brand-900/10 shadow-sm">
                            <div className="text-[10px] font-bold text-brand-400 uppercase tracking-widest mb-1">Today</div>
                            <div className="text-2xl font-extrabold text-gray-900 dark:text-white">{s.counts.today}</div>
                        </div>
                        <div className="rounded-2xl p-4 border border-brand-100 dark:border-brand-900/30 bg-gradient-to-br from-white to-brand-50/30 dark:from-gray-800 dark:to-brand-900/10 shadow-sm">
                            <div className="text-[10px] font-bold text-brand-400 uppercase tracking-widest mb-1">Confirmed</div>
                            <div className="text-2xl font-extrabold text-gray-900 dark:text-white">{s.counts.confirmed}</div>
                        </div>
                    </div>

                    <div className="flex gap-3 pt-4 border-t border-gray-100 dark:border-gray-700">
                        <button
                            className="flex-1 py-3.5 rounded-xl text-white text-sm font-bold transition-all duration-300 shadow-lg hover:shadow-brand-500/20 active:scale-95 flex items-center justify-center space-x-2"
                            style={getGoldButton(theme, "primary")}
                            onClick={() => onView(s)}
                        >
                            <FaEye className="w-4 h-4" />
                            <span>View Appointments</span>
                        </button>
                        {isSuperAdmin && onEdit && (
                            <button
                                className="px-5 py-3.5 rounded-xl bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-sm font-bold hover:bg-gray-200 dark:hover:bg-gray-600 transition-all flex items-center space-x-1"
                                onClick={() => onEdit(s)}
                            >
                                <FaEdit className="w-4 h-4" />
                            </button>
                        )}
                        {isSuperAdmin && onDelete && (
                            <button
                                className="px-5 py-3.5 rounded-xl bg-red-50 dark:bg-red-900/20 text-red-500 text-sm font-bold hover:bg-red-100 dark:hover:bg-red-900/40 transition-all flex items-center space-x-1"
                                onClick={() => onDelete(s)}
                            >
                                <FaTrash className="w-4 h-4" />
                            </button>
                        )}
                    </div>
                </div>
            ))}
        </div>
    );
};

export default ServiceGrid;
