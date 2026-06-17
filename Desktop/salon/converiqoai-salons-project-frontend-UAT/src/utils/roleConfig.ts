// Role-based routing configuration
export interface RoleConfig {
  id: string;
  name: string;
  description: string;
  defaultRedirect: string;
  allowedRoutes: string[];
  restrictedRoutes: string[];
  color: string;
  textColor: string;
  permissions: string[];
}

export const roleConfigs: Record<string, RoleConfig> = {
  '1': {
    id: '1',
    name: 'Super Admin',
    description: 'Full system access and management capabilities',
    defaultRedirect: '/dashboard',
    allowedRoutes: [
      '/admin/*',
      '/hr/*',
      '/sales/*',
      '/support/*',
      '/it/*',
      '/dashboard',
      '/employee-dashboard',
      '/customer',
      '/employee',
      '/organization',
      '/crm-leads',
      '/crm-settings',
      '/helpdesk-customer-ticket',
      '/helpdesk-employee-ticket',
      '/helpdesk-settings',
      '/Jobs',
      '/integration-center-connectors',
      '/integration-center-directdb',
      '/controls-storage',
      '/controls-users',
      '/controls-system-status',
      '/controls-subscription',
      '/inbox',
      '/Help',
      '/Version'
    ],
    restrictedRoutes: [],
    color: 'bg-red-500',
    textColor: 'text-red-500',
    permissions: ['can_view_users', 'can_edit_leads', 'can_view_reports']
  },
  '2': {
    id: '2',
    name: 'HR Executive',
    description: 'Human resources and employee management',
    defaultRedirect: '/hr/candidates',
    allowedRoutes: [
      '/hr/*',
      '/employee',
      '/employee-dashboard',
      '/Jobs',
      '/dashboard',
      '/inbox',
      '/Help',
      '/Version'
    ],
    restrictedRoutes: [
      '/admin/*',
      '/sales/*',
      '/support/*',
      '/it/*'
    ],
    color: 'bg-blue-500',
    textColor: 'text-blue-500',
    permissions: ['can_view_candidates']
  },
  '3': {
    id: '3',
    name: 'Sales Manager',
    description: 'Sales and customer relationship management',
    defaultRedirect: '/sales/leads',
    allowedRoutes: [
      '/sales/*',
      '/crm-leads',
      '/crm-settings',
      '/customer',
      '/dashboard',
      '/inbox',
      '/Help',
      '/Version'
    ],
    restrictedRoutes: [
      '/admin/*',
      '/hr/*',
      '/support/*',
      '/it/*'
    ],
    color: 'bg-green-500',
    textColor: 'text-green-500',
    permissions: ['can_view_leads', 'can_edit_leads']
  },
  '4': {
    id: '4',
    name: 'Support Agent',
    description: 'Customer support and ticket management',
    defaultRedirect: '/support/tickets',
    allowedRoutes: [
      '/support/*',
      '/helpdesk-customer-ticket',
      '/helpdesk-settings',
      '/dashboard',
      '/inbox',
      '/Help',
      '/Version'
    ],
    restrictedRoutes: [
      '/admin/*',
      '/hr/*',
      '/sales/*',
      '/it/*'
    ],
    color: 'bg-yellow-500',
    textColor: 'text-yellow-500',
    permissions: ['can_view_tickets', 'can_manage_tickets']
  },
  '5': {
    id: '5',
    name: 'IT Admin',
    description: 'System administration and technical support',
    defaultRedirect: '/it/logs',
    allowedRoutes: [
      '/it/*',
      '/controls-system-status',
      '/controls-storage',
      '/employee-dashboard',
      '/dashboard',
      '/inbox',
      '/Help',
      '/Version'
    ],
    restrictedRoutes: [
      '/admin/*',
      '/hr/*',
      '/sales/*',
      '/support/*'
    ],
    color: 'bg-purple-500',
    textColor: 'text-purple-500',
    permissions: ['can_view_logs', 'can_manage_system']
  }
};

