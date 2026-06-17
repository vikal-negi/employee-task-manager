"use client"

import type React from "react"
import { useState, useEffect, useCallback, useMemo, useRef } from "react"
import Swal from 'sweetalert2'
import Alert from "@/components/ui/alert/Alert"
import {
  Users, Plus, Edit, Trash2, Search, RefreshCw, Eye, EyeOff, Settings, ChevronDown, Filter, Mail, Shield, Clock, Activity, Crown, Briefcase, Headphones, Monitor, Code, XCircle, UserX, HelpCircle, CheckCircle, Info, Wifi, WifiOff, Key, UserPlus, Route, Globe, Link, MapPin, Minus, Hash, FileText, Copy
} from "lucide-react"
import { getAuthHeaders } from '@/utils/api';
import DashboardHeader from '@/components/header/DashboardHeader';
import { User, Role, Permission, FrontendRoute, RoleRouteMapping } from './types/user-management.types';
import Pagination from './components/pagination/Pagination';
import Modal from './components/Modal';
import { Tooltip, getRoleConfig, getPermissionDisplayName } from './components/UserManagementHelpers';
import UserTable from './components/UserTable';
import CreateUserModal from './modals/CreateUserModal';
import EditUserModal from './modals/EditUserModal';
import CreateRoleModal from './modals/CreateRoleModal';
import EditRoleModal from './modals/EditRoleModal';
import RoleCards from './components/RoleCards';
import { exportService } from '@/utils/exportService';
import { useAuth } from "@/hooks/useAuth";




