"use client";
import React, { useState } from 'react';
import { FaCalendarAlt, FaTimes } from 'react-icons/fa';
import VisualCalendar from '@/components/appointments/VisualCalendar';
import { ServiceRow } from '@/types/appointment';

interface CreateAppointmentModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (data: any) => void;
    services: ServiceRow[];
    isSuperAdmin: boolean;
    initialService?: ServiceRow | null;
    availableDates: any[];
    loadCalendarData: (serviceId: string) => void;
    timeSlots: any[];
    onDateSelect: (date: string) => void;
    isSubmitting: boolean;
}

const CreateAppointmentModal: React.FC<CreateAppointmentModalProps> = ({
    isOpen,
    onClose,
    onSubmit,
    services,
    isSuperAdmin,
    initialService,
    availableDates,
    loadCalendarData,
    timeSlots,
    onDateSelect,
    isSubmitting
}) => {
    const [selectedService, setSelectedService] = useState<ServiceRow | null>(initialService || null);
    const [customerName, setCustomerName] = useState('');
    const [customerEmail, setCustomerEmail] = useState('');
    const [source, setSource] = useState('customer');
    const [date, setDate] = useState('');
    const [slotId, setSlotId] = useState('');
    const [notes, setNotes] = useState('');
    const [showDatePicker, setShowDatePicker] = useState(false);
    const [errors, setErrors] = useState<{ name?: string; email?: string }>({});

    if (!isOpen) return null;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const nameRegex = /^[a-zA-Z\s'-]{2,50}$/;

    const handleDateClick = (d: string) => {
        setDate(d);
        onDateSelect(d);
        setShowDatePicker(false);
    };

    const handleSubmit = () => {
        onSubmit({
            service_id: selectedService?.id,
            customer_name: customerName,
            customer_email: customerEmail,
            source,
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
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white tracking-tight">Create Appointment</h3>
                            <p className="text-xs text-gray-400 font-medium">Schedule a new session for a client</p>
                        </div>
                    </div>
                    <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl transition-all">
                        <FaTimes className="w-5 h-5" />
                    </button>
                </div>

                <div className="p-8 overflow-y-auto space-y-6">
                    <div className="grid grid-cols-1 gap-6">
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-500 uppercase tracking-widest px-1">Service & Specialist</label>
                            <select
                                value={selectedService?.id || ''}
                                onChange={(e) => {
                                    const svc = services.find(s => s.id === e.target.value);
                                    if (svc) {
                                        setSelectedService(svc);
                                        setDate('');
                                        setSlotId('');
                                        loadCalendarData(svc.id);
                                    }
                                }}
                                className="w-full border border-gray-200 dark:border-gray-600 rounded-2xl px-4 py-3.5 text-sm bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all font-medium shadow-sm"
                            >
                                <option value="" disabled>Select a service</option>
                                {services.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                            </select>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-gray-500 uppercase tracking-widest px-1">Customer Name</label>
                                <input
                                    type="text"
                                    value={customerName}
                                    onChange={(e) => setCustomerName(e.target.value)}
                                    placeholder="e.g. Jane Doe"
                                    className={`w-full border rounded-2xl px-4 py-3.5 text-sm bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 transition-all font-medium shadow-sm ${errors.name ? 'border-red-400 focus:ring-red-400' : 'border-gray-200 dark:border-gray-600 focus:ring-brand-500'}`}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-gray-500 uppercase tracking-widest px-1">Email Address</label>
                                <input
                                    type="email"
                                    value={customerEmail}
                                    onChange={(e) => setCustomerEmail(e.target.value)}
                                    placeholder="jane@example.com"
                                    className={`w-full border rounded-2xl px-4 py-3.5 text-sm bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 transition-all font-medium shadow-sm ${errors.email ? 'border-red-400 focus:ring-red-400' : 'border-gray-200 dark:border-gray-600 focus:ring-brand-500'}`}
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-gray-500 uppercase tracking-widest px-1">Select Date</label>
                                <div className="relative">
                                    <input
                                        readOnly
                                        value={date}
                                        onClick={() => setShowDatePicker(!showDatePicker)}
                                        placeholder="Pick a date"
                                        className="w-full border border-gray-200 dark:border-gray-600 rounded-2xl px-4 py-3.5 text-sm bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white cursor-pointer focus:outline-none focus:ring-2 focus:ring-brand-500 font-medium shadow-sm"
                                    />
                                    {showDatePicker && (
                                        <div className="absolute top-full left-0 mt-2 z-10 w-full min-w-[300px] bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-100 dark:border-gray-700 p-4 animate-in slide-in-from-top-2">
                                            <VisualCalendar
                                                onDateSelect={handleDateClick}
                                                availableDates={availableDates}
                                                selectedDate={date}
                                                serviceName={selectedService?.name || ''}
                                                compact={true}
                                            />
                                        </div>
                                    )}
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-gray-500 uppercase tracking-widest px-1">Time Slot</label>
                                <select
                                    disabled={!date}
                                    value={slotId}
                                    onChange={(e) => setSlotId(e.target.value)}
                                    className="w-full border border-gray-200 dark:border-gray-600 rounded-2xl px-4 py-3.5 text-sm bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all font-medium shadow-sm"
                                >
                                    <option value="">{date ? 'Select time' : 'Pick date first'}</option>
                                    {timeSlots.map(s => <option key={s.id} value={s.id}>{s.label}</option>)}
                                </select>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-500 uppercase tracking-widest px-1">Booking Notes (Optional)</label>
                            <textarea
                                value={notes}
                                onChange={(e) => setNotes(e.target.value)}
                                rows={3}
                                placeholder="Any special requests or details..."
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
                        Cancel
                    </button>
                    <button
                        onClick={handleSubmit}
                        disabled={!date || !slotId || !customerName || !customerEmail || isSubmitting}
                        className="flex-[2] px-6 py-4 rounded-2xl bg-brand-600 text-white font-bold shadow-lg shadow-brand-500/20 hover:bg-brand-700 transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                        {isSubmitting ? (
                            <>
                                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                <span>Processing...</span>
                            </>
                        ) : 'Confirm Booking'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CreateAppointmentModal;
