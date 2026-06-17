export interface User {
    id: string
    fullName: string
    full_name?: string
    email: string
    mobile: string
    phone_number?: string
    loginFlag: string
    is_active?: boolean
    status: string
    lastLogin?: string | null
    last_active_at?: string | null
    createdAt: string
    roleIds: string[]
    role_name?: string
    sessionStatus: string
    userRoles?: string
    onlineStatus?: 'online' | 'offline' | 'away'
    emp_id?: string
    employee_id?: string
}

export interface Role {
    id: string
    name: string
    description: string
    permissions: string[]
    user_count: number
}

export interface Permission {
    id: string
    name: string
    description: string
}

export interface FrontendRoute {
    id: string
    route_name: string
    path: string
    description: string
    created_at: string
    updated_at: string
}

export interface RoleRouteMapping {
    id: string
    role_name: string
    route_path: string
    created_at: string
    updated_at: string
}
