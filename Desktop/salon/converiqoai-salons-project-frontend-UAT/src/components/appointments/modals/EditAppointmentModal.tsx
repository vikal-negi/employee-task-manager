"use client";
import React, { useState, useEffect } from 'react';
import { FaCalendarAlt, FaTimes, FaUserCircle, FaEnvelope, FaBriefcase, FaComments, FaBullseye } from 'react-icons/fa';
import VisualCalendar from '@/components/appointments/VisualCalendar';
import { ServiceRow, AppointmentRow } from '@/types/appointment';

interface EditAppointmentModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (data: any) => void;
    appointment: AppointmentRow | null;
    service: ServiceRow | null;
    availableDates: any[];
    timeSlots: any[];
    onDateSelect: (date: string) => void;
    isSubmitting: boolean;
}

const EditAppointmentModal: React.FC<EditAppointmentModalProps> = ({
    isOpen,
    onClose,
    onSubmit,
    appointment,
    service,
    availableDates,
    timeSlots,
    onDateSelect,
    isSubmitting
}) => {
    const [date, setDate] = useState(appointment?.date || '');
    const [slotId, setSlotId] = useState('');
    const [notes, setNotes] = useState(appointment?.reason || '');
    const [showDatePicker, setShowDatePicker] = useState(false);

    useEffect(() => {
        if (appointment) {
            setDate(appointment.date);
            setNotes(appointment.reason || '');
        }
    }, [appointment]);

    if (!isOpen || !appointment || !service) return null;

    const handleDateClick = (d: string) => {
        setDate(d);
        onDateSelect(d);
        setShowDatePicker(false);
    };

    const handleSubmit = () => {
        onSubmit({
            id: appointment.id,
            date,
            slot_id: slotId,
            notes
        });
    };

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-in fade-in duration-300">
            <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl w-full max-w-xl max-h-[90vh] overflow-hidden flex flex-col border border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between p-6 border-b border-gray-100 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/50">
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-brand-50 dark:bg-brand-900/30 rounded-2xl flex items-center justify-center">
                            <FaCalendarAlt className="w-5 h-5 text-brand-600" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white tracking-tight">Reschedule Appointment</h3>
                            <p className="text-xs text-gray-400 font-medium">Update timing or details for this session</p>
                        </div>
                    </div>
                    <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl transition-all">
                        <FaTimes className="w-5 h-5" />
                    </button>
                </div>

                <div className="p-8 overflow-y-auto space-y-6">
                    {/* Read-only info cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-2xl border border-gray-100 dark:border-gray-600 space-y-2">
                            <div className="flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                                <FaUserCircle className="w-3 h-3" />
                                <span>Customer Info</span>
                            </div>
                            <p className="text-sm font-bold text-gray-900 dark:text-white truncate">
                                {appointment.customer_name || appointment.display_name || '-'}
                            </p>
                            <div className="flex items-center gap-1 text-[10px] text-gray-500 font-medium truncate">
                                <FaEnvelope className="w-3 h-3" />
                                <span>{appointment.customer_email || appointment.user_email || 'No email provided'}</span>
                            </div>
                        </div>
                        <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-2xl border border-gray-100 dark:border-gray-600 space-y-2">
                            <div className="flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                                <FaBriefcase className="w-3 h-3" />
                                <span>Service Details</span>
                            </div>
                            <p className="text-sm font-bold text-brand-600 dark:text-brand-400 truncate">
                                {service.name}
                            </p>
                            <div className="flex items-center gap-2">
                                <span className="text-[10px] text-gray-500 font-bold uppercase">Source:</span>
                                {appointment.source === 'chat' && <FaComments className="w-3 h-3 text-blue-500" />}
                                {appointment.source === 'lead' && <FaBullseye className="w-3 h-3 text-brand-500" />}
                                <span className="text-[10px] text-gray-600 dark:text-gray-300 font-bold capitalize">{appointment.source || 'Direct'}</span>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-gray-500 uppercase tracking-widest px-1">Assign New Date</label>
                                <div className="relative">
                                    <input
                                        readOnly
                                        value={date}
                                        onClick={() => setShowDatePicker(!showDatePicker)}
                                        placeholder="Pick a date"
                                        className="w-full border border-gray-200 dark:border-gray-600 rounded-2xl px-4 py-3.5 text-sm bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white cursor-pointer focus:outline-none focus:ring-2 focus:ring-brand-500 font-medium shadow-sm transition-all"
                                    />
                                    {showDatePicker && (
                                        <div className="absolute bottom-full left-0 mb-2 z-10 w-full min-w-[300px] bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-100 dark:border-gray-700 p-4 animate-in slide-in-from-bottom-2">
                                            <VisualCalendar
                                                onDateSelect={handleDateClick}
                                                availableDates={availableDates}
                                                selectedDate={date}
                                                serviceName={service.name}
                                                compact={true}
                                            />
                                        </div>
                                    )}
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-gray-500 uppercase tracking-widest px-1">Select New Time</label>
                                <select
                                    value={slotId}
                                    onChange={(e) => setSlotId(e.target.value)}
                                    className="w-full border border-gray-200 dark:border-gray-600 rounded-2xl px-4 py-3.5 text-sm bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all font-medium shadow-sm"
                                >
                                    <option value="" disabled>Select time slot</option>
                                    {timeSlots.map(s => <option key={s.id} value={s.id}>{s.label}</option>)}
                                </select>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-500 uppercase tracking-widest px-1">Update Notes/Reason</label>
                            <textarea
                                value={notes}
                                onChange={(e) => setNotes(e.target.value)}
                                rows={3}
                                placeholder="Reason for the change..."
                                className="w-full border border-gray-200 dark:border-gray-600 rounded-2xl px-4 py-3 text-sm bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all font-medium shadow-sm resize-none"
                            />
                        </div>
                    </div>
                </div>

                <div className="p-6 bg-gray-50 dark:bg-gray-800/80 border-t border-gray-100 dark:border-gray-700 flex gap-4">
                    <button
                        onClick={onClose}
                        className="flex-1 px-6 py-4 rounded-2xl bg-white dark:bg-gray-700 text-gray-600 dark:text-gray-300 font-bold border border-gray-200 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-600 transition-all active:scale-95"
                    >
                        Keep Existing
                    </button>
                    <button
                        onClick={handleSubmit}
                        disabled={!date || !slotId || isSubmitting}
                        className="flex-[2] px-6 py-4 rounded-2xl bg-brand-600 text-white font-bold shadow-lg shadow-brand-500/20 hover:bg-brand-700 transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                        {isSubmitting ? (
                            <>
                                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                <span>Updating...</span>
                            </>
                        ) : 'Save Changes'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default EditAppointmentModal;
