"use client";
import React, { useState } from 'react';
import { FaCalendarTimes, FaTimes, FaExclamationTriangle, FaUserCircle, FaBriefcase, FaEnvelope } from 'react-icons/fa';
import { AppointmentRow } from '@/types/appointment';

interface CancelAppointmentModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (id: string, reason: string) => void;
    appointment: AppointmentRow | null;
    isSubmitting: boolean;
}

const CancelAppointmentModal: React.FC<CancelAppointmentModalProps> = ({
    isOpen,
    onClose,
    onSubmit,
    appointment,
    isSubmitting
}) => {
    const [reason, setReason] = useState('');

    if (!isOpen || !appointment) return null;

    const handleSubmit = () => {
        onSubmit(appointment.id, reason);
    };

    return (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-50 p-4 animate-in fade-in duration-500">
            <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl w-full max-w-xl max-h-[90vh] overflow-hidden flex flex-col border border-red-100 dark:border-red-900/30">
                <div className="flex items-center justify-between p-6 border-b border-red-50 dark:border-red-900/10 bg-red-50/30 dark:bg-red-900/10">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-red-100 dark:bg-red-900/30 rounded-2xl flex items-center justify-center">
                            <FaCalendarTimes className="w-6 h-6 text-red-600" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white tracking-tight">Cancel Appointment</h3>
                            <p className="text-xs text-red-500 font-medium tracking-tight">This action will void the booking</p>
                        </div>
                    </div>
                    <button onClick={onClose} className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-all">
                        <FaTimes className="w-5 h-5" />
                    </button>
                </div>

                <div className="p-8 overflow-y-auto space-y-6">
                    <div className="p-5 bg-amber-50 dark:bg-amber-900/10 rounded-2xl border border-amber-100 dark:border-amber-900/30 flex items-start space-x-4">
                        <FaExclamationTriangle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-1" />
                        <div>
                            <p className="text-sm font-bold text-amber-800 dark:text-amber-500 mb-1 uppercase tracking-widest text-[10px]">Important Notice</p>
                            <p className="text-sm text-amber-700 dark:text-amber-400/80 leading-relaxed font-medium">
                                Cancelling this appointment will notify the customer and free up the time slot. This action cannot be undone.
                            </p>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-2xl border border-gray-100 dark:border-gray-600 space-y-2">
                                <div className="flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                                    <FaUserCircle className="w-3 h-3" />
                                    <span>Session For</span>
                                </div>
                                <p className="text-sm font-bold text-gray-900 dark:text-white truncate">
                                    {appointment.customer_name || appointment.display_name || '-'}
                                </p>
                                <div className="flex items-center gap-1 text-[10px] text-gray-500 font-medium truncate">
                                    <FaEnvelope className="w-3 h-3" />
                                    <span>{appointment.customer_email || appointment.user_email || '-'}</span>
                                </div>
                            </div>
                            <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-2xl border border-gray-100 dark:border-gray-600 space-y-2">
                                <div className="flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                                    <FaBriefcase className="w-3 h-3" />
                                    <span>Scheduled Slot</span>
                                </div>
                                <p className="text-sm font-bold text-brand-600 dark:text-brand-400 truncate">
                                    {appointment.service_name || '-'}
                                </p>
                                <div className="flex items-center gap-2 text-[10px] text-gray-600 dark:text-gray-300 font-bold whitespace-nowrap">
                                    <span>{appointment.date}</span>
                                    <span className="w-1 h-1 bg-gray-300 dark:bg-gray-600 rounded-full" />
                                    <span>{appointment.time}</span>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-500 uppercase tracking-widest px-1">Reason for Cancellation *</label>
                            <textarea
                                value={reason}
                                onChange={(e) => setReason(e.target.value)}
                                rows={4}
                                placeholder="Please provide specific reasoning for cancelling this session..."
                                className="w-full border border-gray-200 dark:border-gray-600 rounded-2xl px-5 py-4 text-sm bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-red-500 transition-all font-medium shadow-sm resize-none"
                                required
                            />
                        </div>
                    </div>
                </div>

                <div className="p-6 bg-red-50/10 dark:bg-gray-800/80 border-t border-gray-100 dark:border-gray-700 flex gap-4">
                    <button
                        onClick={onClose}
                        className="flex-1 px-6 py-4 rounded-2xl bg-white dark:bg-gray-700 text-gray-600 dark:text-gray-300 font-bold border border-gray-200 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-600 transition-all active:scale-95"
                    >
                        Go Back
                    </button>
                    <button
                        onClick={handleSubmit}
                        disabled={!reason.trim() || isSubmitting}
                        className="flex-[2] px-6 py-4 rounded-2xl bg-red-600 text-white font-bold shadow-lg shadow-red-500/20 hover:bg-red-700 transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                        {isSubmitting ? (
                            <>
                                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                <span>Processing...</span>
                            </>
                        ) : 'Confirm Cancellation'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CancelAppointmentModal;
