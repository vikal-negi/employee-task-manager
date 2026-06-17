"use client";
import React, { useState, useCallback, useMemo } from "react";
import DashboardHeader from "@/components/header/DashboardHeader";
import { useTheme } from "@/context/ThemeContext";
import { GLAMOUR_COLORS, getGlamourColors, getGoldButton } from "@/utils/glamourTheme";
import toast from "react-hot-toast";

// New Components
import AppointmentTable from "@/components/appointments/AppointmentTable";
import AppointmentFilters from "@/components/appointments/AppointmentFilters";
import ServiceGrid from "@/components/appointments/ServiceGrid";
import MetricCards from "@/components/appointments/MetricCards";
import AvailabilityTable from "@/components/appointments/AvailabilityTable";
import CreateAppointmentModal from "@/components/appointments/modals/CreateAppointmentModal";
import EditAppointmentModal from "@/components/appointments/modals/EditAppointmentModal";
import CancelAppointmentModal from "@/components/appointments/modals/CancelAppointmentModal";

// Hooks & Types
import { useAppointmentManagement } from "@/hooks/useAppointmentManagement";
import { ServiceRow, AppointmentRow } from "@/types/appointment";
import { API_URLS } from "./config/api";
import { getAuthHeaders } from "@/utils/api";

// Icons
import { FaPlus, FaTools, FaCalendarAlt, FaChartLine, FaHistory, FaCheck, FaTimes, FaUndo, FaFileExport, FaEdit, FaTrash, FaUserTag, FaClock, FaIdBadge, FaCheckCircle, FaExclamationTriangle } from 'react-icons/fa';
import { AppointmentApprovalService } from "@/services/approvalServices";
import DateTimePicker12h from "@/components/appointments/DateTimePicker12h";
import { formatUTCToISTTimeOnly } from "./utils/timeUtils";

