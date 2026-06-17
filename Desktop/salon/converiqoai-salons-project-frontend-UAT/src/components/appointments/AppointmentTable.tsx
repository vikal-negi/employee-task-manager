"use client";
import React from "react";
import { Table, TableHeader, TableBody, TableRow, TableCell } from "@/components/ui/table";
import { FaEdit, FaTrash, FaCalendarAlt, FaBriefcase, FaUserCircle, FaBullseye, FaComments } from 'react-icons/fa';
import { useTheme } from '@/context/ThemeContext';
import { getGlamourColors } from '@/utils/glamourTheme';
import { convertUTCToIST12Hour } from '@/app/(admin)/(ui-elements)/appointment/utils/timeUtils';

export type AppointmentRow = {
    id: string;
    reference_id?: string;
    display_name?: string;
    source?: string;
    source_id?: string;
    service_name?: string;
    date: string;
    time: string;
    status: string;
    type?: string;
    customer_name?: string;
    customer_email?: string;
    lead_id?: string;
    redirect_url?: string;
    created_at?: string;
    updated_at?: string;
    user_name?: string;
    user_email?: string;
    reason?: string;
    booked_by?: string;
    source_name?: string;
    history?: Array<{
        action: string;
        timestamp: string;
        user: string;
        details?: string;
    }>;
};

interface AppointmentTableProps {
    appointments: AppointmentRow[];
    loading: boolean;
    onEdit: (appointment: AppointmentRow) => void;
    onCancel: (appointment: AppointmentRow) => void;
}

