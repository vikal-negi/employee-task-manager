// Session Management API Hooks
// Extracted from SessionManagement.tsx for better maintainability

import { useCallback } from 'react';
import { RBAC_CONFIG, getApiUrl } from '@/utils/config';
import { TOKEN_KEY } from '@/services/api';
import type {
    ActiveSession,
    AnalyticsSessionsData,
    UsersSessionsData,
    SessionStatusData,
    UserLoginDetails,
} from './types';

/**
 * Get authorization headers for API requests
 */
export const getAuthHeaders = (): HeadersInit => ({
    'Authorization': `Bearer ${localStorage.getItem(TOKEN_KEY) || localStorage.getItem('token')}`,
    'Content-Type': 'application/json'
});

/**
 * Custom hook for session-related API calls
 */
export function useSessionApi() {
    // Fetch all active sessions
    const fetchActiveSessions = useCallback(async (): Promise<ActiveSession[]> => {
        try {
            const response = await fetch(getApiUrl(RBAC_CONFIG.API_ENDPOINTS.SESSIONS_ACTIVE), {
                headers: getAuthHeaders()
            });
            if (response.ok) {
                const data = await response.json();
                return data.active_sessions || data.sessions || data || [];
            }
        } catch {
            // Silent fail
        }
        return [];
    }, []);

    // Fetch analytics sessions data
    const fetchAnalyticsSessions = useCallback(async (): Promise<AnalyticsSessionsData | null> => {
        try {
            const response = await fetch(getApiUrl(RBAC_CONFIG.API_ENDPOINTS.ANALYTICS_SESSIONS), {
                headers: getAuthHeaders()
            });
            if (response.ok) {
                return await response.json();
            }
        } catch {
            // Silent fail
        }
        return null;
    }, []);

    // Fetch user login details
    const fetchUserLoginDetails = useCallback(async (userId: string): Promise<UserLoginDetails | null> => {
        if (!userId) return null;
        try {
            const url = getApiUrl(`${RBAC_CONFIG.API_ENDPOINTS.USER_LOGIN_DETAILS}/${userId}/login-details`);
            const response = await fetch(url, {
                headers: getAuthHeaders()
            });
            if (response.ok) {
                return await response.json();
            }
        } catch {
            // Silent fail
        }
        return null;
    }, []);

    // Fetch users login history
    const fetchUsersLoginHistory = useCallback(async (limit = 50): Promise<ActiveSession[]> => {
        try {
            const response = await fetch(getApiUrl(`${RBAC_CONFIG.API_ENDPOINTS.USERS_LOGIN_HISTORY}?limit=${limit}`), {
                headers: getAuthHeaders()
            });
            if (response.ok) {
                const data = await response.json();
                return data.login_history || data || [];
            }
        } catch {
            // Silent fail
        }
        return [];
    }, []);

    // Fetch user activity
    const fetchMyActivity = useCallback(async (): Promise<unknown[]> => {
        try {
            const response = await fetch(getApiUrl(RBAC_CONFIG.API_ENDPOINTS.MY_ACTIVITY), {
                headers: getAuthHeaders()
            });
            if (response.ok) {
                const data = await response.json();
                return data.activities || data || [];
            }
        } catch {
            // Silent fail
        }
        return [];
    }, []);

    // Fetch all sessions overview
    const fetchAllSessions = useCallback(async (): Promise<ActiveSession[]> => {
        try {
            const response = await fetch(getApiUrl(RBAC_CONFIG.API_ENDPOINTS.SESSIONS_ALL), {
                headers: getAuthHeaders()
            });
            if (response.ok) {
                const data = await response.json();
                return data.sessions || data || [];
            }
        } catch {
            // Silent fail
        }
        return [];
    }, []);

    // Fetch session status
    const fetchSessionStatus = useCallback(async (): Promise<SessionStatusData | null> => {
        try {
            const response = await fetch(getApiUrl(RBAC_CONFIG.API_ENDPOINTS.SESSION_STATUS), {
                headers: getAuthHeaders()
            });
            if (response.ok) {
                return await response.json();
            }
        } catch {
            // Silent fail
        }
        return null;
    }, []);

    // Fetch users all login data (comprehensive)
    const fetchUsersAllLoginData = useCallback(async () => {
        try {
            const response = await fetch(getApiUrl(RBAC_CONFIG.API_ENDPOINTS.USERS_ALL_LOGIN_DATA), {
                headers: getAuthHeaders()
            });
            if (response.ok) {
                return await response.json();
            }
        } catch {
            // Silent fail
        }
        return null;
    }, []);

    // Fetch users sessions with detailed breakdown
    const fetchUsersSessions = useCallback(async (): Promise<UsersSessionsData | null> => {
        try {
            const response = await fetch(getApiUrl(RBAC_CONFIG.API_ENDPOINTS.USERS_SESSIONS), {
                headers: getAuthHeaders()
            });
            if (response.ok) {
                return await response.json();
            }
        } catch {
            // Silent fail
        }
        return null;
    }, []);

    // Revoke session
    const revokeSession = useCallback(async (actionData: Record<string, unknown>): Promise<boolean> => {
        try {
            const response = await fetch(getApiUrl(RBAC_CONFIG.API_ENDPOINTS.SESSIONS_REVOKE), {
                method: 'POST',
                headers: getAuthHeaders(),
                body: JSON.stringify(actionData)
            });
            return response.ok;
        } catch {
            return false;
        }
    }, []);

    // Add trusted location
    const addTrustedLocation = useCallback(async (
        name: string,
        latitude: number,
        longitude: number,
        radius: number = 50
    ): Promise<boolean> => {
        try {
            const response = await fetch(getApiUrl(RBAC_CONFIG.API_ENDPOINTS.ADD_TRUSTED_LOCATION), {
                method: 'POST',
                headers: getAuthHeaders(),
                body: JSON.stringify({
                    name,
                    latitude,
                    longitude,
                    radius_km: radius
                })
            });
            return response.ok;
        } catch {
            return false;
        }
    }, []);

    // Check radius access
    const checkRadiusAccess = useCallback(async (
        latitude: number,
        longitude: number
    ): Promise<boolean | null> => {
        try {
            const response = await fetch(getApiUrl(RBAC_CONFIG.API_ENDPOINTS.CHECK_RADIUS_ACCESS), {
                method: 'POST',
                headers: getAuthHeaders(),
                body: JSON.stringify({ latitude, longitude })
            });
            if (response.ok) {
                const data = await response.json();
                return (data as { access_check?: boolean }).access_check ?? null;
            }
        } catch {
            // Silent fail
        }
        return null;
    }, []);

    return {
        fetchActiveSessions,
        fetchAnalyticsSessions,
        fetchUserLoginDetails,
        fetchUsersLoginHistory,
        fetchMyActivity,
        fetchAllSessions,
        fetchSessionStatus,
        fetchUsersAllLoginData,
        fetchUsersSessions,
        revokeSession,
        addTrustedLocation,
        checkRadiusAccess,
    };
}

export default useSessionApi;
