"use client";
import React from 'react';
import { FaTrash, FaCheckCircle, FaUserFriends, FaClock, FaCalendarAlt, FaCalendarCheck } from 'react-icons/fa';
import { useTheme } from '@/context/ThemeContext';
import { getGlamourColors, GLAMOUR_COLORS } from '@/utils/glamourTheme';
import { Slot, ServiceRow } from '@/types/appointment';
import { convertUTCToIST12Hour } from '@/app/(admin)/(ui-elements)/appointment/utils/timeUtils';

interface AvailabilityTableProps {
    slots: Slot[];
    services: ServiceRow[];
    onDelete: (id: string) => void;
}

const AvailabilityTable: React.FC<AvailabilityTableProps> = ({
    slots,
    services,
    onDelete,
}) => {
    const { theme } = useTheme();
    const colors = getGlamourColors(theme);

    if (slots.length === 0) {
        return (
            <div className="text-center py-20 bg-gray-50/50 dark:bg-gray-800/20 rounded-2xl border-2 border-dashed border-gray-200 dark:border-gray-700">
                <div className="w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
                    <FaCalendarAlt className="w-8 h-8 text-gray-300" />
                </div>
                <h3 className="text-lg font-bold dark:text-white">No availability slots defined</h3>
                <p className="text-gray-500 text-sm">Select a service above to view its availability slots.</p>
            </div>
        );
    }

    return (
        <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {slots.map((slot) => {
                const service = services.find(s => s.id === slot.service_id);
                const isFull = slot.booked >= slot.capacity;
                const percentage = Math.min((slot.booked / slot.capacity) * 100, 100);

                return (
                    <div key={slot.id} className="relative group bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
                        <div className="flex justify-between items-start mb-4">
                            <div className="flex flex-col">
                                <span className="text-[10px] font-bold text-brand-400 uppercase tracking-widest mb-1">{service?.name || 'Unknown Service'}</span>
                                <div className="flex items-center space-x-2">
                                    <FaCalendarCheck className={`w-3 h-3 ${isFull ? 'text-red-500' : 'text-green-500'}`} />
                                    <span className="text-sm font-bold text-gray-900 dark:text-white">Time Slot</span>
                                </div>
                            </div>
                            <button
                                onClick={() => onDelete(slot.id)}
                                className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-all"
                                title="Delete slot"
                            >
                                <FaTrash className="w-4 h-4" />
                            </button>
                        </div>

                        <div className="space-y-4 mb-6">
                            <div className="flex items-center space-x-4">
                                <div className="p-3 rounded-xl bg-gray-50 dark:bg-gray-700 text-brand-500">
                                    <FaClock className="w-4 h-4" />
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-[10px] font-bold text-gray-400 uppercase">Schedule</span>
                                    <span className="text-xs font-bold text-gray-700 dark:text-gray-200">
                                        {convertUTCToIST12Hour(slot.start_utc)} — {convertUTCToIST12Hour(slot.end_utc)}
                                    </span>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <div className="flex items-center justify-between text-xs font-bold mb-1">
                                    <span className="text-gray-500">Occupancy</span>
                                    <span className={isFull ? 'text-red-600' : 'text-brand-600'}>
                                        {slot.booked}/{slot.capacity} booked
                                    </span>
                                </div>
                                <div className="h-2 w-full bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                                    <div
                                        className={`h-full rounded-full transition-all duration-1000 ${isFull ? 'bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)]' : 'bg-brand-500'}`}
                                        style={{ width: `${percentage}%` }}
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center gap-2 pt-4 border-t border-gray-100 dark:border-gray-700">
                            <div className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${isFull ? 'bg-red-50 text-red-600 border-red-100' : 'bg-green-50 text-green-600 border-green-100'}`}>
                                {isFull ? 'Slot Full' : 'Available'}
                            </div>
                            <div className="flex -space-x-2 ml-auto">
                                {[...Array(Math.min(slot.booked, 3))].map((_, i) => (
                                    <div key={i} className="w-6 h-6 rounded-full border-2 border-white dark:border-gray-800 bg-gray-200 dark:bg-gray-600 flex items-center justify-center text-[10px] font-bold">
                                        <FaUserFriends className="w-3 h-3 text-gray-500" />
                                    </div>
                                ))}
                                {slot.booked > 3 && (
                                    <div className="w-6 h-6 rounded-full border-2 border-white dark:border-gray-800 bg-brand-50 text-brand-600 flex items-center justify-center text-[8px] font-bold">
                                        +{slot.booked - 3}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default AvailabilityTable;
