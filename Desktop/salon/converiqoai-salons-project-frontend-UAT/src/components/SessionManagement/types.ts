// Session Management Types
// Extracted from SessionManagement.tsx for better maintainability

export interface Device {
    device_id: string;
    device_name: string;
    device_type: string;
    status: string;
    last_active: string;
    ip_address: string;
    location: string;
    anomaly_score: number;
    is_trusted: boolean;
    flagged_reasons: string[];
    created_at?: string;
    user_id?: string;
    confidence_score?: number;
    cluster_id?: string;
}

export interface Threat {
    id?: string;
    type?: string;
    severity?: string;
    description?: string;
    [key: string]: unknown;
}

export interface ThreatAnalysis {
    overall_threat_level: string;
    threat_score: number;
    active_threats: Threat[];
    risk_factors: string[];
    recommendations: string[];
}

export interface BiometricDevice {
    type: string;
    registered_at: string;
    last_used?: string;
    use_count: number;
}

export interface SessionMetrics {
    totalSessions: number;
    activeSessions: number;
    securityScore: number;
    suspiciousActivity: boolean;
    deviceBreakdown: Record<string, number>;
    uniqueLocations: number;
    threatLevel: string;
}

// API Response Types
export interface UserStatistics {
    total_users?: number;
    active_users?: number;
    inactive_users?: number;
    active_user_percentage?: number;
}

export interface SessionStatistics {
    total_sessions?: number;
    average_duration?: number;
    average_duration_formatted?: string;
}

export interface DeviceStatistics {
    [deviceType: string]: number;
}

export interface LoginTimeDistribution {
    morning?: number;
    afternoon?: number;
    evening?: number;
    night?: number;
}

export interface AnalyticsSessionsData {
    user_statistics?: UserStatistics;
    session_statistics?: SessionStatistics;
    device_statistics?: DeviceStatistics;
    login_time_distribution?: LoginTimeDistribution;
    timestamp?: string;
}

export interface UsersSessionsSummary {
    total_users?: number;
    total_active_sessions?: number;
    total_inactive_sessions?: number;
    total_terminated_sessions?: number;
    global_sessions?: {
        active?: number;
        inactive?: number;
        terminated?: number;
        total?: number;
    };
}

export interface UsersSessionsUser {
    user_id?: string;
    email?: string;
    full_name?: string;
    user_role?: string;
    last_login?: string;
    account_status?: string;
    sessions?: {
        active?: unknown[];
        inactive?: unknown[];
        terminated?: unknown[];
        counts?: {
            active?: number;
            inactive?: number;
            terminated?: number;
            total?: number;
        };
    };
}

export interface UsersSessionsData {
    users?: UsersSessionsUser[];
    summary?: UsersSessionsSummary;
}

export interface SessionData {
    session_id?: string;
    user_id?: string;
    email?: string;
    device_type?: string;
    device_name?: string;
    access_token?: string;
    refresh_token?: string;
    csrf_token?: string;
    expires_at?: string;
    created_at?: string;
    last_active?: string;
    status?: string;
    login_time?: string;
    logout_time?: string | null;
    ip_address?: string;
    user_agent?: string;
    is_expired?: boolean;
    is_active?: boolean;
    role_ids?: string[];
}

export interface SessionStatusData {
    session_id?: string;
    user_email?: string;
    total_active_sessions?: number;
    session_data?: SessionData;
}

export interface UserLoginDetails {
    user?: {
        user_id?: string;
        email?: string;
        full_name?: string;
        user_role?: string;
        sessions?: {
            user_sessions?: Array<{
                is_active?: boolean;
                [key: string]: unknown;
            }>;
            total_device_sessions?: number;
            [key: string]: unknown;
        };
        [key: string]: unknown;
    };
    timestamp?: string;
    [key: string]: unknown;
}

export interface ThreatAlert {
    id?: string;
    priority?: 'HIGH' | 'MEDIUM' | 'LOW';
    type?: string;
    timestamp?: string;
    session_id?: string;
    user_id?: string;
    risk_score?: number;
    threat_level?: 'critical' | 'high' | 'medium' | 'low';
    anomalies?: string[];
    recommendations?: string[];
    [key: string]: unknown;
}

export interface MLModelInfo {
    trained?: boolean;
    type?: string;
    error?: string;
    [key: string]: unknown;
}

export interface MLModelStatus {
    models?: Record<string, MLModelInfo>;
    [key: string]: unknown;
}

export interface PerformanceMetrics {
    total_analyses?: number;
    threats_detected?: number;
    sessions_terminated?: number;
    processing_time_avg?: number;
    [key: string]: unknown;
}

export interface ActiveSession {
    session_id?: string;
    user_id?: string;
    email?: string;
    user_role?: string;
    device_type?: string;
    device_name?: string;
    ip_address?: string;
    login_time?: string;
    last_active?: string;
    is_active?: boolean;
    status?: string;
    [key: string]: unknown;
}

// Default values
export const DEFAULT_SESSION_METRICS: SessionMetrics = {
    totalSessions: 0,
    activeSessions: 0,
    securityScore: 85,
    suspiciousActivity: false,
    deviceBreakdown: {},
    uniqueLocations: 0,
    threatLevel: 'low'
};

export type ConnectionStatus = 'connecting' | 'connected' | 'disconnected';
export type ActiveTabType = 'overview';
