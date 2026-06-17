"use client";
import { useState, useCallback, useEffect, useMemo } from 'react';
import { API_URLS } from '@/app/(admin)/(ui-elements)/appointment/config/api';
import { getAuthHeaders } from '@/utils/api';
import AuthService from '@/services/AuthService';
import { ServiceRow, AppointmentRow, Role, Slot } from '@/types/appointment';
import { convertUTCToIST12Hour } from '@/app/(admin)/(ui-elements)/appointment/utils/timeUtils';
import { exportService } from '@/utils/exportService';
import toast from 'react-hot-toast';

export const useAppointmentManagement = (tenantHeaders: Record<string, string>) => {
    const [services, setServices] = useState<ServiceRow[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [selectedService, setSelectedService] = useState<ServiceRow | null>(null);
    const [appointments, setAppointments] = useState<AppointmentRow[]>([]);
    const [statusFilter, setStatusFilter] = useState<string>('');
    const [dateFilter, setDateFilter] = useState<string>('');
    const [apptLoading, setApptLoading] = useState(false);
    const [activeTab, setActiveTab] = useState<'services' | 'appointments' | 'availability' | 'metrics'>('services');

    // Service Management State
    const [newService, setNewService] = useState({ name: '', description: '', duration: 60, role_id: '', user_id: '', active: true });
    const [editService, setEditService] = useState<ServiceRow | null>(null);
    const [roleUsers, setRoleUsers] = useState<Array<{ id: string; email: string; name?: string }>>([]);
    const [loadingRoleUsers, setLoadingRoleUsers] = useState(false);
    const [editRoleUsers, setEditRoleUsers] = useState<Array<{ id: string; email: string; name?: string }>>([]);
    const [loadingEditRoleUsers, setLoadingEditRoleUsers] = useState(false);

    // Role-based state
    const [availableRoles, setAvailableRoles] = useState<Role[]>([]);
    const [currentUserRoleId, setCurrentUserRoleId] = useState<string | null>(null);
    const [currentUserRole, setCurrentUserRole] = useState<string | null>(null);
    const [isSuperAdmin, setIsSuperAdmin] = useState(false);
    const [currentUserId, setCurrentUserId] = useState<string | null>(null);

    // Metrics & Availability
    const [metrics, setMetrics] = useState<{ total: number; confirmed: number; cancelled: number; role_name?: string; is_super_admin?: boolean } | null>(null);
    const [slots, setSlots] = useState<Slot[]>([]);

    const fetchRolesAndUser = useCallback(async () => {
        try {
            const rolesRes = await fetch('/api/v1/roles', {
                headers: { ...getAuthHeaders(), ...tenantHeaders },
                credentials: 'include'
            });
            if (rolesRes.ok) {
                const rolesData = await rolesRes.json();
                setAvailableRoles(rolesData.map((role: any) => ({
                    id: role.id,
                    name: role.role_name || role.name,
                    description: role.description || '',
                })));
            }

            const authService = AuthService.getInstance();
            const user = authService.getCurrentUser();
            if (user) {
                const roleId = user.role_id;
                if (roleId) {
                    setCurrentUserRoleId(roleId);
                    const roleRes = await fetch(`/api/v1/roles/${roleId}`, {
                        headers: { ...getAuthHeaders(), ...tenantHeaders },
                        credentials: 'include'
                    });
                    if (roleRes.ok) {
                        const roleData = await roleRes.json();
                        const roleName = roleData.role_name || roleData.name || '';
                        setCurrentUserRole(roleName);
                        const normalizedRoleName = roleName.toLowerCase();
                        setIsSuperAdmin(normalizedRoleName === 'super admin' || normalizedRoleName === 'administrator');
                    }
                }
                setCurrentUserId(user.user_id || user.email || null);
            }
        } catch (e) {
            console.error('Failed to fetch roles or user info:', e);
        }
    }, [tenantHeaders]);

    const loadServices = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);
            const res = await fetch(API_URLS.ADMIN_SERVICES, { headers: { ...tenantHeaders } });
            if (!res.ok) throw new Error(`Failed to load services (${res.status})`);
            const data = await res.json();
            setServices(data.map((service: ServiceRow) => ({
                ...service,
                role_id: service.role_id || undefined,
            })));
        } catch (e: any) {
            setError(e.message || 'Failed to load services');
        } finally {
            setLoading(false);
        }
    }, [tenantHeaders]);

    const appointmentVisibleForCurrentRole = useCallback((apt: AppointmentRow, selectedSvc?: ServiceRow | null) => {
        if (isSuperAdmin || !currentUserRoleId) return true;
        if (selectedSvc) return selectedSvc.role_id === currentUserRoleId;

        const normalize = (value?: string | null) => (value || '').trim().toLowerCase();
        const aptServiceName = normalize(apt.service_name);

        let matchedService = services.find(s => normalize(s.name) === aptServiceName);
        if (!matchedService && aptServiceName) {
            matchedService = services.find(s => {
                const serviceName = normalize(s.name);
                return aptServiceName.includes(serviceName) || serviceName.includes(aptServiceName);
            });
        }

        if (matchedService) return matchedService.role_id === currentUserRoleId;
        const isChatAppointment = (apt.source || '').toLowerCase() === 'chat' || (apt.booked_by || '').toLowerCase() === 'chat';
        if (isChatAppointment) return services.some(s => s.role_id === currentUserRoleId);

        return false;
    }, [isSuperAdmin, currentUserRoleId, services]);

    const sortAppointments = useCallback((data: AppointmentRow[]) => {
        return [...data].sort((a, b) => {
            const getLatestActivity = (apt: AppointmentRow): number => {
                if (apt.updated_at) return new Date(apt.updated_at).getTime();
                if (apt.history?.length) {
                    const latestHistory = apt.history[apt.history.length - 1];
                    if (latestHistory.timestamp) return new Date(latestHistory.timestamp).getTime();
                }
                if (apt.created_at) return new Date(apt.created_at).getTime();
                return 0;
            };

            const aLatest = getLatestActivity(a);
            const bLatest = getLatestActivity(b);

            if (aLatest !== bLatest) return bLatest - aLatest;
            if (a.date !== b.date) return b.date.localeCompare(a.date);
            if (a.time && b.time) return b.time.localeCompare(a.time);
            return 0;
        });
    }, []);

    const loadAppointmentsByService = useCallback(async (svc: ServiceRow) => {
        try {
            setSelectedService(svc);
            setActiveTab('appointments');
            setApptLoading(true);
            const qs = new URLSearchParams({ service_id: svc.id, status: statusFilter || '', date: dateFilter || '' });
            const res = await fetch(`${API_URLS.ADMIN_APPOINTMENTS}?${qs.toString()}`, { headers: { ...tenantHeaders } });
            if (!res.ok) throw new Error(`Failed to load appointments (${res.status})`);
            const data = await res.json();
            const filtered = data.filter((apt: AppointmentRow) => appointmentVisibleForCurrentRole(apt, svc));
            setAppointments(sortAppointments(filtered));
        } catch (e: any) {
            setError(e.message || 'Failed to load appointments');
        } finally {
            setApptLoading(false);
        }
    }, [statusFilter, dateFilter, tenantHeaders, appointmentVisibleForCurrentRole, sortAppointments]);

    const loadAllAppointments = useCallback(async (customStatus?: string, customDate?: string) => {
        try {
            setSelectedService(null);
            setApptLoading(true);
            const s = customStatus !== undefined ? customStatus : statusFilter;
            const d = customDate !== undefined ? customDate : dateFilter;
            const params = new URLSearchParams();
            if (s) params.append('status', s);
            if (d) params.append('date', d);
            const res = await fetch(`${API_URLS.ADMIN_APPOINTMENTS}${params.toString() ? '?' + params.toString() : ''}`, { headers: { ...tenantHeaders } });
            if (!res.ok) throw new Error(`Failed to load appointments (${res.status})`);
            const data = await res.json();
            const filtered = data.filter((apt: AppointmentRow) => appointmentVisibleForCurrentRole(apt));
            setAppointments(sortAppointments(filtered));
        } catch (e: any) {
            setError(e.message || 'Failed to load appointments');
        } finally {
            setApptLoading(false);
        }
    }, [statusFilter, dateFilter, tenantHeaders, appointmentVisibleForCurrentRole, sortAppointments]);

    const loadMetrics = useCallback(async () => {
        try {
            const res = await fetch(API_URLS.ADMIN_METRICS_SUMMARY, { headers: { ...getAuthHeaders(), ...tenantHeaders } });
            if (res.ok) setMetrics(await res.json());
        } catch (e) {
            console.error('Metrics load failed:', e);
        }
    }, [tenantHeaders]);

    const loadSlots = useCallback(async (serviceId: string) => {
        if (!serviceId) return;
        try {
            const res = await fetch(`${API_URLS.AVAILABILITY_SLOTS}?service_id=${serviceId}`, { headers: { ...tenantHeaders } });
            if (res.ok) {
                const data = await res.json();
                let filtered = data;
                if (!isSuperAdmin && currentUserRoleId) {
                    const svc = services.find(s => s.id === serviceId);
                    if (svc && svc.role_id !== currentUserRoleId) filtered = [];
                }
                setSlots(filtered);
            }
        } catch (e) {
            console.error('Slots load failed:', e);
        }
    }, [tenantHeaders, isSuperAdmin, currentUserRoleId, services]);

    const fetchRoleUsers = useCallback(async (roleId: string, isEdit: boolean) => {
        if (!roleId) return;
        try {
            if (isEdit) {
                setLoadingEditRoleUsers(true);
            } else {
                setLoadingRoleUsers(true);
            }
            const res = await fetch(`/api/v1/users?online_only=false&include_offline=true`, {
                headers: { ...getAuthHeaders(), ...tenantHeaders },
                credentials: 'include'
            });
            if (res.ok) {
                const data = await res.json();
                const users = Array.isArray(data) ? data : (data.users || data.data || []);
                const selectedRole = availableRoles.find(role => role.id === roleId);
                const selectedRoleName = selectedRole?.name || null;

                const filtered = users.map((user: any) => {
                    const id = user.id || user.user_id || user.email || String(user._id || '');
                    const email = user.email || '';
                    const name = user.name || user.full_name || user.username || email;
                    const userRoleId = user.role_id;
                    const roles = user.roles;
                    const userRolesString = user.userRoles;

                    let hasRole = userRoleId === roleId;
                    if (!hasRole && Array.isArray(roles)) hasRole = roles.includes(roleId) || (!!selectedRoleName && roles.includes(selectedRoleName));
                    if (!hasRole && typeof roles === 'string') hasRole = roles === roleId || roles === selectedRoleName;
                    if (!hasRole && typeof userRolesString === 'string' && selectedRoleName) hasRole = userRolesString.includes(selectedRoleName);

                    return hasRole ? { id: String(id), email, name } : null;
                }).filter((u: any) => u && u.id && u.id !== 'undefined');

                if (isEdit) {
                    setEditRoleUsers(filtered);
                } else {
                    setRoleUsers(filtered);
                }
            }
        } catch (e) {
            console.error('Fetch role users failed:', e);
        } finally {
            if (isEdit) {
                setLoadingEditRoleUsers(false);
            } else {
                setLoadingRoleUsers(false);
            }
        }
    }, [tenantHeaders, availableRoles]);

    const handleExport = () => {
        if (appointments.length === 0) {
            toast.error('No appointments to export');
            return;
        }
        const exportData = appointments.map(a => ({
            'ID': a.id,
            'Date': a.date,
            'Time': convertUTCToIST12Hour(a.time),
            'Customer': a.customer_name || 'Guest',
            'Service': a.service_name,
            'Status': a.status,
            'Source': a.source,
            'Booked By': a.booked_by || a.source || 'Customer'
        }));
        exportService.exportData({
            data: exportData,
            format: 'csv',
            meta: { tenant: "GlamourSalon", module: "Appointments", scope: "all", environment: process.env.NODE_ENV || 'production' }
        });
        toast.success('CSV Export started');
    };

    const createService = async () => {
        try {
            setLoading(true);
            const res = await fetch(API_URLS.ADMIN_SERVICES, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', ...tenantHeaders },
                body: JSON.stringify(newService)
            });
            if (!res.ok) throw new Error('Failed to create service');
            toast.success('Service created successfully');
            setNewService({ name: '', description: '', duration: 60, role_id: '', user_id: '', active: true });
            loadServices();
        } catch (e: any) {
            toast.error(e.message);
        } finally {
            setLoading(false);
        }
    };

    const updateService = async () => {
        if (!editService) return;
        try {
            setLoading(true);
            const res = await fetch(`${API_URLS.ADMIN_SERVICES}/${editService.id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json', ...tenantHeaders },
                body: JSON.stringify(editService)
            });
            if (!res.ok) throw new Error('Failed to update service');
            toast.success('Service updated successfully');
            setEditService(null);
            loadServices();
        } catch (e: any) {
            toast.error(e.message);
        } finally {
            setLoading(false);
        }
    };

    const deleteService = async (id: string) => {
        if (!window.confirm('Are you sure you want to delete this service?')) return;
        try {
            setLoading(true);
            const res = await fetch(`${API_URLS.ADMIN_SERVICES}/${id}`, {
                method: 'DELETE',
                headers: { ...tenantHeaders }
            });
            if (!res.ok) throw new Error('Failed to delete service');
            toast.success('Service deleted successfully');
            loadServices();
        } catch (e: any) {
            toast.error(e.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRolesAndUser();
        loadServices();
    }, [fetchRolesAndUser, loadServices]);

    useEffect(() => {
        if (newService.role_id) fetchRoleUsers(newService.role_id, false);
    }, [newService.role_id, fetchRoleUsers]);

    useEffect(() => {
        if (editService?.role_id) fetchRoleUsers(editService.role_id, true);
    }, [editService?.role_id, fetchRoleUsers]);

    const filteredServices = useMemo(() => {
        if (isSuperAdmin || !currentUserRoleId) return services;
        return services.filter(s => s.role_id === currentUserRoleId);
    }, [isSuperAdmin, currentUserRoleId, services]);

    return {
        services,
        filteredServices,
        loading,
        error,
        selectedService,
        setSelectedService,
        appointments,
        apptLoading,
        statusFilter,
        setStatusFilter,
        dateFilter,
        setDateFilter,
        activeTab,
        setActiveTab,
        metrics,
        slots,
        availableRoles,
        currentUserRole,
        currentUserRoleId,
        isSuperAdmin,
        currentUserId,
        newService,
        setNewService,
        editService,
        setEditService,
        roleUsers,
        loadingRoleUsers,
        editRoleUsers,
        loadingEditRoleUsers,
        loadServices,
        loadAppointmentsByService,
        loadAllAppointments,
        loadMetrics,
        loadSlots,
        createService,
        updateService,
        deleteService,
        handleExport,
    };
};