const AppointmentTable: React.FC<AppointmentTableProps> = ({
    appointments,
    loading,
    onEdit,
    onCancel,
}) => {
    const { theme } = useTheme();
    const colors = getGlamourColors(theme);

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

    if (appointments.length === 0) {
        return (
            <div className="text-center py-20 bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700">
                <div className="w-20 h-20 bg-brand-50/50 dark:bg-brand-900/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <FaCalendarAlt className="w-10 h-10 text-brand-300" />
                </div>
                <h3 className="text-xl font-bold dark:text-white">No Appointments Found</h3>
                <p className="text-gray-500">Your search didn&apos;t match any records.</p>
            </div>
        );
    }

    return (
        <div className="w-full">
            {/* Desktop & Tablet Table View */}
            <div className="hidden lg:block w-full overflow-hidden bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700">
                <div className="overflow-x-auto">
                    <Table className="min-w-full text-sm">
                        <TableHeader className="bg-gray-50 dark:bg-gray-700 border-b border-gray-200 dark:border-gray-600">
                            <TableRow>
                                <TableCell isHeader className="px-6 py-4 text-[11px] font-bold text-gray-700 dark:text-gray-200 tracking-wider">ID</TableCell>
                                <TableCell isHeader className="px-6 py-4 text-[11px] font-bold text-gray-700 dark:text-gray-200 tracking-wider">Customer</TableCell>
                                <TableCell isHeader className="px-6 py-4 text-[11px] font-bold text-gray-700 dark:text-gray-200 tracking-wider">Service</TableCell>
                                <TableCell isHeader className="px-6 py-4 text-[11px] font-bold text-gray-700 dark:text-gray-200 tracking-wider">Date & Time</TableCell>
                                <TableCell isHeader className="px-6 py-4 text-[11px] font-bold text-gray-700 dark:text-gray-200 tracking-wider">Status</TableCell>
                                <TableCell isHeader className="px-6 py-4 text-[11px] font-bold text-gray-700 dark:text-gray-200 tracking-wider">Source info</TableCell>
                                <TableCell isHeader className="px-6 py-4 text-[11px] font-bold text-gray-700 dark:text-gray-200 tracking-wider">Actions</TableCell>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {appointments.map((a, idx) => (
                                <TableRow key={a.id} className={`hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200 ${idx % 2 === 0 ? 'bg-white dark:bg-gray-800' : 'bg-gray-50/50 dark:bg-gray-700/50'}`}>
                                    <TableCell className="px-6 py-4">
                                        <div className="text-xs font-mono text-gray-600 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 px-3 py-1 rounded-lg inline-block">
                                            {a.reference_id || a.id.slice(-6)}
                                        </div>
                                    </TableCell>
                                    <TableCell className="px-6 py-4">
                                        <div className="flex flex-col">
                                            <span className="font-bold text-gray-900 dark:text-white">
                                                {a.display_name || a.customer_name || a.user_name || a.source_name || '-'}
                                            </span>
                                            <span className="text-xs text-gray-500 truncate max-w-[150px]">
                                                {a.customer_email || a.user_email || a.source_id || '-'}
                                            </span>
                                        </div>
                                    </TableCell>
                                    <TableCell className="px-6 py-4">
                                        <span className="font-medium text-gray-800 dark:text-gray-200">{a.service_name || '-'}</span>
                                    </TableCell>
                                    <TableCell className="px-6 py-4">
                                        <div className="flex flex-col">
                                            <span className="font-semibold text-gray-900 dark:text-white">{a.date}</span>
                                            <span className="text-xs text-brand-600 dark:text-brand-400 font-bold">{convertUTCToIST12Hour(a.time) || a.time}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell className="px-6 py-4">
                                        <span
                                            className="px-3 py-1 rounded-full text-[10px] font-bold border uppercase tracking-wider"
                                            style={{
                                                background: a.status === 'confirmed' ? "#22c55e" : a.status === 'cancelled' ? "#ef4444" : colors.gold,
                                                color: a.status === 'confirmed' || a.status === 'cancelled' ? "#ffffff" : colors.iconGold,
                                                borderColor: a.status === 'confirmed' ? "#22c55e" : a.status === 'cancelled' ? "#ef4444" : colors.borderGold,
                                            }}
                                        >
                                            {a.status}
                                        </span>
                                    </TableCell>
                                    <TableCell className="px-6 py-4">
                                        <div className="flex items-center gap-2">
                                            {a.booked_by && (
                                                <span className="text-gray-500" title={`Booked by: ${a.booked_by}`}>
                                                    {a.booked_by === 'job' && <FaBriefcase className="w-3 h-3" />}
                                                    {a.booked_by === 'leads' && <FaBullseye className="w-3 h-3" />}
                                                    {a.booked_by === 'customer' && <FaUserCircle className="w-3 h-3" />}
                                                </span>
                                            )}
                                            {a.source && (
                                                <span className="text-xs font-medium text-gray-600 dark:text-gray-400 capitalize">
                                                    {a.source}
                                                </span>
                                            )}
                                        </div>
                                    </TableCell>
                                    <TableCell className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex items-center space-x-2">
                                            <button
                                                onClick={() => onEdit(a)}
                                                className="p-2 text-green-600 hover:text-green-700 hover:bg-green-50 dark:hover:bg-green-900/20 rounded-xl transition-all"
                                                title="Edit"
                                            >
                                                <FaEdit className="w-4 h-4" />
                                            </button>
                                            <button
                                                onClick={() => onCancel(a)}
                                                className="p-2 text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-all"
                                                title="Cancel"
                                            >
                                                <FaTrash className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            </div>

            {/* Mobile & Small Tablet Card Layout */}
            <div className="lg:hidden space-y-4">
                {appointments.map((a) => (
                    <div key={a.id} className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow">
                        <div className="flex items-start justify-between mb-4">
                            <div className="text-[10px] font-mono font-bold text-gray-500 bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded-md">
                                {a.reference_id || a.id.slice(-6)}
                            </div>
                            <span
                                className="px-3 py-0.5 rounded-full text-[10px] font-bold border uppercase tracking-wider"
                                style={{
                                    background: a.status === 'confirmed' ? "#22c55e" : a.status === 'cancelled' ? "#ef4444" : colors.gold,
                                    color: a.status === 'confirmed' || a.status === 'cancelled' ? "#ffffff" : colors.iconGold,
                                    borderColor: a.status === 'confirmed' ? "#22c55e" : a.status === 'cancelled' ? "#ef4444" : colors.borderGold,
                                }}
                            >
                                {a.status}
                            </span>
                        </div>

                        <div className="flex items-center gap-4 mb-4">
                            <div className="w-12 h-12 bg-gradient-to-br from-brand-400 to-brand-600 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-sm">
                                {(a.display_name || a.customer_name || 'G').charAt(0).toUpperCase()}
                            </div>
                            <div className="flex flex-col overflow-hidden">
                                <span className="font-bold text-gray-900 dark:text-white truncate">
                                    {a.display_name || a.customer_name || a.user_name || a.source_name || '-'}
                                </span>
                                <span className="text-xs text-gray-500 truncate">
                                    {a.service_name || '-'}
                                </span>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4 mb-5 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-xl border border-gray-100 dark:border-gray-600">
                            <div className="flex flex-col">
                                <span className="text-[10px] font-bold text-gray-400 uppercase">Date</span>
                                <span className="text-sm font-bold text-gray-700 dark:text-white">{a.date}</span>
                            </div>
                            <div className="flex flex-col">
                                <span className="text-[10px] font-bold text-gray-400 uppercase">Time</span>
                                <span className="text-sm font-bold text-brand-600 dark:text-brand-400">{convertUTCToIST12Hour(a.time) || a.time}</span>
                            </div>
                        </div>

                        <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-gray-700">
                            <div className="flex items-center gap-2">
                                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">Source:</span>
                                <div className="flex items-center gap-1.5 px-2 py-0.5 bg-gray-100 dark:bg-gray-700 rounded-full border border-gray-200 dark:border-gray-600">
                                    {a.source === 'chat' && <FaComments className="w-2.5 h-2.5 text-blue-500" />}
                                    {a.source === 'lead' && <FaBullseye className="w-2.5 h-2.5 text-brand-500" />}
                                    {a.source === 'customer' && <FaUserCircle className="w-2.5 h-2.5 text-gray-500" />}
                                    <span className="text-[10px] font-bold text-gray-600 dark:text-gray-300 capitalize">{a.source || 'Direct'}</span>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <button
                                    onClick={() => onEdit(a)}
                                    className="p-2.5 rounded-xl bg-green-50 dark:bg-green-900/20 text-green-600 hover:bg-green-100 transition-colors"
                                >
                                    <FaEdit className="w-4 h-4" />
                                </button>
                                <button
                                    onClick={() => onCancel(a)}
                                    className="p-2.5 rounded-xl bg-red-50 dark:bg-red-900/10 text-red-500 hover:bg-red-100 transition-colors"
                                >
                                    <FaTrash className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default AppointmentTable;