// Navigation structure for each role
export const roleNavigation: Record<string, NavSection[]> = {
  "1": [ // Super Admin
    {
      section: "Knowledge Hub",
      type: "section",
      icon: "BoxCubeIcon",
      items: [
        { name: "Customer", path: "/customer", type: "link" },
        { name: "Employee", path: "/employee", type: "link" },
      ],
    },
    {
      section: "CRM",
      type: "section",
      icon: "BoxCubeIcon",
      items: [
        { name: "Leads", path: "/crm-leads", type: "link" },
        { name: "Settings", path: "/crm-settings", type: "link" },
      ],
    },
    {
      section: "Salon Support",
      type: "section",
      icon: "BoxCubeIcon",
      items: [
        { name: "Guest Tickets", path: "/helpdesk-customer-ticket", type: "link" },
        { name: "Staff Tickets", path: "/helpdesk-employee-ticket", type: "link" },
        { name: "Salon Support Settings", path: "/helpdesk-settings", type: "link" },
      ],
    },
    {
      section: "Recruitment Center",
      type: "section",
      icon: "BoxCubeIcon",
      items: [
        { name: "Jobs", path: "/Jobs", type: "link" },
      ],
    },
    {
      section: "Integration Center",
      type: "section",
      icon: "BoxCubeIcon",
      items: [
        { name: "Connectors", path: "/integration-center-connectors", type: "link" },
        { name: "Direct DB", path: "/integration-center-directdb", type: "link" },
      ],
    },
    {
      section: "Controls",
      type: "section",
      icon: "BoxCubeIcon",
      items: [
        { name: "Storage", path: "/controls-storage", type: "link" },
        { name: "Users", path: "/controls-users", type: "link" },
        { name: "System Status", path: "/controls-system-status", type: "link" },
        { name: "Subscription", path: "/controls-subscription", type: "link" },
      ],
    },
  ],
  "2": [ // HR Executive
    {
      section: "HR",
      type: "section",
      icon: "BoxCubeIcon",
      items: [
        { name: "Candidates", path: "/hr/candidates", type: "link" },
        { name: "Employee Management", path: "/employee", type: "link" },
        { name: "Jobs", path: "/Jobs", type: "link" },
      ],
    },
  ],
  "3": [ // Sales Manager
    {
      section: "CRM",
      type: "section",
      icon: "BoxCubeIcon",
      items: [
        { name: "Leads", path: "/sales/leads", type: "link" },
        { name: "CRM Settings", path: "/crm-settings", type: "link" },
        { name: "Customer", path: "/customer", type: "link" },
      ],
    },
  ],
  "4": [ // Support Agent
    {
      section: "Salon Support",
      type: "section",
      icon: "BoxCubeIcon",
      items: [
        { name: "Guest Tickets", path: "/support/tickets", type: "link" },
        { name: "Salon Support Settings", path: "/helpdesk-settings", type: "link" },
      ],
    },
  ],
  "5": [ // IT Admin
    {
      section: "IT",
      type: "section",
      icon: "BoxCubeIcon",
      items: [
        { name: "System Logs", path: "/it/logs", type: "link" },
        { name: "System Status", path: "/controls-system-status", type: "link" },
        { name: "Storage", path: "/controls-storage", type: "link" },
      ],
    },
  ],
};

// Helper functions
export function getRoleConfig(roleId: string): RoleConfig | null {
  return roleConfigs[roleId] || null;
}

export function getRoleName(roleId: string): string {
  return roleConfigs[roleId]?.name || 'Unknown Role';
}

export function hasRouteAccess(roleId: string, path: string): boolean {
  const config = getRoleConfig(roleId);
  if (!config) return false;
  
  // Super admin has access to everything
  if (roleId === '1') return true;
  
  // Check if path is in restricted routes
  if (config.restrictedRoutes.some(route => 
    route.endsWith('/*') ? path.startsWith(route.slice(0, -2)) : path === route
  )) {
    return false;
  }
  
  // Check if path is in allowed routes
  return config.allowedRoutes.some(route => 
    route.endsWith('/*') ? path.startsWith(route.slice(0, -2)) : path === route
  );
}

export function getDefaultRedirect(roleId: string): string {
  return roleConfigs[roleId]?.defaultRedirect || '/dashboard';
}

export function getRoleNavigation(roleId: string): NavSection[] {
  return roleNavigation[roleId] || [];
}

// Type definitions
export interface NavSection {
  section: string;
  type: string;
  icon: string;
  items: Array<{ name: string; path: string; type: string }>;
} 