export default function UserManagement() {
  // Always use Next.js rewrite (/api/v1) on the client to avoid CORS; next.config.ts rewrites to backend
  // State
  const [users, setUsers] = useState<User[]>([])
  const [availableRoles, setAvailableRoles] = useState<Role[]>([])
  const [permissions, setPermissions] = useState<Permission[]>([])
  const [frontendRoutes, setFrontendRoutes] = useState<FrontendRoute[]>([])
  const [roleRouteMappings, setRoleRouteMappings] = useState<RoleRouteMapping[]>([])
  // Assign Permission modal state
  const [showAssignPermModal, setShowAssignPermModal] = useState(false)
  const [assignPermId, setAssignPermId] = useState<string | null>(null)
  const [assignPermRoles, setAssignPermRoles] = useState<string[]>([])
  const [search, setSearch] = useState("")
  const [roleFilter, setRoleFilter] = useState("all")
  const [lastActivityFilter, setLastActivityFilter] = useState("all")
  const [onlineStatusFilter, setOnlineStatusFilter] = useState("all")
  const [activeTab, setActiveTab] = useState("users")
  const [showFilters, setShowFilters] = useState(false)
  // Bulk actions confirmation
  const [bulkConfirmAction, setBulkConfirmAction] = useState<null | 'delete' | 'activate' | 'deactivate'>(null)

  // Enhanced UI state
  const [selectedUsers, setSelectedUsers] = useState<string[]>([])
  const [isLoadingAction, setIsLoadingAction] = useState(false)
  const [showHelp, setShowHelp] = useState(false)
  const [showAlert, setShowAlert] = useState(false)
  const [alertMessage, setAlertMessage] = useState("")
  const [alertVariant, setAlertVariant] = useState<'success' | 'error' | 'warning' | 'info'>("success")
  const [alertTitle, setAlertTitle] = useState<string | undefined>(undefined)
  const [deleteConfirm, setDeleteConfirm] = useState<{ id: string; name: string } | null>(null)
  const [isDeletingUser, setIsDeletingUser] = useState(false)

  // Modal states
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [showRoleModal, setShowRoleModal] = useState(false)
  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  // const [selectedRole, setSelectedRole] = useState<Role | null>(null) // unused, commented for production
  const [showPassword, setShowPassword] = useState(false)

  // Role-Route Management Modal states
  const [showAddRoutesModal, setShowAddRoutesModal] = useState(false)
  const [showRemoveRoutesModal, setShowRemoveRoutesModal] = useState(false)
  const [selectedRoleForRoutes, setSelectedRoleForRoutes] = useState<Role | null>(null)
  const [selectedRoutesToAdd, setSelectedRoutesToAdd] = useState<string[]>([])
  const [selectedRoutesToRemove, setSelectedRoutesToRemove] = useState<string[]>([])

  // Form states

  // Modal states for roles/permissions
  const [showEditRoleModal, setShowEditRoleModal] = useState(false)
  const [editRoleId, setEditRoleId] = useState<string | null>(null)
  const [selectedRoleForEdit, setSelectedRoleForEdit] = useState<Role | null>(null)
  const [showPermModal, setShowPermModal] = useState(false)
  const [showEditPermModal, setShowEditPermModal] = useState(false)
  const [permForm, setPermForm] = useState({ name: '', description: '' })
  const [editPermId, setEditPermId] = useState<string | null>(null)

  // Modal states for routes management
  const [showCreateRouteModal, setShowCreateRouteModal] = useState(false)
  const [showEditRouteModal, setShowEditRouteModal] = useState(false)
  const [showRouteMappingModal, setShowRouteMappingModal] = useState(false)
  const [showViewMappingsModal, setShowViewMappingsModal] = useState(false)
  const [editRouteId, setEditRouteId] = useState<string | null>(null)
  const [routeForm, setRouteForm] = useState({
    route_name: '',
    path: '',
    description: ''
  })
  const [routeMappingForm, setRouteMappingForm] = useState({
    role_name: '',
    route_path: ''
  })
  // Delete confirmations
  const [roleDeleteConfirm, setRoleDeleteConfirm] = useState<{ id: string; name: string; user_count: number } | null>(null)
  const [routeDeleteConfirm, setRouteDeleteConfirm] = useState<{ id: string; route_name: string; path: string } | null>(null)
  const [showRouteDetailsModal, setShowRouteDetailsModal] = useState(false)
  const [selectedRouteDetails, setSelectedRouteDetails] = useState<FrontendRoute | null>(null)
  // For assigning permissions to role
  const [selectedPerms, setSelectedPerms] = useState<string[]>([])
  const [permDeleteConfirm, setPermDeleteConfirm] = useState<{ id: string; name: string } | null>(null)

  // Prevent background scrolling when modals are open
  useEffect(() => {
    if (showCreateModal || showEditModal || showRoleModal || showEditRoleModal || showPermModal || showEditPermModal || showCreateRouteModal || showEditRouteModal || showRouteMappingModal || showAddRoutesModal || showRemoveRoutesModal) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }

    // Cleanup function to ensure overflow is restored when component unmounts
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [showCreateModal, showEditModal, showRoleModal, showEditRoleModal, showPermModal, showEditPermModal, showCreateRouteModal, showEditRouteModal, showRouteMappingModal, showAddRoutesModal, showRemoveRoutesModal])



  // const [userSessions, setUserSessions] = useState<{ [userId: string]: string }>({});

  // Real-time status tracking
  const [realTimeStatus, setRealTimeStatus] = useState<{ [userId: string]: 'online' | 'offline' | 'away' }>({});
  const [statusPollingInterval, setStatusPollingInterval] = useState<NodeJS.Timeout | null>(null);
  const [isStatusPolling, setIsStatusPolling] = useState(false);
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);
  // Cache last-seen time when a user transitions from online to offline
  const [lastSeenAt, setLastSeenAt] = useState<{ [userId: string]: string }>({});
  // Me activity and recent activity
  // const [myActivity, setMyActivity] = useState<{ status: 'online' | 'away' | 'offline' | 'unknown'; lastLogin?: string | null; lastLogout?: string | null }>({ status: 'unknown' });
  // const [recentActivity, setRecentActivity] = useState<any[]>([]);
  // Add validation state



  // Track which fields the user has interacted with


  // Loader states

  // Pagination state moved to UserTable component


  // Alert helper functions (using in-app Alert component instead of SweetAlert toasts)
  const showSuccessAlert = (message: string, title: string = 'Success!') => {
    setAlertVariant('success');
    setAlertMessage(message);
    setAlertTitle(title);
    setShowAlert(true);
    setTimeout(() => setShowAlert(false), 3000);
  };

  const showErrorAlert = (message: string, title: string = 'Error!') => {
    setAlertVariant('error');
    setAlertMessage(message);
    setAlertTitle(title);
    setShowAlert(true);
    setTimeout(() => setShowAlert(false), 3000);
  };

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const showConfirmDialog = async (title: string, text: string): Promise<boolean> => {
    const result = await Swal.fire({
      title: title,
      text: text,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Yes, delete it!',
      cancelButtonText: 'Cancel'
    });
    return result.isConfirmed;
  };

  const showInfoAlert = (message: string, title: string = 'Info') => {
    setAlertVariant('info');
    setAlertMessage(message);
    setAlertTitle(title);
    setShowAlert(true);
    setTimeout(() => setShowAlert(false), 3000);
  };

  const formatLastActivity = (lastLogin: string | null) => {
    if (!lastLogin) return { text: 'Never', color: 'text-gray-400', icon: XCircle };

    const now = new Date();
    // Robust local parsing to avoid timezone-based day shifts
    const parseToLocalDate = (input: string) => {
      const direct = new Date(input);
      if (!isNaN(direct.getTime())) return direct;
      const m = input.match(/^(\d{4})[-\/](\d{2})[-\/](\d{2})[ T](\d{2}):(\d{2})(?::(\d{2}))?/);
      if (m) {
        const [, y, mo, d, h, mi, s] = m;
        return new Date(Number(y), Number(mo) - 1, Number(d), Number(h), Number(mi), s ? Number(s) : 0);
      }
      return new Date(input);
    };
    const loginTime = parseToLocalDate(lastLogin);
    const isSameDay = now.toDateString() === loginTime.toDateString();
    const yesterday = new Date(now);
    yesterday.setDate(now.getDate() - 1);
    const isYesterday = yesterday.toDateString() === loginTime.toDateString();

    // 12-hour time with AM/PM and fixed dd/MM/yyyy date format
    let timeStr = loginTime.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
    // Normalize am/pm to lowercase across locales
    timeStr = timeStr.replace(/\s*([ap])\.?(m)\.?/i, (m, a, b) => ` ${a.toLowerCase()}${b.toLowerCase()}`);
    const dd = String(loginTime.getDate()).padStart(2, '0');
    const mm = String(loginTime.getMonth() + 1).padStart(2, '0');
    const yyyy = loginTime.getFullYear();
    const dateStr = `${dd}/${mm}/${yyyy}`;
    const diffMs = now.getTime() - loginTime.getTime();
    const diffDays = Math.floor(diffMs / 86400000);

    if (isSameDay) return { text: `Today at ${timeStr}`, color: 'text-[#D4AF37]', icon: Activity };
    if (isYesterday) return { text: `Yesterday at ${timeStr}`, color: 'text-[#D4AF37]', icon: Clock };
    if (diffDays < 7) return { text: `${diffDays}d ago`, color: 'text-[#D4AF37]', icon: Clock };

    return {
      text: `${dateStr} ${timeStr}`,
      color: 'text-gray-600',
      icon: Clock
    };
  };

  // Get real-time status display info
  const getRealTimeStatusDisplay = (userId: string) => {
    const status = realTimeStatus[userId];

    switch (status) {
      case 'online':
        return {
          text: 'Online',
          color: 'text-[#D4AF37]',
          bgColor: 'bg-[#F5E6BE] dark:bg-[#D4AF37]/30',
          borderColor: 'border-[#D4AF37]/30 dark:border-[#BF9B63]',
          icon: Wifi,
          dotColor: 'bg-[#D4AF37]',
          pulse: true
        };
      case 'away':
        return {
          text: 'Away',
          color: 'text-[#D4AF37]',
          bgColor: 'bg-[#F5E6BE] dark:bg-[#D4AF37]/30',
          borderColor: 'border-[#D4AF37]/30 dark:border-[#BF9B63]',
          icon: Clock,
          dotColor: 'bg-[#D4AF37]',
          pulse: false
        };
      case 'offline':
      default:
        return {
          text: 'Offline',
          color: 'text-gray-600',
          bgColor: 'bg-gray-100 dark:bg-gray-700',
          borderColor: 'border-gray-200 dark:border-gray-600',
          icon: WifiOff,
          dotColor: 'bg-gray-500',
          pulse: false
        };
    }
  };

  const handleBulkAction = async (action: 'delete' | 'activate' | 'deactivate') => {
    if (selectedUsers.length === 0) return;

    // derive text if needed later; keep minimal to avoid unused var

    // Open confirmation modal instead of executing immediately
    setBulkConfirmAction(action);
  };

  // Fetch users from API
  const fetchUsers = useCallback(async () => {
    try {
      const res = await fetch(`/api/v1/users?online_only=false&include_offline=true`, {
        headers: getAuthHeaders(),
        credentials: 'include'
      })
      if (!res.ok) throw new Error()
      const data = await res.json()
      setUsers(
        data.map((user: Record<string, unknown>) => {
          // Derive last activity from multiple possible fields
          const lastLogin = user.lastLogin || user.last_activity || user.last_login || user.lastActiveAt || user.last_activity_at || null;
          const userRolesString: string | undefined =
            (typeof (user as Record<string, unknown>).userRoles === 'string'
              ? ((user as Record<string, unknown>).userRoles as string)
              : typeof (user as Record<string, unknown>).roles === 'string'
                ? ((user as Record<string, unknown>).roles as string)
                : undefined);
          const derivedRoleIds = availableRoles
            .filter((role) => userRolesString && userRolesString.includes(role.name))
            .map((role) => role.id);

          // Normalize session status from several possible fields
          // Prefer explicit sessionStatus if provided
          let normalizedSession = 'inactive';
          const rawSession = (user as Record<string, unknown>).sessionStatus ?? (user as Record<string, unknown>).session_status;
          if (rawSession && typeof rawSession === 'string') {
            normalizedSession = rawSession.toLowerCase() === 'active' ? 'active' : 'inactive';
          } else {
            // Fallback to status/isActive/loginFlag variants
            const rawStatus = ((user as Record<string, unknown>).status !== undefined ? (user as Record<string, unknown>).status : (user as Record<string, unknown>).isActive) as unknown;
            if (typeof rawStatus === 'boolean') normalizedSession = rawStatus ? 'active' : 'inactive';
            else if (typeof rawStatus === 'string') normalizedSession = rawStatus.toLowerCase() === 'active' ? 'active' : 'inactive';
            else if (typeof (user as Record<string, unknown>).loginFlag === 'string') {
              const lf = String((user as Record<string, unknown>).loginFlag).toLowerCase();
              if (lf === 'y' || lf === 'active' || lf === '1' || lf === 'true') normalizedSession = 'active';
            }
          }

          return {
            ...user,
            email: user.email === 'string' ? '' : user.email,
            mobile: user.mobile === 'string' ? '' : user.mobile,
            lastLogin,
            roleIds: derivedRoleIds,
            sessionStatus: normalizedSession,
          } as User;
        })
      )
    } catch {
      showErrorAlert("Failed to fetch users");
    }
  }, [availableRoles])

  // Fetch roles and permissions from API
  const fetchRoles = useCallback(async () => {
    try {
      const res = await fetch(`/api/v1/roles`, {
        headers: getAuthHeaders(),
        credentials: 'include'
      });
      if (!res.ok) throw new Error();
      const data = await res.json();
      setAvailableRoles(
        data.map((role: Role) => {
          const r = role;
          return {
            id: r.id,
            name: (r as { role_name?: string }).role_name || r.name,
            description: r.description ?? '',
            permissions: r.permissions ?? [],
            user_count: r.user_count ?? 0,
          };
        })
      );
    } catch {
      showErrorAlert('Failed to fetch roles');
    }
  }, [])

  const fetchPermissions = useCallback(async () => {
    try {
      const res = await fetch(`/api/v1/permissions`, {
        headers: getAuthHeaders(),
        credentials: 'include'
      })
      if (!res.ok) throw new Error()
      const data = await res.json()
      setPermissions(data)
    } catch {
      showErrorAlert('Failed to fetch permissions');
    }
  }, [])

  // Fetch frontend routes from API
  const fetchFrontendRoutes = useCallback(async () => {
    try {
      const res = await fetch(`/api/v1/frontend-routes/routes`, {
        headers: getAuthHeaders(),
        credentials: 'include'
      })
      if (!res.ok) throw new Error()
      const data = await res.json()
      setFrontendRoutes(data.routes || [])
    } catch {
      showErrorAlert('Failed to fetch routes');
    }
  }, [])

  // Fetch role-route mappings from API
  const fetchRoleRouteMappings = useCallback(async () => {
    try {
      const res = await fetch(`/api/v1/frontend-routes/mappings`, {
        headers: getAuthHeaders(),
        credentials: 'include'
      })
      if (!res.ok) throw new Error()
      const data = await res.json()
      setRoleRouteMappings(data.mappings || [])
    } catch {
      showErrorAlert('Failed to fetch route mappings');
    }
  }, [])

  // Derived helpers for Permission validations
  const existingPermissionNames = useMemo(() => new Set(permissions.map(p => (p.name || '').toLowerCase())), [permissions]);

  const isValidPermissionName = useMemo(() => {
    const permissionNameRegex = /^[a-z]+:[a-z]+$/; // resource:action
    return permissionNameRegex.test(permForm.name.trim().toLowerCase()) && !existingPermissionNames.has(permForm.name.trim().toLowerCase());
  }, [permForm.name, existingPermissionNames]);
  const isValidPermissionDescription = useMemo(() => permForm.description.trim().length >= 10, [permForm.description]);
  const isCreatePermissionValid = isValidPermissionName && isValidPermissionDescription;

  // Real-time status polling function
  const fetchRealTimeStatus = useCallback(async () => {
    try {
      const res = await fetch(`/api/v1/users?online_only=false&include_offline=true`, {
        headers: getAuthHeaders(),
        credentials: 'include',
      });
      if (!res.ok) throw new Error('Failed to fetch user status');
      const data = await res.json();

      const newStatus: { [userId: string]: 'online' | 'offline' | 'away' } = {};
      data.forEach((user: Record<string, unknown>) => {
        const u = user as Record<string, unknown>;
        const raw = (u.presence as string | undefined) ?? (u.onlineStatus as string | undefined) ?? (u.status as string | undefined) ?? (u.session_status as string | undefined) ?? 'offline';
        let normalized: 'online' | 'offline' | 'away' = 'offline';
        if (typeof raw === 'string') {
          const s = raw.toLowerCase();
          normalized = s === 'online' ? 'online' : s === 'away' ? 'away' : 'offline';
        }
        const id = String(u.id ?? '');
        if (id) newStatus[id] = normalized;
      });

      setRealTimeStatus(newStatus);
    } catch (error) {
      console.error('Error fetching real-time status:', error);
    }
  }, []);

  // Fetch current user's activity presence
  const fetchMyActivity = useCallback(async () => {
    try {
      const res = await fetch(`/api/v1/me/activity`, {
        headers: getAuthHeaders(),
        credentials: 'include',
      });
      if (!res.ok) throw new Error('Failed to fetch my activity');
      const data = await res.json();
      const raw = (data?.status || '').toString().toLowerCase();
      const normalized: 'online' | 'away' | 'offline' = raw === 'online' ? 'online' : raw === 'away' ? 'away' : 'offline';
      // setMyActivity({ status: normalized, lastLogin: data?.lastLogin ?? null, lastLogout: data?.lastLogout ?? null });
      if (currentUserId) {
        setRealTimeStatus((prev) => ({ ...prev, [currentUserId]: normalized }));
      }
    } catch {
      // setMyActivity((prev: { status: 'online' | 'away' | 'offline' | 'unknown'; lastLogin?: string | null; lastLogout?: string | null }) => ({ ...prev, status: 'unknown' }));
    }
  }, [currentUserId]);

  // Fetch recent activity (disabled; state removed)

  // Start real-time status polling
  const startStatusPolling = useCallback(() => {
    if (statusPollingInterval) return;

    setIsStatusPolling(true);
    // Initial fetch
    fetchRealTimeStatus();

    // Set up polling every 30 seconds
    const interval = setInterval(() => {
      fetchRealTimeStatus();
    }, 30000);

    setStatusPollingInterval(interval);
  }, [statusPollingInterval, fetchRealTimeStatus]);

  // Stop real-time status polling
  const stopStatusPolling = useCallback(() => {
    if (statusPollingInterval) {
      clearInterval(statusPollingInterval);
      setStatusPollingInterval(null);
    }
    setIsStatusPolling(false);
  }, [statusPollingInterval]);

  // Fetch sessions disabled; userSessions state is commented out

  // Start/stop real-time polling based on component mount/unmount
  useEffect(() => {
    startStatusPolling();
    // also fetch my activity once on mount
    fetchMyActivity();

    return () => {
      stopStatusPolling();
    };
  }, [startStatusPolling, stopStatusPolling, fetchMyActivity]);

  // Listen for local logout events to update presence instantly
  useEffect(() => {
    const markUserOffline = (uid: string, iso?: string) => {
      if (!uid) return;
      const nowIso = iso || new Date().toISOString();
      setRealTimeStatus(prev => ({ ...prev, [uid]: 'offline' }));
      setLastSeenAt(prev => ({ ...prev, [uid]: nowIso }));
      // Trigger a fast refresh of statuses in background
      fetchRealTimeStatus();
    };

    const onCustomLogout = (e: Event) => {
      const uid = currentUserId || '';
      const iso = (e as CustomEvent)?.detail?.logoutIso as string | undefined;
      if (uid) markUserOffline(uid, iso);
    };

    const onStorage = (e: StorageEvent) => {
      if (e.key === 'presenceEvent' && e.newValue) {
        try {
          const payload = JSON.parse(e.newValue);
          if (payload?.type === 'logout' && payload?.userId) {
            markUserOffline(String(payload.userId), payload?.tsIso as string | undefined);
          }
        } catch { }
      }
    };

    window.addEventListener('userLoggedOut', onCustomLogout as EventListener);
    window.addEventListener('storage', onStorage);
    return () => {
      window.removeEventListener('userLoggedOut', onCustomLogout as EventListener);
      window.removeEventListener('storage', onStorage);
    };
  }, [currentUserId, fetchRealTimeStatus]);

  // Pause polling when page is not visible
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopStatusPolling();
      } else {
        startStatusPolling();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [startStatusPolling, stopStatusPolling]);

  // Track online -> offline transitions to freeze last activity at logout time
  const prevStatusRef = useRef<{ [userId: string]: 'online' | 'offline' | 'away' | undefined }>({});
  useEffect(() => {
    const updates: { [userId: string]: string } = {};
    Object.keys(realTimeStatus).forEach((userId) => {
      const prev = prevStatusRef.current[userId];
      const curr = realTimeStatus[userId];
      if (prev === 'online' && curr === 'offline') {
        updates[userId] = new Date().toISOString();
      }
      prevStatusRef.current[userId] = curr;
    });
    if (Object.keys(updates).length > 0) {
      setLastSeenAt((m) => ({ ...m, ...updates }));
    }
  }, [realTimeStatus]);

  useEffect(() => {
    Promise.all([
      fetchUsers(),
      fetchRoles(),
      fetchPermissions(),
      fetchFrontendRoutes(),
      fetchRoleRouteMappings()
    ]);
    // eslint-disable-next-line
  }, []);

  // Determine current user ID from a JWT in cookies (claims: sub | userId | id)
  useEffect(() => {
    try {
      const getCookie = (name: string) => {
        const match = document.cookie.split('; ').find(c => c.startsWith(name + '='));
        return match ? decodeURIComponent(match.split('=')[1]) : null;
      };
      const candidateCookieNames = ['token', 'access_token', 'id_token', 'auth_token'];
      let jwt: string | null = null;
      for (const name of candidateCookieNames) {
        const v = getCookie(name);
        if (v) { jwt = v; break; }
      }
      if (!jwt) return;
      const parts = jwt.split('.');
      if (parts.length < 2) return;
      const payloadJson = atob(parts[1].replace(/-/g, '+').replace(/_/g, '/'));
      const payload = JSON.parse(payloadJson || '{}');
      const idCandidate = payload?.sub ?? payload?.userId ?? payload?.id;
      if (idCandidate !== undefined && idCandidate !== null) {
        setCurrentUserId(String(idCandidate));
      }
    } catch {
      // ignore parsing issues
    }
  }, []);

  // Note: removed API fallback; current user detection relies on JWT cookie only

  useEffect(() => {
    if (availableRoles.length > 0) {
      fetchUsers();
    }
    // eslint-disable-next-line
  }, [availableRoles]);


  // const getRoleNameById = (id: number): string => {
  //   const role = availableRoles.find((r) => r.id === id)
  //   return role ? role.name : ""
  // }

  // Enhanced Export functionality
  const handleExport = () => {
    if (users.length === 0) {
      showErrorAlert('No data to export');
      return;
    }

    const dataToExport = users.map((user) => ({
      'ID': user.employee_id || user.id,
      'Name': user.full_name || '',
      'Email': user.email || '',
      'Role': user.role_name || '',
      'Status': user.is_active ? 'Active' : 'Inactive',
      'Last Active': user.last_active_at ? new Date(user.last_active_at).toLocaleString() : 'Never',
      'Phone': user.phone_number || ''
    }));

    exportService.exportData({
      data: dataToExport,
      format: 'csv', // Default to CSV as per existing UI
      meta: {
        tenant: "GlamourSalon",
        module: "Users",
        scope: roleFilter !== 'all' ? "filtered" : "all",
        // exportedBy: currentUser?.full_name || 'Admin', // If we had currentUser avaliable here
        environment: process.env.NODE_ENV || 'production',
        filters: { role: roleFilter, status: onlineStatusFilter }
      }
    });

    showSuccessAlert(`Exported ${users.length} users successfully`);
  };

  // Robust user filtering with null checks and debug logging
  const filteredUsers = useMemo(() => users.filter((user) => {
    // Ensure roleIds is always an array
    const userRoleIds = Array.isArray(user.roleIds) ? user.roleIds : [];

    const term = search.toLowerCase();
    const matchesSearch =
      (user.fullName?.toLowerCase() || "").includes(term) ||
      (user.email?.toLowerCase() || "").includes(term) ||
      (user.mobile || "").includes(search);

    const matchesRole =
      roleFilter === "all" || userRoleIds.includes(roleFilter);

    // Online Status filter logic
    const matchesOnlineStatus =
      onlineStatusFilter === "all" || realTimeStatus[user.id] === onlineStatusFilter;

    // Last Activity filter logic
    let matchesLastActivity = true;
    if (lastActivityFilter !== "all") {
      if (!user.lastLogin) {
        matchesLastActivity = false;
      } else {
        const loginTime = new Date(user.lastLogin);
        const now = new Date();
        if (lastActivityFilter === "today") {
          matchesLastActivity =
            loginTime.toDateString() === now.toDateString();
        } else if (lastActivityFilter === "week") {
          const weekAgo = new Date(now);
          weekAgo.setDate(now.getDate() - 7);
          matchesLastActivity = loginTime >= weekAgo;
        } else if (lastActivityFilter === "month") {
          const monthAgo = new Date(now);
          monthAgo.setMonth(now.getMonth() - 1);
          matchesLastActivity = loginTime >= monthAgo;
        }
      }
    }

    return matchesSearch && matchesRole && matchesOnlineStatus && matchesLastActivity;
  }), [users, search, roleFilter, onlineStatusFilter, lastActivityFilter, realTimeStatus]);

  const listedRoleCounts = useMemo(() =>
    availableRoles.reduce((acc, role) => ({ ...acc, [role.id]: role.user_count }), {} as { [key: string]: number })
    , [availableRoles]);

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [totalUsers, setTotalUsers] = useState(0);

  // Update total users count when filtered users change
  useEffect(() => {
    setTotalUsers(filteredUsers.length);
    // Reset to first page when filters change
    setCurrentPage(1);
  }, [filteredUsers.length]);


  // Pagination helpers
  const totalPages = Math.ceil(totalUsers / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;

  // Derive current status counts based on users list + realTimeStatus map
  const statusCounts = useMemo(() => {
    const counts: { online: number; away: number; offline: number } = { online: 0, away: 0, offline: 0 };
    users.forEach((u) => {
      const s = realTimeStatus[u.id] || 'offline';
      if (s === 'online') counts.online += 1;
      else if (s === 'away') counts.away += 1;
      else counts.offline += 1;
    });
    return counts;
  }, [users, realTimeStatus]);

  // Get paginated users
  const paginatedUsers = filteredUsers.slice(startIndex, endIndex);

  // Count of users per role based on CURRENTLY LISTED users (filteredUsers)

  const goToPage = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const goToNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const goToPreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handlePageSizeChange = (newPageSize: number) => {
    setPageSize(newPageSize);
    setCurrentPage(1); // Reset to first page when changing page size
  };

  // Reset Users tab filters helper
  const resetUserFilters = () => {
    setSearch('');
    setRoleFilter('all');
    setLastActivityFilter('all');
    setOnlineStatusFilter('all');
    setCurrentPage(1);
  };

  // CRUD Operations
  // Create User
  const handleCreateUser = async (userData: any) => {
    // e.preventDefault(); // Removed because userData is passed directly
    if (isLoadingAction) return;

    // Client-side validation is already handled by the modal
    setIsLoadingAction(true);

    try {
      const payload = {
        fullName: userData.fullName.trim(),
        email: userData.email.trim(),
        mobile: userData.mobile.trim(),
        password: userData.password,
        loginFlag: userData.loginFlag,
        roleIds: userData.roleIds,
        status: true, // Set user as active by default
        ...(userData.loginFlag === 'employee' && userData.emp_id.trim() && { emp_id: userData.emp_id.trim() }),
      };

      console.log('📤 Sending payload:', payload);

      const res = await fetch(`/api/v1/users`, {
        method: 'POST',
        headers: getAuthHeaders(),
        credentials: 'include',
        body: JSON.stringify(payload),
      });

      if (res.status === 401 || res.status === 403) {
        showErrorAlert('Not authorized');
        return;
      }
      if (!res.ok) {
        let msg = 'Failed to create user. Please try again.';
        try {
          const raw = await res.text();
          let parsed: unknown = null;
          try { parsed = raw ? JSON.parse(raw) : null; } catch { /* not JSON */ }
          const parsedObj = (typeof parsed === 'object' && parsed !== null) ? parsed as Record<string, unknown> : {};
          const getString = (v: unknown) => typeof v === 'string' && v.trim() ? v.trim() : '';
          let detail = getString(parsedObj.detail) || getString(parsedObj.message) || getString(parsedObj.error) || '';
          if (!detail && typeof parsedObj.errors === 'object' && parsedObj.errors !== null) {
            const errs = parsedObj.errors as Record<string, unknown>;
            detail = getString(errs.email) || getString(errs.mobile) || '';
          }
          if (!detail) detail = raw || '';
          msg = detail || msg;
        } catch { /* ignore parse errors */ }
        showErrorAlert(msg);
        return;
      }

      let responseData;
      try {
        responseData = await res.json();
      } catch (error) {
        responseData = null;
      }

      showSuccessAlert(`User created successfully! User ID: ${responseData?.id || 'N/A'}. Credentials email sent to ${userData.email}.`);
      setShowCreateModal(false);
      // Refresh users and roles so role user_count is accurate
      await Promise.all([fetchUsers(), fetchRoles()]);
    } catch {
      showErrorAlert('Failed to create user');
    } finally {
      setIsLoadingAction(false);
    }
  };

  // Resend credentials email to user (alert version)
  const handleResendEmail = async (userId: string) => {
    try {
      const res = await fetch(`/api/v1/users/${userId}/resend-email`, {
        method: 'POST',
        headers: getAuthHeaders(),
        credentials: 'include',
      });
      const data = await res.json();
      if (res.ok) {
        showSuccessAlert(data.message);
      } else {
        showErrorAlert(data.detail || 'Failed to resend email');
      }
    } catch {
      showErrorAlert('Failed to resend email');
    }
  };

  const handleEditUser = async (userId: string, data: any) => {
    // Validation is handled in the modal
    if (!userId) return;

    try {
      const payload = {
        fullName: data.fullName,
        email: data.email,
        mobile: data.mobile,
        loginFlag: data.loginFlag,
        roleIds: data.roleIds,
        ...(data.loginFlag === 'employee' && data.emp_id.trim() && { emp_id: data.emp_id.trim() }),
      };

      const res = await fetch(`/api/v1/users/${userId}`, {
        method: 'PATCH',
        headers: getAuthHeaders(),
        credentials: 'include',
        body: JSON.stringify(payload),
      });

      if (res.status === 401 || res.status === 403) {
        showErrorAlert('Not authorized');
        return;
      }
      if (!res.ok) throw new Error();

      showSuccessAlert('User updated successfully');
      setShowEditModal(false);
      fetchUsers();
    } catch {
      showErrorAlert('Failed to update user');
    }
  };


  const handleDeleteUser = async (userId: string) => {
    try {
      const res = await fetch(`/api/v1/users/${userId}`, {
        method: 'DELETE',
        headers: getAuthHeaders(),
      });
      if (res.status === 401 || res.status === 403) {
        showErrorAlert('Not authorized');
        return;
      }
      if (res.status === 404) {
        showInfoAlert('User not found (already deleted)');
        await Promise.all([fetchUsers(), fetchRoles()]);
        return;
      }
      if (!res.ok) throw new Error();
      showSuccessAlert('User deleted successfully');
      // Refresh both users and roles to keep role user_count in sync
      await Promise.all([fetchUsers(), fetchRoles()]);
    } catch {
      showErrorAlert('Failed to delete user');
    }
  };

  const startDeleteUser = (userId: string) => {
    // Show confirmation is handled by the table which calls this
    // But actually the table calls onDeleteUser(userId)
    // We should show a confirmation dialog first
    showConfirmDialog("Are you sure?", "You won't be able to revert this!").then(result => {
      if (result) {
        handleDeleteUser(userId);
      }
    })
  };

  // CRUD for Roles
  const handleCreateRole = async (roleData: { name: string; description: string; permissions: string[]; route_paths: string[] }) => {
    if (isLoadingAction) return;

    setIsLoadingAction(true);

    try {
      const permissionIds = roleData.permissions.map(name => {
        const perm = permissions.find(p => p.name === name);
        return perm ? perm.id : null;
      }).filter((id): id is string => id !== null);

      const payload = {
        role_name: roleData.name.trim(),
        description: roleData.description.trim(),
        permission_ids: permissionIds,
        route_paths: roleData.route_paths
      };

      const res = await fetch('/api/v1/roles', {
        method: 'POST',
        headers: getAuthHeaders(),
        credentials: 'include',
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        let msg = 'Failed to create role';
        try {
          const err = await res.json();
          if (err && err.detail) {
            if (err.detail.toLowerCase().includes('already exists') ||
              err.detail.toLowerCase().includes('duplicate')) {
              msg = 'Role name already exists. Please choose a different name.';
            } else {
              msg = err.detail;
            }
          }
        } catch {
          // If JSON parsing fails, use default message
        }
        showErrorAlert(msg);
        return;
      }

      showSuccessAlert(`Role "${roleData.name}" created successfully`);
      setShowRoleModal(false);
      fetchRoles();
    } catch (error) {
      console.error('Error creating role:', error);
      showErrorAlert('Failed to create role. Please try again.');
    } finally {
      setIsLoadingAction(false);
    }
  };

  const handleEditRole = async (roleId: string, roleData: { name: string; description: string; permissions: string[] }) => {
    if (!roleId) return;

    const permissionIds = roleData.permissions.map(name => {
      const perm = permissions.find(p => p.name === name);
      return perm ? perm.id : null;
    }).filter((id): id is string => id !== null);

    const payload = {
      role_name: roleData.name,
      description: roleData.description,
      permission_ids: permissionIds,
    };

    try {
      const res = await fetch(`/api/v1/roles/${roleId}`, {
        method: 'PUT',
        credentials: 'include',
        headers: getAuthHeaders(),
        body: JSON.stringify(payload),
      });

      if (res.status === 404) {
        showErrorAlert('Role not found');
        fetchRoles();
        return;
      }
      if (!res.ok) {
        let msg = 'Failed to update role';
        try { const err = await res.json(); if (err && err.detail) msg = err.detail; } catch { }
        showErrorAlert(msg);
        return;
      }

      showSuccessAlert('Role updated successfully');
      setShowEditRoleModal(false);
      setSelectedRoleForEdit(null);
      setEditRoleId(null);
      fetchRoles();
    } catch {
      showErrorAlert('Failed to update role');
    }
  };

  const handleDeleteRole = async (roleId: string) => {
    const roleToDelete = availableRoles.find(role => role.id === roleId);
    if (!roleToDelete) {
      showErrorAlert('Role not found');
      return;
    }
    try {
      const res = await fetch(`/api/v1/roles/${roleId}`, {
        method: 'DELETE',
        headers: getAuthHeaders()
      });
      if (res.status === 404) {
        showErrorAlert('Role not found');
        fetchRoles();
        return;
      }
      if (res.status === 400) {
        const data = await res.json();
        showErrorAlert(data.detail || 'Cannot delete role');
        return;
      }
      if (!res.ok) throw new Error();
      showSuccessAlert(`Role "${roleToDelete.name}" deleted successfully`);
      fetchRoles();
    } catch {
      showErrorAlert('Failed to delete role');
    }
  };



  // CRUD for Permissions
  const handleCreatePermission = async (e: React.FormEvent) => {
    e.preventDefault();
    // Client-side uniqueness check to provide fast feedback
    const normalizedName = (permForm.name || '').trim().toLowerCase();
    if (existingPermissionNames.has(normalizedName)) {
      showErrorAlert('Permission already exists. Please use a unique name.');
      return;
    }
    try {
      const res = await fetch('/api/v1/permissions', {
        method: 'POST',
        headers: getAuthHeaders(),
        credentials: 'include',
        body: JSON.stringify({ name: normalizedName, description: permForm.description }),
      });
      if (!res.ok) {
        let msg = 'Failed to create permission';
        try {
          const err = await res.json();
          if (res.status === 409 || (err && typeof err.detail === 'string' && err.detail.toLowerCase().includes('exist'))) {
            msg = 'Permission already exists. Please use a unique name.';
          } else if (err && err.detail) {
            msg = err.detail;
          }
        } catch { }
        showErrorAlert(msg);
        return;
      }
      setShowPermModal(false);
      setPermForm({ name: '', description: '' });
      showSuccessAlert(`Permission ${normalizedName} created successfully.`);
      fetchPermissions();
    } catch {
      showErrorAlert('Failed to create permission');
    }
  };

  const handleEditPermission = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editPermId === null) return;
    try {
      const res = await fetch(`/api/v1/permissions/${editPermId}`, {
        method: 'PUT',
        headers: getAuthHeaders(),
        body: JSON.stringify(permForm),
      });
      if (res.status === 404) {
        showErrorAlert('Permission not found');
        fetchPermissions();
        return;
      }
      if (!res.ok) {
        let msg = 'Failed to update permission';
        try { const err = await res.json(); if (err && err.detail) msg = err.detail; } catch { }
        showErrorAlert(msg);
        return;
      }
      setShowEditPermModal(false);
      setEditPermId(null);
      setPermForm({ name: '', description: '' });
      showSuccessAlert('Permission updated successfully');
      fetchPermissions();
    } catch {
      showErrorAlert('Failed to update permission');
    }
  };

  const handleDeletePermission = async (permId: string) => {
    try {
      const res = await fetch(`/api/v1/permissions/${permId}`, {
        method: 'DELETE',
        headers: getAuthHeaders()
      });
      if (res.status === 404) {
        showErrorAlert('Permission not found');
        fetchPermissions();
        return;
      }
      if (!res.ok) throw new Error();
      showSuccessAlert('Permission deleted successfully');
      fetchPermissions();
    } catch {
      showErrorAlert('Failed to delete permission');
    }
  };



  // Modal handlers
  const openEditModal = (user: User) => {
    setSelectedUser(user)
    setShowEditModal(true)
  }

  const openRoleModal = (role?: Role) => {
    if (role) {
      // Editing existing role
      setSelectedRoleForEdit(role)
      setEditRoleId(role.id)
      setShowEditRoleModal(true)
    } else {
      // Creating new role
      setEditRoleId(null)
      setShowRoleModal(true)
    }
  }





  // CRUD for Routes
  const handleCreateRoute = async (e: React.FormEvent) => {
    e.preventDefault();

    if (isLoadingAction) return;
    setIsLoadingAction(true);

    try {
      const payload = {
        route_name: routeForm.route_name.trim(),
        path: routeForm.path.trim(),
        description: routeForm.description.trim()
      };

      const res = await fetch('/api/v1/frontend-routes/routes', {
        method: 'POST',
        headers: getAuthHeaders(),
        credentials: 'include',
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        let msg = 'Failed to create route';
        try {
          const err = await res.json();
          if (err && err.error) {
            msg = err.error;
          }
        } catch { }
        showErrorAlert(msg);
        return;
      }

      showSuccessAlert('Route created successfully');
      setShowCreateRouteModal(false);
      setRouteForm({ route_name: '', path: '', description: '' });
      await fetchFrontendRoutes();
    } catch {
      showErrorAlert('Failed to create route');
    } finally {
      setIsLoadingAction(false);
    }
  };

  const handleEditRoute = async (e: React.FormEvent) => {
    e.preventDefault();

    if (isLoadingAction || !editRouteId) return;
    setIsLoadingAction(true);

    try {
      const payload = {
        route_name: routeForm.route_name.trim(),
        path: routeForm.path.trim(),
        description: routeForm.description.trim()
      };

      const res = await fetch(`/api/v1/frontend-routes/routes/${editRouteId}`, {
        method: 'PUT',
        headers: getAuthHeaders(),
        credentials: 'include',
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        let msg = 'Failed to update route';
        try {
          const err = await res.json();
          if (err && err.error) {
            msg = err.error;
          }
        } catch { }
        showErrorAlert(msg);
        return;
      }

      showSuccessAlert('Route updated successfully');
      setShowEditRouteModal(false);
      setEditRouteId(null);
      setRouteForm({ route_name: '', path: '', description: '' });
      await fetchFrontendRoutes();
    } catch {
      showErrorAlert('Failed to update route');
    } finally {
      setIsLoadingAction(false);
    }
  };

  const handleDeleteRoute = async (routeId: string) => {
    try {
      const res = await fetch(`/api/v1/frontend-routes/routes/${routeId}`, {
        method: 'DELETE',
        headers: getAuthHeaders(),
        credentials: 'include'
      });

      if (!res.ok) {
        let msg = 'Failed to delete route';
        try {
          const err = await res.json();
          if (err && err.error) {
            msg = err.error;
          }
        } catch { }
        showErrorAlert(msg);
        return;
      }

      showSuccessAlert('Route deleted successfully');
      setRouteDeleteConfirm(null);
      await fetchFrontendRoutes();
    } catch {
      showErrorAlert('Failed to delete route');
    }
  };

  const handleUpdateRoleRoutes = async (roleId: string, routePaths: string[]) => {
    try {
      const payload = {
        allowed_routes: routePaths
      };

      const res = await fetch(`/api/v1/roles/${roleId}/allowed-routes`, {
        method: 'PUT',
        headers: getAuthHeaders(),
        credentials: 'include',
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        let msg = 'Failed to update role routes';
        try {
          const err = await res.json();
          if (err && err.error) {
            msg = err.error;
          }
        } catch { }
        showErrorAlert(msg);
        return;
      }

      showSuccessAlert('Role routes updated successfully');
      await Promise.all([fetchRoles(), fetchRoleRouteMappings()]);
    } catch {
      showErrorAlert('Failed to update role routes');
    }
  };

  // Add routes to a role
  const handleAddRoutesToRole = async (roleName: string, routePaths: string[]) => {
    try {
      setIsLoadingAction(true);

      const payload = {
        route_paths: routePaths
      };

      const res = await fetch(`/api/v1/frontend-routes/roles/${roleName}/bulk-assign-routes`, {
        method: 'POST',
        headers: getAuthHeaders(),
        credentials: 'include',
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        let msg = 'Failed to add routes to role';
        try {
          const err = await res.json();
          if (err && err.error) {
            msg = err.error;
          }
        } catch { }
        showErrorAlert(msg);
        return;
      }

      const result = await res.json();
      showSuccessAlert(`Successfully added ${result.routes_assigned} routes to role '${roleName}'`);
      await Promise.all([fetchRoles(), fetchRoleRouteMappings()]);
    } catch {
      showErrorAlert('Failed to add routes to role');
    } finally {
      setIsLoadingAction(false);
    }
  };

  // Remove routes from a role
  const handleRemoveRoutesFromRole = async (roleName: string, routePaths: string[]) => {
    try {
      setIsLoadingAction(true);

      const res = await fetch(`/api/v1/frontend-routes/roles/${roleName}/remove-routes`, {
        method: 'DELETE',
        headers: getAuthHeaders(),
        credentials: 'include',
        body: JSON.stringify(routePaths),
      });

      if (!res.ok) {
        let msg = 'Failed to remove routes from role';
        try {
          const err = await res.json();
          if (err && err.error) {
            msg = err.error;
          }
        } catch { }
        showErrorAlert(msg);
        return;
      }

      const result = await res.json();
      showSuccessAlert(`Successfully removed ${result.removed_count} routes from role '${roleName}'`);
      await Promise.all([fetchRoles(), fetchRoleRouteMappings()]);
    } catch {
      showErrorAlert('Failed to remove routes from role');
    } finally {
      setIsLoadingAction(false);
    }
  };

  // Helper function to get routes assigned to a role
  const getRoutesForRole = (roleName: string) => {
    return roleRouteMappings
      .filter(mapping => mapping.role_name === roleName)
      .map(mapping => mapping.route_path);
  };

  // Helper function to get available routes (not assigned to role)
  const getAvailableRoutesForRole = (roleName: string) => {
    const assignedRoutes = getRoutesForRole(roleName);
    return frontendRoutes
      .filter(route => !assignedRoutes.includes(route.path))
      .map(route => route.path);
  };

  // Open add routes modal
  const openAddRoutesModal = (role: Role) => {
    setSelectedRoleForRoutes(role);
    setSelectedRoutesToAdd([]);
    setShowAddRoutesModal(true);
  };

  // Open remove routes modal
  const openRemoveRoutesModal = (role: Role) => {
    setSelectedRoleForRoutes(role);
    setSelectedRoutesToRemove([]);
    setShowRemoveRoutesModal(true);
  };

  const handleCreateRouteMapping = async (e: React.FormEvent) => {
    e.preventDefault();

    if (isLoadingAction) return;
    setIsLoadingAction(true);

    try {
      const payload = {
        role_name: routeMappingForm.role_name,
        route_path: routeMappingForm.route_path
      };

      const res = await fetch('/api/v1/frontend-routes/mappings', {
        method: 'POST',
        headers: getAuthHeaders(),
        credentials: 'include',
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        let msg = 'Failed to create route mapping';
        try {
          const err = await res.json();
          if (err && err.error) {
            msg = err.error;
          }
        } catch { }
        showErrorAlert(msg);
        return;
      }

      showSuccessAlert('Route mapping created successfully');
      setShowRouteMappingModal(false);
      setRouteMappingForm({ role_name: '', route_path: '' });
      await fetchRoleRouteMappings();
    } catch {
      showErrorAlert('Failed to create route mapping');
    } finally {
      setIsLoadingAction(false);
    }
  };

  const handleRefresh = () => {
    setIsLoadingAction(true);
    // First, sync backend users' status with live sessions
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/users/sync-status-with-sessions`, {
      method: 'POST',
      headers: getAuthHeaders(),
      credentials: 'include'
    })
      .catch(() => {/* non-blocking */ })
      .finally(() => {
        // Then refresh all client-side datasets
        Promise.all([
          fetchUsers(),
          fetchRoles(),
          fetchPermissions(),
          fetchFrontendRoutes(),
          fetchRoleRouteMappings(),
          fetchRealTimeStatus(),
          fetchMyActivity()
        ]).finally(() => {
          setIsLoadingAction(false);
          showSuccessAlert('Table refreshed');
        });
      });
  };

  /* Open Create Modal - useCallback for performance */
  const openCreateModal = useCallback(() => {
    setShowCreateModal(true);
  }, []);



  return (
    <div className="min-h-screen w-full bg-gray-50 dark:bg-gray-900 relative">
      {/* Live Status Badge Styles */}
      <style jsx>{`
       .live-gradient {
         background: linear-gradient(90deg, rgba(59,130,246,0.15), rgba(16,185,129,0.15), rgba(59,130,246,0.15));
         background-size: 200% 200%;
         animation: gradientShift 4s ease infinite;
       }
       @keyframes gradientShift {
         0% { background-position: 0% 50%; }
         50% { background-position: 100% 50%; }
         100% { background-position: 0% 50%; }
       }
       .pulse-ring::after {
         content: '';
         position: absolute;
         inset: -6px;
         border-radius: 9999px;
         animation: ringPulse 1.8s cubic-bezier(0.4, 0, 0.2, 1) infinite;
       }
       @keyframes ringPulse {
         0% { box-shadow: 0 0 0 0 rgba(59,130,246,0.35); }
         70% { box-shadow: 0 0 0 8px rgba(59,130,246,0); }
         100% { box-shadow: 0 0 0 0 rgba(59,130,246,0); }
       }
       @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0.3; } }
       .blink { animation: blink 1s step-start infinite; }
       .dot-glow {
         box-shadow: 0 0 6px rgba(59,130,246,0.6), 0 0 14px rgba(16,185,129,0.35);
       }
       .ping-slow {
         animation: pingSlow 2s cubic-bezier(0, 0, 0.2, 1) infinite;
       }
       @keyframes pingSlow {
         75%, 100% { transform: scale(2); opacity: 0; }
       }
       .slide-text {
         display: inline-block;
         transform: translateY(0);
         transition: transform 300ms ease;
       }
       .badge:hover .slide-text { transform: translateY(-1px); }
     `}</style>
      {/* Global styles for dropdown z-index */}
      <style jsx global>{`
       /* Ensure all select elements have proper z-index */
       select {
         z-index: 10 !important;
         position: relative !important;
       }
       select:focus {
         z-index: 20 !important;
       }
       /* Ensure dropdowns open downward and extend beyond container */
       select option {
         z-index: 30 !important;
       }
       /* Override any overflow hidden on parent containers */
       .filter-container {
         overflow: visible !important;
       }
       .filter-container * {
         overflow: visible !important;
       }
       /* Force dropdown to appear above other elements */
       select:focus {
         z-index: 9999 !important;
       }
       /* Ensure the dropdown list appears above everything */
       select:focus option {
         z-index: 10000 !important;
         position: relative !important;
       }
       /* Additional browser-specific fixes */
       select {
         -webkit-appearance: menulist !important;
         -moz-appearance: menulist !important;
         appearance: menulist !important;
       }
     `}</style>

      <div className="w-full max-w-10xl mx-auto px-4 sm:px-6 lg:px-4">
        {/* Professional Header */}
        <div className="px-6 py-8">
          <DashboardHeader
            variant="default"
            size="lg"
            title="User Management"
            subtitle="Easily manage accounts, roles, and permissions with full visibility and control"
            breadcrumbs={[
              { label: 'Home', href: '/Home' },
              { label: 'User Management', href: '/controls-users' }
            ]}
            icon={() => (
              <div className="relative">
                <Users className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-[#D4AF37] rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-white rounded-full animate-ping"></div>
                </div>
              </div>
            )}
            actions={
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-3">
                <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                  <div className="flex items-center gap-1.5 sm:gap-2 px-2 sm:px-3 py-1 sm:py-1.5 bg-white/10 rounded-full text-white text-xs sm:text-sm">
                    <Crown className="w-3 h-3 sm:w-4 sm:h-4" />
                    <span className="hidden sm:inline">Admin</span>
                    <span className="sm:hidden">A</span>
                  </div>
                  <div className="flex items-center gap-1.5 sm:gap-2 px-2 sm:px-3 py-1 sm:py-1.5 bg-white/10 rounded-full text-white text-xs sm:text-sm">
                    <Users className="w-3 h-3 sm:w-4 sm:h-4" />
                    <span className="hidden sm:inline">{filteredUsers.length} Users</span>
                    <span className="sm:hidden">{filteredUsers.length}</span>
                  </div>
                  <div className="flex items-center gap-1.5 sm:gap-2 px-2 sm:px-3 py-1 sm:py-1.5 bg-white/10 rounded-full text-white text-xs sm:text-sm">
                    <Shield className="w-3 h-3 sm:w-4 sm:h-4" />
                    <span className="hidden sm:inline">{availableRoles.length} Roles</span>
                    <span className="sm:hidden">{availableRoles.length}</span>
                  </div>
                  <div className="flex items-center gap-1.5 sm:gap-2 px-2 sm:px-3 py-1 sm:py-1.5 bg-[#D4AF37]/20 rounded-full text-green-300 text-xs sm:text-sm">
                    <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-green-400 rounded-full animate-pulse"></div>
                    <span className="hidden sm:inline">Live</span>
                    <span className="sm:hidden">●</span>
                  </div>
                </div>
              </div>
            }
            showHelp={showHelp}
            onHelpToggle={() => setShowHelp(!showHelp)}
            helpContent={
              <div className="text-sm text-[#D4AF37] dark:text-[#F5E6BE]">
                <h3 className="font-semibold mb-2">Quick Tips:</h3>
                <ul className="space-y-1">
                  <li> Use filters to find specific users or roles</li>
                  <li> Select multiple users for bulk actions</li>
                  <li> Click on role badges to see detailed permissions</li>
                  <li>Use the search to find users by name, email, or mobile</li>
                </ul>
              </div>
            }
          />
        </div>

        {/* Enhanced Tabs Navigation */}
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-lg p-4 sm:p-6 mb-6 sm:mb-8 mx-2 sm:mx-4">
          <div className="flex flex-col gap-4 mb-4 sm:mb-6">
            <div>
              <h2 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white mb-1">
                Management Sections
              </h2>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                Switch between different management areas and configure your system
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-2 sm:gap-0 sm:space-x-2 bg-gray-100 dark:bg-gray-800 p-1 rounded-xl">
              {[
                { id: 'users', label: 'Users', icon: Users },
                { id: 'roles', label: 'Roles', icon: Shield },
                { id: 'permissions', label: 'Permissions', icon: Key },
                { id: 'routes', label: 'Routes', icon: Route }
              ].map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;

                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center justify-center sm:justify-start px-3 sm:px-6 py-2.5 sm:py-3 rounded-lg text-sm font-medium transition-all duration-300 min-h-[44px] ${isActive
                      ? 'bg-white text-[#D4AF37] dark:bg-gray-700 dark:text-[#F5E6BE] shadow-md transform scale-105'
                      : 'text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200 hover:bg-white/50 dark:hover:bg-gray-700/50'
                      }`}
                  >
                    <Icon className="w-4 h-4 sm:mr-2" />
                    <span className="hidden sm:inline">{tab.label}</span>
                    <span className="sm:hidden text-xs">{tab.label.slice(0, 1)}</span>
                    <span className="ml-1 sm:ml-2 px-1.5 sm:px-2 py-0.5 bg-[#F5E6BE] dark:bg-[#D4AF37]/30 text-[#D4AF37] dark:text-[#F5E6BE] text-xs rounded-full">
                      {tab.id === 'users' ? filteredUsers.length :
                        tab.id === 'roles' ? availableRoles.length :
                          tab.id === 'permissions' ? permissions.length :
                            frontendRoutes.length}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Main content container */}
        <main className="w-full py-4 sm:py-4">
          {/* Users Tab */}
          {activeTab === "users" && (
            <section className="space-y-8">
              {/* Enhanced Search & Actions Bar */}
              <section className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-4 sm:p-6 border border-gray-200 dark:border-gray-700 mx-2 sm:mx-4">
                <div className="flex flex-col gap-4">
                  {/* Search Bar */}
                  <div className="w-full">
                    <div className="relative">
                      <Search className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500 w-4 h-4 sm:w-5 sm:h-5" />
                      <input
                        type="text"
                        placeholder="Search by name, email, or mobile..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        className="w-full pl-10 sm:pl-12 pr-4 py-2.5 sm:py-3 rounded-xl border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#D4AF37] focus:border-[#D4AF37] transition-all duration-200 placeholder-gray-500 dark:placeholder-gray-400 shadow-sm text-sm sm:text-base"
                      />
                    </div>
                  </div>

                  {/* Actions Group - Stack on mobile */}
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3">
                    <div className="flex items-center gap-2 sm:gap-3">
                      <button
                        onClick={() => setShowFilters(!showFilters)}
                        className={`flex items-center justify-center gap-2 px-3 sm:px-4 py-2.5 rounded-xl border transition-all duration-200 flex-1 sm:flex-none min-h-[44px] ${showFilters
                          ? 'border-[#D4AF37] bg-[#F5E6BE]/50 dark:bg-[#D4AF37]/20 text-[#D4AF37] dark:text-[#F5E6BE] shadow-sm'
                          : 'border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-600'
                          }`}
                      >
                        <Filter className="w-4 h-4" />
                        <span className="hidden sm:inline">Filters</span>
                        <span className="sm:hidden text-sm">Filter</span>
                        <ChevronDown className={`w-4 h-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
                      </button>

                      <button
                        onClick={handleRefresh}
                        disabled={isLoadingAction}
                        className="flex items-center justify-center gap-2 px-3 sm:px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex-1 sm:flex-none min-h-[44px]"
                      >
                        <RefreshCw className={`w-4 h-4 ${isLoadingAction ? 'animate-spin' : ''}`} />
                        <span className="hidden sm:inline">Refresh</span>
                        <span className="sm:hidden text-sm">Refresh</span>
                      </button>

                      <button
                        onClick={handleExport}
                        className="flex items-center justify-center gap-2 px-3 sm:px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-600 transition-all duration-200 flex-1 sm:flex-none min-h-[44px]"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        <span className="hidden sm:inline">Export</span>
                        <span className="sm:hidden text-sm">Export</span>
                      </button>
                    </div>

                    <button
                      onClick={openCreateModal}
                      className="flex items-center justify-center gap-2 px-4 sm:px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#BF9B63] text-white hover:from-[#BF9B63] hover:to-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37] focus:ring-offset-2 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 min-h-[44px] w-full sm:w-auto"
                    >
                      <UserPlus className="w-4 h-4" />
                      <span className="font-medium text-sm sm:text-base">New User</span>
                    </button>
                  </div>
                </div>

                {/* Enhanced Expanded Filters */}
                {showFilters && (
                  <div className="transition-all duration-300 ease-in-out overflow-visible filter-container animate-in slide-in-from-top-2">
                    <section className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 sm:p-6 border border-gray-200 dark:border-gray-600 relative mt-4 overflow-visible" style={{ zIndex: 5 }}>
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        <div className="relative overflow-visible">
                          <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 flex items-center gap-2">
                            <Wifi className="w-4 h-4" />
                            Online Status
                          </label>
                          <select
                            value={onlineStatusFilter}
                            onChange={e => setOnlineStatusFilter(e.target.value)}
                            className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#D4AF37] focus:border-[#D4AF37] transition-colors relative z-10 text-sm sm:text-base"
                            style={{ zIndex: 10, position: 'relative' }}
                          >
                            <option value="all">All Online Status</option>
                            <option value="online">Online</option>
                            <option value="away">Away</option>
                            <option value="offline">Offline</option>
                          </select>
                        </div>
                        <div className="relative overflow-visible">
                          <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 flex items-center gap-2">
                            <Shield className="w-4 h-4" />
                            Role
                          </label>
                          <select
                            value={roleFilter}
                            onChange={e => setRoleFilter(e.target.value)}
                            className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#D4AF37] focus:border-[#D4AF37] transition-colors relative z-10 text-sm sm:text-base"
                            style={{ zIndex: 10, position: 'relative' }}
                          >
                            <option value="all">All Roles</option>
                            {availableRoles.map((role) => (
                              <option key={role.id} value={role.id}>{role.name}</option>
                            ))}
                          </select>
                        </div>
                        <div className="relative overflow-visible">
                          <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 flex items-center gap-2">
                            <Clock className="w-4 h-4" />
                            Last Activity
                          </label>
                          <select
                            value={lastActivityFilter}
                            onChange={e => setLastActivityFilter(e.target.value)}
                            className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#D4AF37] focus:border-[#D4AF37] transition-colors relative z-10 text-sm sm:text-base"
                            style={{ zIndex: 10, position: 'relative' }}
                          >
                            <option value="all">All Time</option>
                            <option value="today">Today</option>
                            <option value="week">This Week</option>
                            <option value="month">This Month</option>
                          </select>
                        </div>
                      </div>
                      <div className="mt-4 flex items-center justify-center sm:justify-end">
                        <button
                          onClick={resetUserFilters}
                          className="px-4 py-2 text-sm rounded-lg border border-gray-300 dark:border-gray-500 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors min-h-[40px]"
                          title="Reset all filters to default"
                        >
                          Reset Filters
                        </button>
                      </div>
                    </section>
                  </div>
                )}
              </section>
              {/* Enhanced Users Table with Bulk Actions */}
              <UserTable
                users={filteredUsers}
                availableRoles={availableRoles}
                selectedUsers={selectedUsers}
                realTimeStatus={realTimeStatus}
                statusCounts={statusCounts}
                isStatusPolling={isStatusPolling}
                currentUserId={currentUserId}
                onSelectUser={(userId) => {
                  setSelectedUsers(prev =>
                    prev.includes(userId)
                      ? prev.filter(id => id !== userId)
                      : [...prev, userId]
                  );
                }}
                onSelectAll={(checked) => {
                  const toToggle = filteredUsers.map(u => u.id);
                  setSelectedUsers(checked ? toToggle : []);
                }}
                onEditUser={openEditModal}
                onDeleteUser={startDeleteUser}
                onResendEmail={handleResendEmail}
                onBulkAction={handleBulkAction}
                formatLastActivity={formatLastActivity}
                getRealTimeStatusDisplay={getRealTimeStatusDisplay}
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={goToPage}
                onNext={goToNextPage}
                onPrevious={goToPreviousPage}
                onPageSizeChange={handlePageSizeChange}
                pageSize={pageSize}
                totalItems={totalUsers}
                startIndex={startIndex}
                endIndex={endIndex}
              />
            </section>
          )
          }

          {/* Enhanced Roles Tab */}
          {
            activeTab === "roles" && (
              <div className="space-y-8">
                <RoleCards
                  availableRoles={availableRoles}
                  permissions={permissions}
                  listedRoleCounts={listedRoleCounts} // Check if this prop is available in scope, if not, it should be calculated or passed
                  roleRouteMappings={roleRouteMappings}
                  openRoleModal={openRoleModal}
                  openAddRoutesModal={openAddRoutesModal}
                  openRemoveRoutesModal={openRemoveRoutesModal}
                  handleUpdateRoleRoutes={handleUpdateRoleRoutes}
                  setRoleDeleteConfirm={setRoleDeleteConfirm}
                  getPermissionDisplayName={getPermissionDisplayName}
                />

                {/* Empty State */}
                {availableRoles.length === 0 && (
                  <div className="text-center py-12">
                    <div className="mx-auto w-24 h-24 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mb-6">
                      <Shield className="w-12 h-12 text-gray-400 dark:text-gray-500" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">No roles found</h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-6">Create your first role to get started with user management</p>
                    <button
                      onClick={() => openRoleModal()}
                      className="px-6 py-3 bg-[#D4AF37] hover:bg-[#BF9B63] text-white rounded-lg font-medium transition-colors"
                    >
                      Create Role
                    </button>
                  </div>
                )}
              </div>
            )
          }

          {/* Enhanced Permissions Tab */}
          {
            activeTab === "permissions" && (
              <div className="space-y-8">
                {/* Header Section */}
                <div className="bg-gradient-to-r from-[#F5E6BE]/50 to-[#F5E6BE]/30 dark:from-gray-800 dark:to-gray-700 rounded-2xl p-6 border border-[#D4AF37]/20 dark:border-gray-600">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-[#F5E6BE] dark:bg-[#D4AF37]/30 rounded-xl">
                        <Settings className="w-8 h-8 text-[#D4AF37] dark:text-[#F5E6BE]" />
                      </div>
                      <div>
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Permission Management</h2>
                        <p className="text-gray-600 dark:text-gray-300 mt-1">Define and control system access permissions for granular security</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <div className="text-2xl font-bold text-gray-900 dark:text-white">{permissions.length}</div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">Total Permissions</div>
                      </div>
                      <button
                        onClick={() => {
                          setPermForm({ name: '', description: '' });
                          setShowPermModal(true);
                        }}
                        className="px-6 py-3 bg-gradient-to-r from-[#D4AF37] to-[#BF9B63] hover:from-[#BF9B63] hover:to-[#D4AF37] text-white rounded-xl font-medium transition-all duration-200 hover:shadow-lg hover:shadow-[#D4AF37]/25 hover:-translate-y-0.5 flex items-center gap-2"
                      >
                        <Plus className="w-5 h-5" />
                        Create Permission
                      </button>
                    </div>
                  </div>
                </div>

                {/* Permission Statistics */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-[#F5E6BE] dark:bg-[#D4AF37]/30 rounded-lg">
                        <Shield className="w-6 h-6 text-[#D4AF37] dark:text-[#F5E6BE]" />
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-gray-900 dark:text-white">
                          {permissions.filter(perm => /admin|system/i.test(perm.name) || perm.name === 'system:admin').length}
                        </div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">Admin Permissions</div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-[#F5E6BE] dark:bg-[#D4AF37]/30 rounded-lg">
                        <Users className="w-6 h-6 text-[#D4AF37] dark:text-[#F5E6BE]" />
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-gray-900 dark:text-white">
                          {permissions.filter(perm => /user|member/i.test(perm.name) || perm.name.startsWith('user:')).length}
                        </div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">User Permissions</div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-[#F5E6BE] dark:bg-[#D4AF37]/30 rounded-lg">
                        <Edit className="w-6 h-6 text-[#D4AF37] dark:text-[#F5E6BE]" />
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-gray-900 dark:text-white">
                          {permissions.filter(perm => /create|write|edit|update/i.test(perm.name) || perm.name.includes(':create') || perm.name.includes(':update')).length}
                        </div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">Write Permissions</div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-[#F5E6BE] dark:bg-[#D4AF37]/30 rounded-lg">
                        <Search className="w-6 h-6 text-[#D4AF37] dark:text-[#F5E6BE]" />
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-gray-900 dark:text-white">
                          {permissions.filter(perm => /read|view|get/i.test(perm.name) || perm.name.includes(':read')).length}
                        </div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">Read Permissions</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Search and Filters */}
                <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                    <div className="flex gap-4 flex-1">
                      <div className="relative flex-1 max-w-lg">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500 w-5 h-5" />
                        <input
                          type="text"
                          placeholder="Search permissions by name or description..."
                          className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors placeholder-gray-500 dark:placeholder-gray-400"
                        />
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <button className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                        Filter
                      </button>
                      <button className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                        Sort
                      </button>
                    </div>
                  </div>
                </div>

                {/* Bulk Actions */}
                {selectedPerms.length > 0 && (
                  <div className="bg-[#F5E6BE]/50 dark:bg-[#D4AF37]/20 rounded-xl p-4 border border-[#D4AF37]/30 dark:border-[#C8A45A]">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-[#F5E6BE] dark:bg-[#D4AF37]/30 rounded-lg">
                          <Settings className="w-5 h-5 text-[#D4AF37] dark:text-[#F5E6BE]" />
                        </div>
                        <div>
                          <div className="text-sm font-medium text-[#D4AF37] dark:text-[#F5E6BE]">
                            {selectedPerms.length} permission{selectedPerms.length !== 1 ? 's' : ''} selected
                          </div>
                          <div className="text-xs text-[#D4AF37] dark:text-[#F5E6BE]">
                            Choose an action to perform on selected permissions
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => setSelectedPerms([])}
                          className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors"
                        >
                          Clear Selection
                        </button>
                        <button
                          onClick={async () => {
                            await Promise.all(selectedPerms.map(id => handleDeletePermission(id)));
                            setSelectedPerms([]);
                          }}
                          className="px-4 py-2 text-sm font-medium text-[#D4AF37] dark:text-[#F5E6BE] bg-red-50 dark:bg-red-900/20 border border-[#D4AF37]/30 dark:border-[#D4AF37] rounded-lg hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors"
                        >
                          Delete Selected
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Enhanced Permission Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {permissions.map((permission) => {
                    const assignedRoles = availableRoles.filter(role => role.permissions.includes(permission.id));
                    const isSystemPermission = /admin|system/i.test(permission.name) || permission.name === 'system:admin';
                    const isWritePermission = /create|write|edit|delete|update/i.test(permission.name) || permission.name.includes(':create') || permission.name.includes(':update') || permission.name.includes(':delete');
                    const isReadPermission = /read|view|get/i.test(permission.name) || permission.name.includes(':read');

                    return (
                      <div key={permission.id} className={`bg-white dark:bg-gray-800 rounded-2xl shadow-lg border-2 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 group ${isSystemPermission ? 'border-[#D4AF37]/30 dark:border-[#BF9B63]' :
                        isWritePermission ? 'border-[#D4AF37]/30 dark:border-[#D4AF37]' :
                          isReadPermission ? 'border-[#D4AF37]/40 dark:border-[#D4AF37]' :
                            'border-gray-200 dark:border-gray-700 hover:border-[#D4AF37]/30 dark:hover:border-[#D4AF37]'
                        }`}>
                        {/* Card Header */}
                        <div className="p-6 pb-4">
                          <div className="flex items-start justify-between mb-4">
                            <div className="flex items-center gap-3">
                              <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-lg font-bold text-white shadow-sm ${isSystemPermission ? 'bg-gradient-to-br from-blue-600 to-blue-800' :
                                isWritePermission ? 'bg-gradient-to-br from-blue-500 to-blue-700' :
                                  isReadPermission ? 'bg-gradient-to-br from-[#D4AF37] to-[#BF9B63]' :
                                    'bg-gradient-to-br from-blue-300 to-blue-500'
                                }`}>
                                {permission.name.charAt(0).toUpperCase()}
                              </div>
                              <div className="flex-1">
                                <div className="flex items-center gap-2">
                                  <h3 className="text-lg font-bold text-gray-900 dark:text-white group-hover:text-[#D4AF37] dark:group-hover:text-[#F5E6BE] transition-colors">
                                    {getPermissionDisplayName(permission.name)}
                                  </h3>
                                  {isSystemPermission && (
                                    <span className="px-2 py-1 bg-[#F5E6BE] dark:bg-[#D4AF37]/30 text-[#D4AF37] dark:text-[#F5E6BE] text-xs font-medium rounded-full">
                                      System
                                    </span>
                                  )}
                                  {isWritePermission && (
                                    <span className="px-2 py-1 bg-[#F5E6BE] dark:bg-[#D4AF37]/30 text-[#D4AF37] dark:text-[#F5E6BE] text-xs font-medium rounded-full">
                                      Write
                                    </span>
                                  )}
                                  {isReadPermission && (
                                    <span className="px-2 py-1 bg-[#F5E6BE] dark:bg-[#D4AF37]/30 text-[#D4AF37] dark:text-[#F5E6BE] text-xs font-medium rounded-full">
                                      Read
                                    </span>
                                  )}
                                </div>
                                <p className="text-sm text-gray-600 dark:text-gray-300 mt-1 line-clamp-2">
                                  {permission.description || 'No description provided'}
                                </p>
                              </div>
                            </div>
                            <div className="text-right">
                              <div className={`inline-flex items-center px-3 py-1.5 rounded-full text-sm font-semibold ${assignedRoles.length > 0 ? 'bg-[#F5E6BE] dark:bg-[#D4AF37]/30 text-[#D4AF37] dark:text-[#F5E6BE]' :
                                'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
                                }`}>
                                {assignedRoles.length} role{assignedRoles.length !== 1 ? 's' : ''}
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Assigned Roles Section */}
                        <div className="px-6 pb-4">
                          <div className="flex items-center justify-between mb-3">
                            <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 flex items-center gap-2">
                              <Shield className="w-4 h-4" />
                              Assigned Roles
                            </h4>
                            <span className="text-xs text-gray-500 dark:text-gray-400">
                              {assignedRoles.length} assigned
                            </span>
                          </div>

                          <div className="space-y-3">
                            {assignedRoles.length > 0 ? (
                              <div className="flex flex-wrap gap-2">
                                {assignedRoles.slice(0, 3).map((role) => {
                                  const config = getRoleConfig(role.name);
                                  const RoleIcon = config?.icon || Shield;

                                  return (
                                    <span
                                      key={role.id}
                                      className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-600"
                                    >
                                      <RoleIcon className="w-3 h-3 mr-1" />
                                      {role.name}
                                    </span>
                                  );
                                })}
                                {assignedRoles.length > 3 && (
                                  <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium bg-[#F5E6BE] dark:bg-[#D4AF37]/30 text-[#D4AF37] dark:text-[#F5E6BE]">
                                    +{assignedRoles.length - 3} more
                                  </span>
                                )}
                              </div>
                            ) : (
                              <div className="text-center py-4">
                                <div className="text-gray-400 dark:text-gray-500 text-sm">
                                  No roles assigned
                                </div>
                                <div className="text-xs text-gray-400 dark:text-gray-500 mt-1">
                                  Click Assign to add to roles
                                </div>
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="px-6 pb-6 pt-2">
                          <div className="flex gap-2">
                            <button
                              onClick={() => {
                                setPermForm({ name: permission.name, description: permission.description });
                                setEditPermId(permission.id);
                                setShowEditPermModal(true);
                              }}
                              className="flex-1 px-4 py-2.5 rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-600 hover:border-gray-300 dark:hover:border-gray-500 transition-all duration-200 flex items-center justify-center gap-2 font-medium"
                              title="Edit permission details"
                            >
                              <Edit className="w-4 h-4" />
                              Edit
                            </button>
                            <button
                              onClick={() => {
                                setAssignPermId(permission.id);
                                const preselected = availableRoles.filter(r => r.permissions.includes(permission.id)).map(r => r.id);
                                setAssignPermRoles(preselected);
                                setShowAssignPermModal(true);
                              }}
                              className="px-4 py-2.5 rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-600 hover:border-gray-300 dark:hover:border-gray-500 transition-all duration-200 flex items-center justify-center gap-2 font-medium"
                              title="Assign permission to roles"
                            >
                              <Shield className="w-4 h-4" />
                              Assign
                            </button>
                            <button
                              onClick={() => setPermDeleteConfirm({ id: permission.id, name: permission.name })}
                              className="px-4 py-2.5 rounded-lg text-gray-500 dark:text-gray-400 hover:text-[#D4AF37] dark:hover:text-[#F5E6BE] hover:bg-[#F5E6BE]/50 dark:hover:bg-[#D4AF37]/20 transition-all duration-200 flex items-center justify-center"
                              title="Delete permission"
                              disabled={assignedRoles.length > 0}
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                          {assignedRoles.length > 0 && (
                            <div className="mt-2 text-xs text-[#D4AF37] dark:text-[#F5E6BE] text-center">
                              Cannot delete permission assigned to roles
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Empty State */}
                {permissions.length === 0 && (
                  <div className="text-center py-12">
                    <div className="mx-auto w-24 h-24 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mb-6">
                      <Settings className="w-12 h-12 text-gray-400 dark:text-gray-500" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">No permissions found</h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-6">Create your first permission to define system access controls</p>
                    <button
                      onClick={() => {
                        setPermForm({ name: '', description: '' });
                        setShowPermModal(true);
                      }}
                      className="px-6 py-3 bg-[#D4AF37] hover:bg-[#BF9B63] text-white rounded-lg font-medium transition-colors"
                    >
                      Create Permission
                    </button>
                  </div>
                )}
              </div>
            )
          }
        </main >

        {/* Create User Modal */}
        <CreateUserModal
          isOpen={showCreateModal}
          onClose={() => setShowCreateModal(false)}
          onCreateUser={handleCreateUser}
          isLoading={isLoadingAction}
          availableRoles={availableRoles}
        />

        {/* Edit User Modal */}
        <EditUserModal
          isOpen={showEditModal}
          onClose={() => setShowEditModal(false)}
          user={selectedUser}
          onUpdateUser={handleEditUser}
          isLoading={isLoadingAction}
          availableRoles={availableRoles}
        />

        {/* Create Role Modal */}
        <CreateRoleModal
          isOpen={showRoleModal}
          onClose={() => setShowRoleModal(false)}
          onCreateRole={handleCreateRole}
          isLoading={isLoadingAction}
          permissions={permissions}
          frontendRoutes={frontendRoutes}
          existingRoles={availableRoles}
        />

        {/* Edit Role Modal */}
        <EditRoleModal
          isOpen={showEditRoleModal}
          onClose={() => {
            setShowEditRoleModal(false);
            setSelectedRoleForEdit(null);
            setEditRoleId(null);
          }}
          role={selectedRoleForEdit}
          onUpdateRole={handleEditRole}
          isLoading={isLoadingAction}
          permissions={permissions}
        />

        {/* Create Permission Modal */}
        < Modal
          isOpen={showPermModal}
          onClose={() => {
            setShowPermModal(false);
            setPermForm({ name: '', description: '' });
          }}
          title="Create New Permission"
        >
          <form onSubmit={handleCreatePermission} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" title="System identifier for this permission. Must be unique. Use colon format (e.g., user:create)">Permission Name</label>
              <input
                type="text"
                value={permForm.name}
                onChange={(e) => setPermForm({ ...permForm, name: e.target.value.trim().toLowerCase() })}
                placeholder="e.g., user:create"
                required
                title="System identifier for this permission. Must be unique. Use colon format (e.g., user:create)."
                aria-describedby="perm-name-help"
                className={`w-full px-3 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-[#D4AF37] bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 ${permForm.name.trim().length === 0
                  ? 'border-gray-200 dark:border-gray-600'
                  : (isValidPermissionName ? 'border-green-500 dark:border-green-400' : 'border-red-500 dark:border-red-400')}`}
              />
              <p id="perm-name-help" className={`text-xs mt-1 ${permForm.name.trim().length === 0 ? 'text-gray-500 dark:text-gray-400' : (isValidPermissionName ? 'text-[#D4AF37] dark:text-[#F5E6BE]' : 'text-red-600 dark:text-red-400')}`}>
                {permForm.name.trim().length === 0
                  ? 'Use colon format resource:action, lowercase, no spaces (e.g., user:create)'
                  : (isValidPermissionName ? 'Looks good!' : (existingPermissionNames.has(permForm.name.trim().toLowerCase()) ? 'Permission already exists.' : 'Invalid format. Use resource:action (e.g., user:create).'))}
              </p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Description</label>
              <textarea
                value={permForm.description}
                onChange={(e) => setPermForm({ ...permForm, description: e.target.value })}
                placeholder="Describe what this permission allows users to do"
                required
                rows={3}
                title="Describe clearly what this permission allows. Example: Grants ability to delete user accounts."
                aria-describedby="perm-desc-help"
                className={`w-full px-3 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-[#D4AF37] bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 resize-none ${permForm.description.trim().length === 0
                  ? 'border-gray-200 dark:border-gray-600'
                  : (isValidPermissionDescription ? 'border-green-500 dark:border-green-400' : 'border-red-500 dark:border-red-400')}`}
              />
              <p id="perm-desc-help" className={`text-xs mt-1 ${permForm.description.trim().length === 0 ? 'text-gray-500 dark:text-gray-400' : (isValidPermissionDescription ? 'text-[#D4AF37] dark:text-[#F5E6BE]' : 'text-red-600 dark:text-red-400')}`}>
                {permForm.description.trim().length === 0 ? 'Provide at least 10 characters.' : (isValidPermissionDescription ? 'Looks good!' : 'Description must be at least 10 characters.')}
              </p>
            </div>
            <div className="flex flex-col sm:flex-row justify-end gap-3 pt-4">
              <button
                type="button"
                onClick={() => {
                  setShowPermModal(false);
                  setPermForm({ name: '', description: '' });
                }}
                className="w-full sm:w-auto px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="w-full sm:w-auto px-4 py-2 rounded-lg text-white flex items-center gap-2 justify-center bg-[#D4AF37] hover:bg-[#BF9B63]"
              >
                Create Permission
              </button>
            </div>
          </form>
        </Modal >

        {/* Edit Permission Modal */}
        < Modal
          isOpen={showEditPermModal}
          onClose={() => {
            setShowEditPermModal(false);
            setEditPermId(null);
            setPermForm({ name: '', description: '' });
          }}
          title="Edit Permission"
        >
          <form onSubmit={handleEditPermission} className="space-y-4">
            <div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-1">Edit Permission</h2>
              <p className="text-gray-500 dark:text-gray-300 mb-4">Update permission information and description.</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" title="System identifier for this permission. Must be unique. Use colon format (e.g., user:create)">Permission Name</label>
              <input
                type="text"
                value={permForm.name}
                onChange={(e) => setPermForm({ ...permForm, name: e.target.value.trim().toLowerCase() })}
                placeholder="e.g., user:create"
                required
                title="System identifier for this permission. Must be unique. Use colon format (e.g., user:create)."
                className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
              />
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Use colon format resource:action, lowercase, no spaces (e.g., user:create)</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Description</label>
              <textarea
                value={permForm.description}
                onChange={(e) => setPermForm({ ...permForm, description: e.target.value })}
                placeholder="Describe what this permission allows users to do"
                required
                rows={3}
                title="Describe clearly what this permission allows. Example: Grants ability to delete user accounts."
                className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] resize-none"
              />
            </div>
            <div className="flex flex-col sm:flex-row justify-end gap-3 pt-4">
              <button
                type="button"
                onClick={() => {
                  setShowEditPermModal(false);
                  setEditPermId(null);
                  setPermForm({ name: '', description: '' });
                }}
                className="w-full sm:w-auto px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={!isCreatePermissionValid}
                className={`w-full sm:w-auto px-4 py-2 rounded-lg text-white flex items-center gap-2 justify-center ${!isCreatePermissionValid ? 'bg-gray-400 cursor-not-allowed' : 'bg-[#D4AF37] hover:bg-[#BF9B63]'}`}
              >
                <Edit className="w-4 h-4" />
                Update Permission
              </button>
            </div>
          </form>
        </Modal >

        {/* Assign Permission Modal */}
        < Modal
          isOpen={showAssignPermModal}
          onClose={() => {
            setShowAssignPermModal(false);
            setAssignPermId(null);
            setAssignPermRoles([]);
          }}
          title="Assign Permission to Roles"
        >
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              if (!assignPermId) return;
              try {
                // Update each role's permissions set based on selection
                const updatePromises = availableRoles.map(async (role) => {
                  const hasPerm = role.permissions.includes(assignPermId);
                  const shouldHave = assignPermRoles.includes(role.id);
                  if (hasPerm === shouldHave) return null;
                  const newPermissions = shouldHave
                    ? Array.from(new Set([...role.permissions, assignPermId]))
                    : role.permissions.filter((pid) => pid !== assignPermId);

                  const res = await fetch(`/api/v1/roles/${role.id}`, {
                    method: 'PUT',
                    headers: getAuthHeaders(),
                    body: JSON.stringify({
                      name: role.name,
                      description: role.description,
                      permissions: newPermissions,
                    }),
                  });
                  if (!res.ok) throw new Error('Failed to update role');
                  return res;
                });
                await Promise.all(updatePromises);
                await fetchRoles();
                await fetchPermissions();
                showSuccessAlert('Permission assignments updated');
                setShowAssignPermModal(false);
              } catch {
                showErrorAlert('Failed to assign permission');
              }
            }}
            className="space-y-4"
          >
            <div>
              <p className="text-gray-600 dark:text-gray-300 mb-3">Select roles that should include this permission.</p>
              <div className="max-h-64 overflow-auto border border-gray-200 dark:border-gray-700 rounded-md p-2">
                {availableRoles.length === 0 ? (
                  <div className="text-sm text-gray-500 dark:text-gray-400 p-2">No roles available.</div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {availableRoles.map((role) => {
                      const checked = assignPermRoles.includes(role.id);
                      return (
                        <label key={role.id} className="flex items-center gap-2 px-2 py-1.5 rounded hover:bg-gray-50 dark:hover:bg-gray-700/40 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={(e) => {
                              const isChecked = e.target.checked;
                              setAssignPermRoles((prev) =>
                                isChecked ? Array.from(new Set([...prev, role.id])) : prev.filter((id) => id !== role.id)
                              );
                            }}
                            className="h-4 w-4 text-[#D4AF37] focus:ring-[#D4AF37] border-gray-300 dark:border-gray-600 rounded"
                          />
                          <span className="text-sm text-gray-800 dark:text-gray-200">{role.name}</span>
                        </label>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  setShowAssignPermModal(false);
                  setAssignPermId(null);
                  setAssignPermRoles([]);
                }}
                className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-lg text-white bg-[#D4AF37] hover:bg-[#BF9B63]"
              >
                Save Assignments
              </button>
            </div>
          </form>
        </Modal >
      </div >
      {
        showAlert && (
          <Alert
            variant={alertVariant}
            title={alertTitle ?? (alertVariant === 'success' ? 'Success!' : alertVariant === 'error' ? 'Error!' : 'Info')}
            message={alertMessage}
            showLink={false}
          />
        )
      }
      {/* Bulk Actions Confirmation Modal */}
      <Modal
        isOpen={!!bulkConfirmAction}
        onClose={() => isLoadingAction ? undefined : setBulkConfirmAction(null)}
        title="Confirm Bulk Action"
      >
        <p className="text-sm text-gray-700 dark:text-gray-300">
          Are you sure you want to {bulkConfirmAction} {selectedUsers.length} selected user{selectedUsers.length !== 1 ? 's' : ''}?
        </p>
        <div className="flex justify-end gap-3 mt-6">
          <button
            onClick={() => setBulkConfirmAction(null)}
            disabled={isLoadingAction}
            className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
          >
            Cancel
          </button>
          <button
            onClick={async () => {
              if (!bulkConfirmAction) return;
              setIsLoadingAction(true);
              try {
                // Execute action here (API call placeholder)
                setSelectedUsers([]);
                await fetchUsers();
                const pastText = { delete: 'deleted', activate: 'activated', deactivate: 'deactivated' }[bulkConfirmAction];
                showSuccessAlert(`${selectedUsers.length} user(s) ${pastText} successfully`);
              } catch {
                const presentText = { delete: 'delete', activate: 'activate', deactivate: 'deactivate' }[bulkConfirmAction];
                showErrorAlert(`Failed to ${presentText} selected users`);
              } finally {
                setIsLoadingAction(false);
                setBulkConfirmAction(null);
              }
            }}
            disabled={isLoadingAction}
            className="px-4 py-2 rounded-lg text-white bg-[#D4AF37] hover:bg-[#BF9B63] disabled:opacity-50"
          >
            Confirm
          </button>
        </div>
      </Modal>
      {/* Delete Confirmation Modal (Customers style) */}
      <Modal isOpen={!!deleteConfirm} onClose={() => isDeletingUser ? undefined : setDeleteConfirm(null)} title="Delete User">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Delete User</h3>
        <p className="text-gray-900 dark:text-white">Are you sure you want to delete <span className="font-semibold">{deleteConfirm?.name}</span>?</p>
        <p className="text-red-600 dark:text-red-400 font-semibold mt-1">This action cannot be undone.</p>
        <div className="flex justify-end gap-3 mt-6">
          <button
            onClick={() => setDeleteConfirm(null)}
            disabled={isDeletingUser}
            className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
          >
            Cancel
          </button>
          <button
            onClick={async () => {
              if (!deleteConfirm) return;
              setIsDeletingUser(true);
              try {
                await handleDeleteUser(deleteConfirm.id);
                setDeleteConfirm(null);
              } finally {
                setIsDeletingUser(false);
              }
            }}
            disabled={isDeletingUser}
            className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700 disabled:opacity-50"
          >
            {isDeletingUser ? 'Deleting...' : 'Delete'}
          </button>
        </div>
      </Modal>

      {/* Enhanced Routes Tab */}
      {
        activeTab === "routes" && (
          <div className="space-y-8">
            {/* Enhanced Header Section */}
            <div className="relative overflow-hidden bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50 dark:from-gray-800 dark:via-gray-700 dark:to-gray-600 rounded-3xl p-8 border border-emerald-200 dark:border-gray-600 shadow-xl">
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-5">
                <div className="absolute top-0 left-0 w-32 h-32 bg-emerald-500 rounded-full -translate-x-16 -translate-y-16"></div>
                <div className="absolute bottom-0 right-0 w-24 h-24 bg-teal-500 rounded-full translate-x-12 translate-y-12"></div>
                <div className="absolute top-1/2 right-1/4 w-16 h-16 bg-green-500 rounded-full"></div>
              </div>

              <div className="relative z-10">
                <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="p-3 bg-emerald-100 dark:bg-emerald-900/30 rounded-2xl">
                        <Route className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />
                      </div>
                      <div>
                        <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
                          Routes Management
                        </h2>
                        <p className="text-gray-600 dark:text-gray-300 mt-1">
                          Manage frontend routes and their role-based access permissions
                        </p>
                      </div>
                    </div>

                    {/* Stats Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
                      <div className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm rounded-xl p-4 border border-white/20 dark:border-gray-700">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-[#F5E6BE] dark:bg-[#D4AF37]/30 rounded-lg">
                            <Globe className="w-5 h-5 text-[#D4AF37] dark:text-[#F5E6BE]" />
                          </div>
                          <div>
                            <p className="text-sm text-gray-600 dark:text-gray-400">Total Routes</p>
                            <p className="text-2xl font-bold text-gray-900 dark:text-white">{frontendRoutes.length}</p>
                          </div>
                        </div>
                      </div>


                      <div className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm rounded-xl p-4 border border-white/20 dark:border-gray-700">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                            <MapPin className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                          </div>
                          <div>
                            <p className="text-sm text-gray-600 dark:text-gray-400">Mappings</p>
                            <p className="text-2xl font-bold text-gray-900 dark:text-white">{roleRouteMappings.length}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <button
                      onClick={() => setShowCreateRouteModal(true)}
                      className="group flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 text-white rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                    >
                      <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform duration-200" />
                      <span className="font-semibold">New Route</span>
                    </button>
                    <button
                      onClick={() => setShowRouteMappingModal(true)}
                      className="group flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-[#D4AF37] to-[#BF9B63] hover:from-[#BF9B63] hover:to-[#D4AF37] text-white rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                    >
                      <Link className="w-5 h-5 group-hover:scale-110 transition-transform duration-200" />
                      <span className="font-semibold">Assign Routes</span>
                    </button>
                    <button
                      onClick={handleRefresh}
                      className="group flex items-center gap-3 px-6 py-3 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 border border-gray-200 dark:border-gray-600"
                    >
                      <RefreshCw className="w-5 h-5 group-hover:rotate-180 transition-transform duration-500" />
                      <span className="font-semibold">Refresh</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Enhanced Routes Table */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
              {/* Table Header with Search and Filters */}
              <div className="px-6 py-6 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-600">
                <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="p-2 bg-emerald-100 dark:bg-emerald-900/30 rounded-xl">
                      <Globe className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                        Frontend Routes
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300 mt-1">
                        Manage application routes and their access permissions
                      </p>
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 rounded-full text-sm font-semibold">
                      <span>{frontendRoutes.length}</span>
                      <span>routes</span>
                    </div>
                  </div>

                  {/* Search and Filter Controls */}
                  <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <input
                        type="text"
                        placeholder="Search routes..."
                        className="pl-10 pr-4 py-2 w-full sm:w-64 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200"
                      />
                    </div>
                    <button className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-xl text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-200">
                      <Filter className="w-4 h-4" />
                      <span>Filter</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Enhanced Table */}
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-600">
                    <tr>
                      <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 dark:text-gray-300 uppercase tracking-wider">
                        <div className="flex items-center gap-2">
                          <Hash className="w-4 h-4" />
                          Route Name
                        </div>
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 dark:text-gray-300 uppercase tracking-wider">
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4" />
                          Path
                        </div>
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 dark:text-gray-300 uppercase tracking-wider">
                        <div className="flex items-center gap-2">
                          <FileText className="w-4 h-4" />
                          Description
                        </div>
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 dark:text-gray-300 uppercase tracking-wider">
                        <div className="flex items-center gap-2">
                          <Settings className="w-4 h-4" />
                          Actions
                        </div>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                    {frontendRoutes.map((route) => (
                      <tr key={route.id} className="group hover:bg-gradient-to-r hover:from-emerald-50 hover:to-green-50 dark:hover:from-gray-700 dark:hover:to-gray-600 transition-all duration-200">
                        <td className="px-6 py-5">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-green-500 rounded-lg flex items-center justify-center text-white font-bold text-sm">
                              {route.route_name.charAt(0).toUpperCase()}
                            </div>
                            <div>
                              <div className="text-sm font-semibold text-gray-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-300 transition-colors">
                                {route.route_name}
                              </div>
                              <div className="text-xs text-gray-500 dark:text-gray-400">
                                ID: {route.id.slice(0, 8)}...
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-5">
                          <div className="flex items-center gap-2">
                            <code className="text-sm bg-gray-100 dark:bg-gray-700 px-3 py-1.5 rounded-lg text-gray-800 dark:text-gray-200 font-mono border border-gray-200 dark:border-gray-600">
                              {route.path}
                            </code>
                            <button className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 p-1 hover:bg-gray-200 dark:hover:bg-gray-600 rounded">
                              <Copy className="w-3 h-3 text-gray-400" />
                            </button>
                          </div>
                        </td>
                        <td className="px-6 py-5">
                          <div className="max-w-xs">
                            <div className="text-sm text-gray-600 dark:text-gray-300 line-clamp-2">
                              {route.description}
                            </div>
                            {route.description.length > 50 && (
                              <button className="text-xs text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 mt-1">
                                Read more
                              </button>
                            )}
                          </div>
                        </td>
                        <td className="px-6 py-5">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => {
                                setEditRouteId(route.id);
                                setRouteForm({
                                  route_name: route.route_name,
                                  path: route.path,
                                  description: route.description
                                });
                                setShowEditRouteModal(true);
                              }}
                              className="group/btn p-2 text-[#D4AF37] hover:text-[#BF9B63] dark:text-[#F5E6BE] dark:hover:text-[#D4AF37] hover:bg-[#F5E6BE]/50 dark:hover:bg-[#D4AF37]/20 rounded-lg transition-all duration-200"
                              title="Edit Route"
                            >
                              <Edit className="w-4 h-4 group-hover/btn:scale-110 transition-transform duration-200" />
                            </button>
                            <button
                              onClick={() => setRouteDeleteConfirm({ id: route.id, route_name: route.route_name, path: route.path })}
                              className="group/btn p-2 text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-all duration-200"
                              title="Delete Route"
                            >
                              <Trash2 className="w-4 h-4 group-hover/btn:scale-110 transition-transform duration-200" />
                            </button>
                            <button
                              onClick={() => {
                                setSelectedRouteDetails(route);
                                setShowRouteDetailsModal(true);
                              }}
                              className="group/btn p-2 text-gray-600 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-all duration-200"
                              title="View Details"
                            >
                              <Eye className="w-4 h-4 group-hover/btn:scale-110 transition-transform duration-200" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Table Footer */}
              <div className="px-6 py-4 bg-gray-50 dark:bg-gray-700 border-t border-gray-200 dark:border-gray-600">
                <div className="flex items-center justify-between">
                  <div className="text-sm text-gray-500 dark:text-gray-400">
                    Showing {frontendRoutes.length} of {frontendRoutes.length} routes
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="px-3 py-1 text-sm text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-600 transition-all duration-200">
                      Previous
                    </button>
                    <button className="px-3 py-1 text-sm text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-600 transition-all duration-200">
                      Next
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Role-Route Mappings View Button */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
              <div className="px-6 py-6 bg-gradient-to-r from-[#F5E6BE]/50 to-[#F5E6BE]/30 dark:from-gray-700 dark:to-gray-600">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="p-2 bg-[#F5E6BE] dark:bg-[#D4AF37]/30 rounded-xl">
                      <MapPin className="w-6 h-6 text-[#D4AF37] dark:text-[#F5E6BE]" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                        Role-Route Mappings
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300 mt-1">
                        View and manage role-based access to routes
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => setShowViewMappingsModal(true)}
                    className="group flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-[#D4AF37] to-[#BF9B63] hover:from-[#BF9B63] hover:to-[#D4AF37] text-white rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                  >
                    <Eye className="w-5 h-5 group-hover:scale-110 transition-transform duration-200" />
                    <span className="font-semibold">View Mappings</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )
      }

      {/* Enhanced Create Route Modal */}
      <Modal
        isOpen={showCreateRouteModal}
        onClose={() => {
          setShowCreateRouteModal(false);
          setRouteForm({ route_name: '', path: '', description: '' });
        }}
        title=""
      >
        <div className="relative max-w-2xl mx-auto">
          {/* Modal Header */}
          <div className="text-center mb-8">
            <div className="mx-auto w-16 h-16 bg-gradient-to-br from-emerald-500 to-green-500 rounded-2xl flex items-center justify-center mb-4">
              <Route className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Create New Route</h2>
            <p className="text-gray-600 dark:text-gray-300">Add a new frontend route to your application</p>
          </div>

          <form onSubmit={handleCreateRoute} className="space-y-6">
            {/* Route Name Field */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                Route Name <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Hash className="h-4 w-4 text-gray-400" />
                </div>
                <input
                  type="text"
                  value={routeForm.route_name}
                  onChange={(e) => setRouteForm({ ...routeForm, route_name: e.target.value })}
                  placeholder="e.g., dashboard, user-profile, settings"
                  required
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200 placeholder-gray-400"
                />
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400">A unique identifier for this route</p>
            </div>

            {/* Path Field */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                Route Path <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <MapPin className="h-4 w-4 text-gray-400" />
                </div>
                <input
                  type="text"
                  value={routeForm.path}
                  onChange={(e) => setRouteForm({ ...routeForm, path: e.target.value })}
                  placeholder="e.g., /dashboard, /user/profile, /admin/settings"
                  required
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200 placeholder-gray-400"
                />
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400">The URL path for this route (must start with /)</p>
            </div>

            {/* Description Field */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                Description <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <div className="absolute top-3 left-3">
                  <FileText className="h-4 w-4 text-gray-400" />
                </div>
                <textarea
                  value={routeForm.description}
                  onChange={(e) => setRouteForm({ ...routeForm, description: e.target.value })}
                  placeholder="Describe what this route is for and its purpose..."
                  required
                  rows={4}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200 resize-none placeholder-gray-400"
                />
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400">Provide a clear description of this route&apos;s purpose</p>
            </div>



            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-6 border-t border-gray-200 dark:border-gray-600">
              <button
                type="button"
                onClick={() => {
                  setShowCreateRouteModal(false);
                  setRouteForm({ route_name: '', path: '', description: '' });
                }}
                className="w-full sm:w-auto px-6 py-3 rounded-xl border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-200 font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isLoadingAction}
                className="w-full sm:w-auto px-6 py-3 rounded-xl text-white flex items-center gap-2 justify-center bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 font-semibold shadow-lg hover:shadow-xl"
              >
                {isLoadingAction ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Creating...
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4" />
                    Create Route
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </Modal>

      {/* Enhanced Edit Route Modal */}
      <Modal
        isOpen={showEditRouteModal}
        onClose={() => {
          setShowEditRouteModal(false);
          setEditRouteId(null);
          setRouteForm({ route_name: '', path: '', description: '' });
        }}
        title=""
      >
        <div className="relative max-w-2xl mx-auto">
          {/* Modal Header */}
          <div className="text-center mb-8">
            <div className="mx-auto w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-2xl flex items-center justify-center mb-4">
              <Edit className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Edit Route</h2>
            <p className="text-gray-600 dark:text-gray-300">Update the route configuration and settings</p>
          </div>

          <form onSubmit={handleEditRoute} className="space-y-6">
            {/* Route Name Field */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                Route Name <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Hash className="h-4 w-4 text-gray-400" />
                </div>
                <input
                  type="text"
                  value={routeForm.route_name}
                  onChange={(e) => setRouteForm({ ...routeForm, route_name: e.target.value })}
                  placeholder="e.g., dashboard, user-profile, settings"
                  required
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent transition-all duration-200 placeholder-gray-400"
                />
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400">A unique identifier for this route</p>
            </div>

            {/* Path Field */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                Route Path <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <MapPin className="h-4 w-4 text-gray-400" />
                </div>
                <input
                  type="text"
                  value={routeForm.path}
                  onChange={(e) => setRouteForm({ ...routeForm, path: e.target.value })}
                  placeholder="e.g., /dashboard, /user/profile, /admin/settings"
                  required
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent transition-all duration-200 placeholder-gray-400"
                />
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400">The URL path for this route (must start with /)</p>
            </div>

            {/* Description Field */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                Description <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <div className="absolute top-3 left-3">
                  <FileText className="h-4 w-4 text-gray-400" />
                </div>
                <textarea
                  value={routeForm.description}
                  onChange={(e) => setRouteForm({ ...routeForm, description: e.target.value })}
                  placeholder="Describe what this route is for and its purpose..."
                  required
                  rows={4}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent transition-all duration-200 resize-none placeholder-gray-400"
                />
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400">Provide a clear description of this route&apos;s purpose</p>
            </div>



            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-6 border-t border-gray-200 dark:border-gray-600">
              <button
                type="button"
                onClick={() => {
                  setShowEditRouteModal(false);
                  setEditRouteId(null);
                  setRouteForm({ route_name: '', path: '', description: '' });
                }}
                className="w-full sm:w-auto px-6 py-3 rounded-xl border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-200 font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isLoadingAction}
                className="w-full sm:w-auto px-6 py-3 rounded-xl text-white flex items-center gap-2 justify-center bg-gradient-to-r from-[#D4AF37] to-[#BF9B63] hover:from-[#BF9B63] hover:to-[#D4AF37] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 font-semibold shadow-lg hover:shadow-xl"
              >
                {isLoadingAction ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Updating...
                  </>
                ) : (
                  <>
                    <Edit className="w-4 h-4" />
                    Update Route
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </Modal>

      {/* Enhanced Route Mapping Modal */}
      <Modal
        isOpen={showRouteMappingModal}
        onClose={() => {
          setShowRouteMappingModal(false);
          setRouteMappingForm({ role_name: '', route_path: '' });
        }}
        title=""
      >
        <div className="relative max-w-2xl mx-auto">
          {/* Modal Header */}
          <div className="text-center mb-8">
            <div className="mx-auto w-16 h-16 bg-gradient-to-br from-purple-500 to-indigo-500 rounded-2xl flex items-center justify-center mb-4">
              <Link className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Assign Route to Role</h2>
            <p className="text-gray-600 dark:text-gray-300">Configure which roles can access specific routes</p>
          </div>

          <form onSubmit={handleCreateRouteMapping} className="space-y-6">
            {/* Role Selection */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                Select Role <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Users className="h-4 w-4 text-gray-400" />
                </div>
                <select
                  value={routeMappingForm.role_name}
                  onChange={(e) => setRouteMappingForm({ ...routeMappingForm, role_name: e.target.value })}
                  required
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 appearance-none"
                >
                  <option value="">Choose a role...</option>
                  {availableRoles.map((role) => (
                    <option key={role.id} value={role.name}>
                      {role.name}
                    </option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                  <ChevronDown className="h-4 w-4 text-gray-400" />
                </div>
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400">Select the role that will have access to the route</p>
            </div>

            {/* Route Selection */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                Select Route <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <MapPin className="h-4 w-4 text-gray-400" />
                </div>
                <select
                  value={routeMappingForm.route_path}
                  onChange={(e) => setRouteMappingForm({ ...routeMappingForm, route_path: e.target.value })}
                  required
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 appearance-none"
                >
                  <option value="">Choose a route...</option>
                  {frontendRoutes.map((route) => (
                    <option key={route.id} value={route.path}>
                      {route.path} - {route.route_name}
                    </option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                  <ChevronDown className="h-4 w-4 text-gray-400" />
                </div>
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400">Select the route to assign to the role</p>
            </div>


            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-6 border-t border-gray-200 dark:border-gray-600">
              <button
                type="button"
                onClick={() => {
                  setShowRouteMappingModal(false);
                  setRouteMappingForm({ role_name: '', route_path: '' });
                }}
                className="w-full sm:w-auto px-6 py-3 rounded-xl border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-200 font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isLoadingAction}
                className="w-full sm:w-auto px-6 py-3 rounded-xl text-white flex items-center gap-2 justify-center bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 font-semibold shadow-lg hover:shadow-xl"
              >
                {isLoadingAction ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Assigning...
                  </>
                ) : (
                  <>
                    <Link className="w-4 h-4" />
                    Assign Route
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </Modal>

      {/* Delete Permission Confirmation Modal (Customers style) */}
      <Modal isOpen={!!permDeleteConfirm} onClose={() => setPermDeleteConfirm(null)} title="Delete Permission">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Delete Permission</h3>
        <p>Are you sure you want to delete <span className="font-semibold">{permDeleteConfirm?.name}</span>?</p>
        <p className="text-red-600 dark:text-red-400 font-semibold mt-1">This action cannot be undone.</p>
        <div className="flex justify-end gap-3 mt-6">
          <button
            onClick={() => setPermDeleteConfirm(null)}
            className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
          >
            Cancel
          </button>
          <button
            onClick={async () => {
              if (!permDeleteConfirm) return;
              await handleDeletePermission(permDeleteConfirm.id);
              setPermDeleteConfirm(null);
            }}
            className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700"
          >
            Delete
          </button>
        </div>
      </Modal>

      {/* Delete Role Confirmation Modal (Customers style) */}
      <Modal isOpen={!!roleDeleteConfirm} onClose={() => setRoleDeleteConfirm(null)} title="Delete Role">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Delete Role</h3>
        <p className="text-gray-900 dark:text-white">Are you sure you want to delete <span className="font-semibold">{roleDeleteConfirm?.name}</span>?</p>
        <p className="text-red-600 dark:text-red-400 font-semibold mt-1">This action cannot be undone.</p>
        <div className="flex justify-end gap-3 mt-6">
          <button
            onClick={() => setRoleDeleteConfirm(null)}
            className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
          >
            Cancel
          </button>
          <button
            onClick={async () => {
              if (!roleDeleteConfirm) return;
              await handleDeleteRole(roleDeleteConfirm.id);
              setRoleDeleteConfirm(null);
            }}
            className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700"
          >
            Delete
          </button>
        </div>
      </Modal>

      {/* Add Routes to Role Modal */}
      {
        showAddRoutesModal && selectedRoleForRoutes && (
          <Modal
            isOpen={showAddRoutesModal}
            onClose={() => {
              setShowAddRoutesModal(false);
              setSelectedRoleForRoutes(null);
              setSelectedRoutesToAdd([]);
            }}
            title={`Add Routes to ${selectedRoleForRoutes.name}`}
          >
            <div className="space-y-4">
              <p className="text-gray-600 dark:text-gray-400">
                Select routes to add to the <strong>{selectedRoleForRoutes.name}</strong> role:
              </p>

              <div className="max-h-96 overflow-y-auto border border-gray-200 dark:border-gray-700 rounded-lg">
                {getAvailableRoutesForRole(selectedRoleForRoutes.name).length > 0 ? (
                  <div className="space-y-2 p-4">
                    {getAvailableRoutesForRole(selectedRoleForRoutes.name).map((routePath) => {
                      const route = frontendRoutes.find(r => r.path === routePath);
                      if (!route) return null;

                      return (
                        <label key={routePath} className="flex items-center space-x-3 p-3 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg cursor-pointer">
                          <input
                            type="checkbox"
                            checked={selectedRoutesToAdd.includes(routePath)}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setSelectedRoutesToAdd([...selectedRoutesToAdd, routePath]);
                              } else {
                                setSelectedRoutesToAdd(selectedRoutesToAdd.filter(path => path !== routePath));
                              }
                            }}
                            className="h-4 w-4 text-[#D4AF37] focus:ring-[#D4AF37] border-gray-300 rounded"
                          />
                          <div className="flex-1">
                            <div className="text-sm font-medium text-gray-900 dark:text-white">
                              {route.route_name}
                            </div>
                            <div className="text-xs text-gray-500 dark:text-gray-400">
                              {routePath}
                            </div>
                            <div className="text-xs text-gray-500 dark:text-gray-400">
                              {route.description}
                            </div>
                          </div>
                        </label>
                      );
                    })}
                  </div>
                ) : (
                  <div className="p-8 text-center text-gray-500 dark:text-gray-400">
                    <Route className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>All available routes are already assigned to this role.</p>
                  </div>
                )}
              </div>

              <div className="flex flex-col sm:flex-row justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setShowAddRoutesModal(false);
                    setSelectedRoleForRoutes(null);
                    setSelectedRoutesToAdd([]);
                  }}
                  className="w-full sm:w-auto px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    if (selectedRoutesToAdd.length > 0) {
                      await handleAddRoutesToRole(selectedRoleForRoutes.name, selectedRoutesToAdd);
                      setShowAddRoutesModal(false);
                      setSelectedRoleForRoutes(null);
                      setSelectedRoutesToAdd([]);
                    }
                  }}
                  disabled={selectedRoutesToAdd.length === 0 || isLoadingAction}
                  className="w-full sm:w-auto px-4 py-2 rounded-lg text-white flex items-center gap-2 justify-center bg-[#D4AF37] hover:bg-[#BF9B63] disabled:opacity-50"
                >
                  <Plus className="w-4 h-4" />
                  Add {selectedRoutesToAdd.length} Route{selectedRoutesToAdd.length !== 1 ? 's' : ''}
                </button>
              </div>
            </div>
          </Modal>
        )
      }

      {/* Remove Routes from Role Modal */}
      {
        showRemoveRoutesModal && selectedRoleForRoutes && (
          <Modal
            isOpen={showRemoveRoutesModal}
            onClose={() => {
              setShowRemoveRoutesModal(false);
              setSelectedRoleForRoutes(null);
              setSelectedRoutesToRemove([]);
            }}
            title={`Remove Routes from ${selectedRoleForRoutes.name}`}
          >
            <div className="space-y-4">
              <p className="text-gray-600 dark:text-gray-400">
                Select routes to remove from the <strong>{selectedRoleForRoutes.name}</strong> role:
              </p>

              <div className="max-h-96 overflow-y-auto border border-gray-200 dark:border-gray-700 rounded-lg">
                {getRoutesForRole(selectedRoleForRoutes.name).length > 0 ? (
                  <div className="space-y-2 p-4">
                    {getRoutesForRole(selectedRoleForRoutes.name).map((routePath) => {
                      const route = frontendRoutes.find(r => r.path === routePath);
                      if (!route) return null;

                      return (
                        <label key={routePath} className="flex items-center space-x-3 p-3 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg cursor-pointer">
                          <input
                            type="checkbox"
                            checked={selectedRoutesToRemove.includes(routePath)}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setSelectedRoutesToRemove([...selectedRoutesToRemove, routePath]);
                              } else {
                                setSelectedRoutesToRemove(selectedRoutesToRemove.filter(path => path !== routePath));
                              }
                            }}
                            className="h-4 w-4 text-red-600 focus:ring-red-500 border-gray-300 rounded"
                          />
                          <div className="flex-1">
                            <div className="text-sm font-medium text-gray-900 dark:text-white">
                              {route.route_name}
                            </div>
                            <div className="text-xs text-gray-500 dark:text-gray-400">
                              {routePath}
                            </div>
                            <div className="text-xs text-gray-500 dark:text-gray-400">
                              {route.description}
                            </div>
                          </div>
                        </label>
                      );
                    })}
                  </div>
                ) : (
                  <div className="p-8 text-center text-gray-500 dark:text-gray-400">
                    <Route className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>No routes are currently assigned to this role.</p>
                  </div>
                )}
              </div>

              <div className="flex flex-col sm:flex-row justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setShowRemoveRoutesModal(false);
                    setSelectedRoleForRoutes(null);
                    setSelectedRoutesToRemove([]);
                  }}
                  className="w-full sm:w-auto px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    if (selectedRoutesToRemove.length > 0) {
                      await handleRemoveRoutesFromRole(selectedRoleForRoutes.name, selectedRoutesToRemove);
                      setShowRemoveRoutesModal(false);
                      setSelectedRoleForRoutes(null);
                      setSelectedRoutesToRemove([]);
                    }
                  }}
                  disabled={selectedRoutesToRemove.length === 0 || isLoadingAction}
                  className="w-full sm:w-auto px-4 py-2 rounded-lg text-white flex items-center gap-2 justify-center bg-red-600 hover:bg-red-700 disabled:opacity-50"
                >
                  <Minus className="w-4 h-4" />
                  Remove {selectedRoutesToRemove.length} Route{selectedRoutesToRemove.length !== 1 ? 's' : ''}
                </button>
              </div>
            </div>
          </Modal>
        )
      }

      {/* Delete Route Confirmation Modal */}
      <Modal isOpen={!!routeDeleteConfirm} onClose={() => setRouteDeleteConfirm(null)} title="Delete Route">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Delete Route</h3>
        <p className="text-gray-900 dark:text-white">Are you sure you want to delete the route <span className="font-semibold">&quot;{routeDeleteConfirm?.route_name}&quot;</span>?</p>
        <p className="text-gray-600 dark:text-gray-400 text-sm mt-2">Path: <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded text-sm">{routeDeleteConfirm?.path}</code></p>
        <p className="text-red-600 dark:text-red-400 font-semibold mt-3">This action cannot be undone.</p>
        <div className="flex justify-end gap-3 mt-6">
          <button
            onClick={() => setRouteDeleteConfirm(null)}
            className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
          >
            Cancel
          </button>
          <button
            onClick={async () => {
              if (!routeDeleteConfirm) return;
              await handleDeleteRoute(routeDeleteConfirm.id);
            }}
            className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700"
          >
            Delete Route
          </button>
        </div>
      </Modal>

      {/* Route Details Modal - Compact No-Scroll Layout */}
      <Modal isOpen={showRouteDetailsModal} onClose={() => setShowRouteDetailsModal(false)} title="">
        <div className="relative max-w-[90vw] mx-auto max-h-[90vh] overflow-hidden">
          {/* Modal Header */}
          <div className="text-center mb-4">
            <div className="mx-auto w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center mb-3">
              <Eye className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-1">Route Details</h2>
            <p className="text-sm text-gray-600 dark:text-gray-300">Complete information about this route</p>
          </div>

          {selectedRouteDetails && (
            <div className="space-y-4">
              {/* Compact Horizontal Layout */}
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
                {/* Header Row */}
                <div className="bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-gray-700 dark:to-gray-600 px-4 py-3 border-b border-gray-200 dark:border-gray-600">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-lg flex items-center justify-center text-white font-bold text-sm">
                      {selectedRouteDetails.route_name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                        {selectedRouteDetails.route_name}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-300">Route Information</p>
                    </div>
                  </div>
                </div>

                {/* Compact Details Grid */}
                <div className="p-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {/* Route Name */}
                    <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3">
                      <div className="flex items-center gap-2 mb-2">
                        <Hash className="w-4 h-4 text-[#D4AF37] dark:text-[#F5E6BE]" />
                        <span className="text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wide">Route Name</span>
                      </div>
                      <div className="text-sm font-medium text-gray-900 dark:text-white break-all">
                        {selectedRouteDetails.route_name}
                      </div>
                    </div>

                    {/* Route Path */}
                    <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3">
                      <div className="flex items-center gap-2 mb-2">
                        <MapPin className="w-4 h-4 text-green-600 dark:text-green-400" />
                        <span className="text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wide">Route Path</span>
                      </div>
                      <code className="text-xs bg-gray-100 dark:bg-gray-600 px-2 py-1 rounded text-gray-800 dark:text-gray-200 font-mono break-all block">
                        {selectedRouteDetails.path}
                      </code>
                    </div>

                    {/* Status */}
                    <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3">
                      <div className="flex items-center gap-2 mb-2">
                        <CheckCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                        <span className="text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wide">Status</span>
                      </div>
                      <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300 rounded-full text-xs font-semibold">
                        <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                        Active
                      </span>
                    </div>

                    {/* Route ID */}
                    <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3 md:col-span-2 lg:col-span-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Hash className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                        <span className="text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wide">Route ID</span>
                      </div>
                      <code className="text-xs bg-gray-100 dark:bg-gray-600 px-2 py-1 rounded text-gray-800 dark:text-gray-200 font-mono break-all block">
                        {selectedRouteDetails.id}
                      </code>
                    </div>

                    {/* Description */}
                    <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3 md:col-span-2">
                      <div className="flex items-center gap-2 mb-2">
                        <FileText className="w-4 h-4 text-orange-600 dark:text-orange-400" />
                        <span className="text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wide">Description</span>
                      </div>
                      <div className="text-sm text-gray-700 dark:text-gray-300 break-words">
                        {selectedRouteDetails.description || 'No description provided'}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Compact Actions Footer */}
                <div className="px-4 py-3 bg-gradient-to-r from-[#F5E6BE]/50 to-[#F5E6BE]/30 dark:from-gray-700 dark:to-gray-600 border-t border-gray-200 dark:border-gray-600">
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => {
                        setShowRouteDetailsModal(false);
                        setEditRouteId(selectedRouteDetails.id);
                        setRouteForm({
                          route_name: selectedRouteDetails.route_name,
                          path: selectedRouteDetails.path,
                          description: selectedRouteDetails.description
                        });
                        setShowEditRouteModal(true);
                      }}
                      className="flex items-center gap-2 px-4 py-2 bg-[#D4AF37] hover:bg-[#BF9B63] text-white rounded-lg transition-all duration-200 text-sm font-semibold"
                    >
                      <Edit className="w-3 h-3" />
                      Edit Route
                    </button>
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(selectedRouteDetails.path);
                        showInfoAlert('Route path copied to clipboard!');
                      }}
                      className="flex items-center gap-2 px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition-all duration-200 text-sm font-semibold"
                    >
                      <Copy className="w-3 h-3" />
                      Copy Path
                    </button>
                    <button
                      onClick={() => setShowRouteDetailsModal(false)}
                      className="flex items-center gap-2 px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-all duration-200 text-sm font-semibold"
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </Modal>

      {/* Role-Route Mappings - Professional Clean Design */}
      <Modal isOpen={showViewMappingsModal} onClose={() => setShowViewMappingsModal(false)} title="">
        <div className="relative max-w-5xl mx-auto max-h-[95vh] overflow-hidden">
          {/* Clean Professional Panel */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden h-[90vh] flex flex-col">

            {/* Clean Header */}
            <div className="bg-gray-50 dark:bg-gray-700 px-6 py-4 border-b border-gray-200 dark:border-gray-600 flex-shrink-0">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-[#D4AF37] rounded-lg flex items-center justify-center">
                    <MapPin className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <h1 className="text-xl font-semibold text-gray-900 dark:text-white">Role-Route Mappings</h1>
                    <p className="text-sm text-gray-600 dark:text-gray-300">Manage role-based access to routes</p>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setShowViewMappingsModal(false);
                    setShowRouteMappingModal(true);
                  }}
                  className="flex items-center gap-2 px-4 py-2 bg-[#D4AF37] hover:bg-[#BF9B63] text-white rounded-md transition-colors duration-200 text-sm font-medium"
                >
                  <Plus className="w-4 h-4" />
                  Add New
                </button>
              </div>
            </div>

            {/* Content Area */}
            <div className="flex-1 flex flex-col overflow-hidden">
              {/* Stats Header */}
              <div className="px-6 py-4 bg-white dark:bg-gray-800 border-b border-gray-100 dark:border-gray-700 flex-shrink-0">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Link className="w-4 h-4 text-gray-500" />
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Current Mappings</span>
                  </div>

                  <div className="flex items-center gap-2 px-3 py-1 bg-[#F5E6BE]/50 dark:bg-[#D4AF37]/20 text-[#D4AF37] dark:text-[#F5E6BE] rounded-md text-sm font-medium">
                    <span className="font-semibold">{roleRouteMappings.length}</span>
                    <span>mappings</span>
                  </div>
                </div>
              </div>

              {/* Scrollable Content */}
              <div className="flex-1 overflow-hidden">
                {roleRouteMappings.length === 0 ? (
                  <div className="h-full flex items-center justify-center px-6">
                    <div className="text-center">
                      <div className="w-12 h-12 bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center mx-auto mb-4">
                        <Link className="w-6 h-6 text-gray-400" />
                      </div>
                      <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No Mappings Found</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">No role-route mappings have been created yet.</p>
                      <button
                        onClick={() => {
                          setShowViewMappingsModal(false);
                          setShowRouteMappingModal(true);
                        }}
                        className="flex items-center gap-2 px-4 py-2 bg-[#D4AF37] hover:bg-[#BF9B63] text-white rounded-md transition-colors duration-200 mx-auto text-sm font-medium"
                      >
                        <Plus className="w-4 h-4" />
                        Create First Mapping
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="h-full overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 dark:scrollbar-thumb-gray-600 scrollbar-track-gray-100 dark:scrollbar-track-gray-800">
                    <div className="space-y-0">
                      {roleRouteMappings.map((mapping) => (
                        <div key={mapping.id} className="group px-6 py-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors duration-150 border-b border-gray-100 dark:border-gray-700 last:border-b-0">
                          <div className="flex items-center justify-between">
                            {/* Role Section */}
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 bg-[#D4AF37] rounded-md flex items-center justify-center text-white font-medium text-sm">
                                {mapping.role_name.charAt(0).toUpperCase()}
                              </div>
                              <div>
                                <h3 className="text-sm font-medium text-gray-900 dark:text-white group-hover:text-[#D4AF37] dark:group-hover:text-blue-400 transition-colors">
                                  {mapping.role_name}
                                </h3>
                                <p className="text-xs text-gray-500 dark:text-gray-400 font-mono">
                                  ID: {mapping.id.slice(0, 8)}...
                                </p>
                              </div>
                            </div>

                            {/* Route Section */}
                            <div className="flex items-center gap-2">
                              <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200">
                                {mapping.route_path}
                              </span>
                              <button
                                onClick={() => {
                                  navigator.clipboard.writeText(mapping.route_path);
                                  showInfoAlert('Route path copied to clipboard!');
                                }}
                                className="opacity-0 group-hover:opacity-100 transition-opacity duration-150 p-1 hover:bg-gray-200 dark:hover:bg-gray-600 rounded"
                                title="Copy Path"
                              >
                                <Copy className="w-3 h-3 text-gray-400" />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Footer */}
              {roleRouteMappings.length > 0 && (
                <div className="px-6 py-3 bg-gray-50 dark:bg-gray-700 border-t border-gray-200 dark:border-gray-600 flex-shrink-0">
                  <div className="flex items-center justify-between text-xs text-gray-600 dark:text-gray-400">
                    <span>Showing {roleRouteMappings.length} of {roleRouteMappings.length} mappings</span>
                    <div className="flex items-center gap-2">
                      <button className="px-2 py-1 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 border border-gray-300 dark:border-gray-600 rounded hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors duration-150 text-xs">
                        Previous
                      </button>
                      <button className="px-2 py-1 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 border border-gray-300 dark:border-gray-600 rounded hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors duration-150 text-xs">
                        Next
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </Modal>
    </div >
  )
}