const AdminPage = () => {
  const { theme } = useTheme();
  const colors = getGlamourColors(theme);
  const [tenantId] = useState<string>('');
  const tenantHeaders = useMemo(() => tenantId ? { 'X-Tenant-ID': tenantId } : {} as Record<string, string>, [tenantId]);

  const {
    services, filteredServices, loading, error, selectedService, setSelectedService,
    appointments, apptLoading, statusFilter, setStatusFilter, dateFilter, setDateFilter,
    activeTab, setActiveTab, metrics, slots, availableRoles, currentUserRole,
    isSuperAdmin, newService, setNewService, editService, setEditService,
    roleUsers, loadingRoleUsers, editRoleUsers, loadingEditRoleUsers,
    loadServices, loadAppointmentsByService, loadAllAppointments, loadMetrics,
    loadSlots, createService, updateService, deleteService, handleExport
  } = useAppointmentManagement(tenantHeaders);

  // Modal State
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [curAppt, setCurAppt] = useState<AppointmentRow | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Calendar/Slot state for modals
  const [availableDates, setAvailableDates] = useState<any[]>([]);
  const [timeSlots, setTimeSlots] = useState<any[]>([]);

  const loadCalendarData = async (serviceId: string) => {
    try {
      const res = await fetch(`${API_URLS.SERVICE_CALENDAR}/${serviceId}`, { headers: { ...tenantHeaders } });
      if (res.ok) {
        const data = await res.json();
        setAvailableDates(data.map((d: any) => ({ date: d.date, status: d.status })));
      }
    } catch (e) {
      console.error('Calendar load failed:', e);
    }
  };

  const loadTimeSlots = async (serviceId: string, date: string) => {
    try {
      const res = await fetch(`${API_URLS.SERVICE_SLOTS}/${serviceId}?date=${date}`, { headers: { ...tenantHeaders } });
      if (res.ok) {
        const data = await res.json();
        setTimeSlots(data.filter((s: any) => s.available > 0).map((s: any) => ({
          id: s.id,
          label: `${formatUTCToISTTimeOnly(s.start_utc)} (${s.available} slots)`,
          start_utc: s.start_utc
        })));
      }
    } catch (e) {
      console.error('Slots load failed:', e);
    }
  };

  const handleCreateAppt = async (data: any) => {
    try {
      setIsSubmitting(true);
      const res = await fetch(API_URLS.ADMIN_APPOINTMENTS, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...tenantHeaders },
        body: JSON.stringify(data)
      });
      if (res.ok) {
        toast.success('Appointment created!');
        setShowCreateModal(false);
        if (selectedService) loadAppointmentsByService(selectedService);
        else loadAllAppointments();
      } else {
        const err = await res.json();
        toast.error(err.detail || 'Creation failed');
      }
    } catch (e) {
      toast.error('Submission error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleUpdateAppt = async (data: any) => {
    try {
      setIsSubmitting(true);
      const res = await fetch(`${API_URLS.ADMIN_APPOINTMENTS}/${data.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', ...tenantHeaders },
        body: JSON.stringify(data)
      });
      if (res.ok) {
        toast.success('Appointment updated!');
        setShowEditModal(false);
        if (selectedService) loadAppointmentsByService(selectedService);
        else loadAllAppointments();
      } else {
        toast.error('Update failed');
      }
    } catch (e) {
      toast.error('Submission error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancelAppt = async (id: string, reason: string) => {
    try {
      setIsSubmitting(true);
      const res = await fetch(`${API_URLS.ADMIN_APPOINTMENTS}/${id}/cancel`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...tenantHeaders },
        body: JSON.stringify({ reason })
      });
      if (res.ok) {
        toast.success('Appointment cancelled');
        setShowCancelModal(false);
        if (selectedService) loadAppointmentsByService(selectedService);
        else loadAllAppointments();
      } else {
        toast.error('Cancellation failed');
      }
    } catch (e) {
      toast.error('Submission error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCreateSlot = async (slot: any) => {
    try {
      setIsSubmitting(true);
      const res = await fetch(API_URLS.AVAILABILITY_SLOTS, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...tenantHeaders },
        body: JSON.stringify(slot)
      });
      if (res.ok) {
        toast.success('Slot added');
        loadSlots(slot.service_id);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteSlot = async (id: string) => {
    if (!confirm('Delete slot?')) return;
    try {
      const res = await fetch(`${API_URLS.AVAILABILITY_SLOTS}/${id}`, {
        method: 'DELETE',
        headers: { ...tenantHeaders }
      });
      if (res.ok) {
        toast.success('Slot deleted');
        if (slots[0]?.service_id) loadSlots(slots[0].service_id);
      }
    } catch (e) {
      toast.error('Delete failed');
    }
  };

  const [newSlot, setNewSlot] = useState({ service_id: '', start_utc: '', end_utc: '', capacity: 1 });

  return (
    <div className="flex flex-col min-h-screen bg-transparent">
      <DashboardHeader
        title="Booking Management"
        subtitle="Manage services, appointments and availability"
        icon={FaCalendarAlt}
      />

      <div className="p-4 sm:p-6 lg:p-8 space-y-8 max-w-[1600px] mx-auto w-full">
        {/* Navigation Tabs */}
        <div className="flex flex-wrap items-center gap-2 p-1.5 bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 w-fit">
          {[
            { id: 'services', label: 'Departments & Stylists', icon: FaTools },
            { id: 'appointments', label: 'All Appointments', icon: FaCalendarAlt },
            { id: 'availability', label: 'Availability', icon: FaClock },
            { id: 'metrics', label: 'Insights & Metrics', icon: FaChartLine },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id as any);
                  if (tab.id === 'metrics') loadMetrics();
                }}
                className={`flex items-center space-x-2 px-6 py-3 rounded-xl text-sm font-bold transition-all duration-300 ${isActive
                  ? 'bg-brand-600 text-white shadow-lg shadow-brand-500/20 transform scale-105'
                  : 'text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'animate-pulse' : ''}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        {activeTab === 'services' && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {isSuperAdmin && (
              <div className="bg-white dark:bg-gray-800 rounded-[24px] shadow-sm border border-gray-100 dark:border-gray-700 p-8">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-brand-50 rounded-2xl flex items-center justify-center text-brand-600">
                      <FaPlus className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Create Department/Service</h3>
                      <p className="text-gray-500 text-sm">Add a new specialized service unit</p>
                    </div>
                  </div>
                </div>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-1">Dept Name</label>
                    <input className="w-full border border-gray-200 dark:border-gray-600 rounded-xl px-4 py-3 text-sm bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-500 transition-all" value={newService.name} onChange={(e) => setNewService({ ...newService, name: e.target.value })} placeholder="e.g. Hair Coloring" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-1">Duration (Min)</label>
                    <input type="number" className="w-full border border-gray-200 dark:border-gray-600 rounded-xl px-4 py-3 text-sm bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-500 transition-all" value={newService.duration} onChange={(e) => setNewService({ ...newService, duration: Number(e.target.value) })} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-1">Access Role</label>
                    <select className="w-full border border-gray-200 dark:border-gray-600 rounded-xl px-4 py-3 text-sm bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-500 transition-all" value={newService.role_id} onChange={(e) => setNewService({ ...newService, role_id: e.target.value })}>
                      <option value="">Select Role</option>
                      {availableRoles.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
                    </select>
                  </div>
                  <div className="flex items-end">
                    <button className="w-full py-3.5 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-xl shadow-lg shadow-brand-500/20 transition-all active:scale-95 flex items-center justify-center space-x-2" onClick={createService}>
                      <FaPlus className="w-4 h-4" />
                      <span>Create Unit</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-extrabold text-gray-900 dark:text-white flex items-center gap-3">
                <span className="w-2 h-8 bg-brand-500 rounded-full" />
                Active Departments
              </h2>
            </div>

            <ServiceGrid
              services={filteredServices}
              loading={loading}
              error={error}
              isSuperAdmin={isSuperAdmin}
              availableRoles={availableRoles}
              currentUserRole={currentUserRole}
              onView={(s) => {
                setSelectedService(s);
                loadAppointmentsByService(s);
              }}
              onEdit={isSuperAdmin ? setEditService : undefined}
              onDelete={isSuperAdmin ? (s) => deleteService(s.id) : undefined}
            />

            {/* Edit Service Modal */}
            {editService && (
              <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-8 max-w-xl w-full border border-gray-100 dark:border-gray-700 animate-in zoom-in-95 duration-200">
                  <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Configure Department</h3>
                  <div className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-gray-400 uppercase px-1">Name</label>
                        <input className="w-full border border-gray-200 dark:border-gray-600 rounded-xl px-4 py-3 text-sm bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white" value={editService.name} onChange={(e) => setEditService({ ...editService, name: e.target.value })} />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-gray-400 uppercase px-1">Duration</label>
                        <input type="number" className="w-full border border-gray-200 dark:border-gray-600 rounded-xl px-4 py-3 text-sm bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white" value={editService.duration} onChange={(e) => setEditService({ ...editService, duration: Number(e.target.value) })} />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-gray-400 uppercase px-1">Description</label>
                      <textarea className="w-full border border-gray-200 dark:border-gray-600 rounded-xl px-4 py-3 text-sm bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white resize-none" rows={3} value={editService.description} onChange={(e) => setEditService({ ...editService, description: e.target.value })} />
                    </div>
                    <div className="flex gap-4 pt-4">
                      <button className="flex-1 py-4 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 font-bold rounded-2xl" onClick={() => setEditService(null)}>Cancel</button>
                      <button className="flex-1 py-4 bg-brand-600 text-white font-bold rounded-2xl shadow-lg shadow-brand-500/20" onClick={updateService}>Save Changes</button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'appointments' && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <AppointmentFilters
              statusFilter={statusFilter}
              onStatusChange={setStatusFilter}
              dateFilter={dateFilter}
              onDateChange={setDateFilter}
              onApply={() => selectedService ? loadAppointmentsByService(selectedService) : loadAllAppointments()}
              onClear={() => { setStatusFilter(''); setDateFilter(''); loadAllAppointments('', ''); }}
              onRefresh={() => selectedService ? loadAppointmentsByService(selectedService) : loadAllAppointments()}
              onExport={handleExport}
              loading={apptLoading}
            />

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <h2 className="text-2xl font-extrabold text-gray-900 dark:text-white flex items-center gap-3">
                <span className="w-2 h-8 bg-brand-500 rounded-full" />
                {selectedService ? `${selectedService.name} Sessions` : 'All Studio Sessions'}
              </h2>
              <button
                style={getGoldButton(theme, "primary")}
                className="px-6 py-3 rounded-xl text-white text-sm font-bold shadow-lg shadow-brand-500/20 transition-all active:scale-95 flex items-center justify-center space-x-2"
                onClick={() => {
                  if (selectedService) {
                    setCurAppt(null);
                    loadCalendarData(selectedService.id);
                    setShowCreateModal(true);
                  } else {
                    toast.error('Select a department first to create an appointment');
                  }
                }}
              >
                <FaPlus className="w-4 h-4" />
                <span>New Booking</span>
              </button>
            </div>

            <AppointmentTable
              appointments={appointments}
              loading={apptLoading}
              onEdit={(a) => {
                setCurAppt(a);
                const svc = services.find(s => s.name === a.service_name) || services[0];
                if (svc) {
                  loadCalendarData(svc.id);
                  setShowEditModal(true);
                }
              }}
              onCancel={(a) => {
                setCurAppt(a);
                setShowCancelModal(true);
              }}
            />
          </div>
        )}

        {activeTab === 'availability' && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 p-8">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 bg-brand-50 rounded-2xl flex items-center justify-center text-brand-600">
                  <FaClock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Studio Availability</h3>
                  <p className="text-gray-500 text-sm">Configure working slots for your stylists</p>
                </div>
              </div>

              <div className="grid gap-6 sm:grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 mb-8">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-1">Service Unit</label>
                  <select
                    className="w-full border border-gray-200 dark:border-gray-600 rounded-xl px-4 py-3.5 text-sm bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-500"
                    value={newSlot.service_id}
                    onChange={(e) => {
                      setNewSlot({ ...newSlot, service_id: e.target.value });
                      if (e.target.value) loadSlots(e.target.value);
                    }}
                  >
                    <option value="">Select Department</option>
                    {filteredServices.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-1">Start Time (IST)</label>
                  <DateTimePicker12h value={newSlot.start_utc} onChange={(v) => setNewSlot({ ...newSlot, start_utc: v })} className="" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-1">End Time (IST)</label>
                  <DateTimePicker12h value={newSlot.end_utc} onChange={(v) => setNewSlot({ ...newSlot, end_utc: v })} className="" />
                </div>
                <div className="flex items-end">
                  <button
                    className="w-full py-3.5 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-xl shadow-lg shadow-brand-500/20"
                    onClick={() => handleCreateSlot(newSlot)}
                  >
                    Add Work Slot
                  </button>
                </div>
              </div>

              <div className="pt-8 border-t border-gray-50 dark:border-gray-700">
                <AvailabilityTable
                  slots={slots}
                  services={services}
                  onDelete={handleDeleteSlot}
                />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'metrics' && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <MetricCards metrics={metrics} />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 border border-gray-100 dark:border-gray-700 shadow-sm">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-8 flex items-center gap-2">
                  <span className="w-1.5 h-6 bg-brand-500 rounded-full" />
                  Booking Performance
                </h3>
                <div className="space-y-8">
                  {[
                    { label: 'Confirmed', val: metrics?.confirmed, color: 'bg-green-500', total: metrics?.total },
                    { label: 'Cancelled', val: metrics?.cancelled, color: 'bg-red-500', total: metrics?.total },
                  ].map((m, i) => {
                    const perc = m.total ? Math.round((Number(m.val) / Number(m.total)) * 100) : 0;
                    return (
                      <div key={i} className="space-y-3">
                        <div className="flex justify-between text-sm">
                          <span className="font-bold text-gray-600 dark:text-gray-400">{m.label}</span>
                          <span className="font-extrabold text-gray-900 dark:text-white">{perc}%</span>
                        </div>
                        <div className="h-3 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                          <div className={`h-full ${m.color} transition-all duration-1000`} style={{ width: `${perc}%` }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 border border-gray-100 dark:border-gray-700 shadow-sm">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-8 flex items-center gap-2">
                  <span className="w-1.5 h-6 bg-brand-500 rounded-full" />
                  Channel Distribution
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: 'AI Chatbot', val: '64%', desc: 'Most Active', trend: '+5%' },
                    { label: 'Direct Leads', val: '22%', desc: 'Internal', trend: '-2%' },
                    { label: 'Manual', val: '14%', desc: 'Walk-ins', trend: '+1%' },
                    { label: 'API/System', val: '0%', desc: 'External', trend: '0%' },
                  ].map((c, i) => (
                    <div key={i} className="p-4 rounded-2xl bg-gray-50 dark:bg-gray-700/30 border border-gray-100 dark:border-gray-600">
                      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">{c.label}</p>
                      <div className="flex items-baseline justify-between">
                        <span className="text-2xl font-extrabold text-gray-900 dark:text-white">{c.val}</span>
                        <span className="text-[10px] font-bold text-green-500">{c.trend}</span>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">{c.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Approval Center Demo Section */}
        <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-[32px] p-10 text-white shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-500/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
          <div className="relative z-10">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-14 h-14 bg-white/10 rounded-2xl backdrop-blur-md flex items-center justify-center border border-white/20">
                <FaCheckCircle className="w-7 h-7 text-brand-400" />
              </div>
              <div>
                <h2 className="text-3xl font-bold tracking-tight">Admin Approval Center</h2>
                <p className="text-gray-400 font-medium">Override system limits and manage special requests</p>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { label: 'Submit VIP Override', icon: FaIdBadge, color: 'bg-purple-500/20 border-purple-500/50', action: () => AppointmentApprovalService.submitVIPOverride('APPT001', 'VIP', 'Sarah', 'Priority') },
                { label: 'Double Booking', icon: FaHistory, color: 'bg-red-500/20 border-red-500/50', action: () => AppointmentApprovalService.submitDoubleBooking('APPT002', 'Mike', 'Emma', '15:00') },
                { label: 'Stylist Reassignment', icon: FaEdit, color: 'bg-blue-500/20 border-blue-500/50', action: () => AppointmentApprovalService.submitStylistReassignment('APPT003', 'John', 'Sarah', 'Emma', 'Emergency') },
                { label: 'Complimentary', icon: FaCheckCircle, color: 'bg-green-500/20 border-green-500/50', action: () => AppointmentApprovalService.submitFreeService('APPT004', 'Regular', 'Loyalty Reward', 'VIP') },
              ].map((btn, i) => {
                const Icon = btn.icon;
                return (
                  <button
                    key={i}
                    onClick={() => { btn.action(); toast.success('Submitted to Approval Center'); }}
                    className={`group p-6 rounded-2xl border ${btn.color} backdrop-blur-md hover:scale-105 active:scale-95 transition-all text-left space-y-3`}
                  >
                    <Icon className="w-6 h-6 text-white group-hover:animate-bounce" />
                    <p className="font-bold text-sm">{btn.label}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      <CreateAppointmentModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onSubmit={handleCreateAppt}
        services={isSuperAdmin ? services : filteredServices}
        isSuperAdmin={isSuperAdmin}
        initialService={selectedService}
        availableDates={availableDates}
        loadCalendarData={loadCalendarData}
        timeSlots={timeSlots}
        onDateSelect={(d) => loadTimeSlots(selectedService?.id || '', d)}
        isSubmitting={isSubmitting}
      />

      <EditAppointmentModal
        isOpen={showEditModal}
        onClose={() => setShowEditModal(false)}
        onSubmit={handleUpdateAppt}
        appointment={curAppt}
        service={services.find(s => s.name === curAppt?.service_name) || null}
        availableDates={availableDates}
        timeSlots={timeSlots}
        onDateSelect={(d) => {
          const svc = services.find(s => s.name === curAppt?.service_name);
          if (svc) loadTimeSlots(svc.id, d);
        }}
        isSubmitting={isSubmitting}
      />

      <CancelAppointmentModal
        isOpen={showCancelModal}
        onClose={() => setShowCancelModal(false)}
        onSubmit={handleCancelAppt}
        appointment={curAppt}
        isSubmitting={isSubmitting}
      />
    </div>
  );
};

export default AdminPage;
