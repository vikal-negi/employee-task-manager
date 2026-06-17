"use client";
import React, { useEffect, useRef, useState, useCallback, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useSidebar } from "../context/SidebarContext";
import { useAuth } from "../hooks/useAuth";
import { useTheme } from "../context/ThemeContext";
import { getGlamourColors, GLAMOUR_COLORS } from "../utils/glamourTheme";
// import { getLogoUrl } from "@/utils/s3Config";
import {
  BoxCubeIcon,
  ChevronDownIcon,
  GridIcon,
  HorizontaLDots,
  UserIcon,
  ChatIcon,
  DocsIcon,
  PlugInIcon,
  BellIcon,
  EnvelopeIcon,
  TaskIcon,
  GroupIcon,
  FileIcon,
  FolderIcon,
  PieChartIcon,
  ListIcon,
  TableIcon,
  PageIcon,
  BoltIcon,
  InfoIcon,
  DollarLineIcon,
  CalenderIcon,
  TimeIcon,
} from "../icons";
import Badge from "../components/ui/badge/Badge";
import { RBAC_CONFIG } from "../utils/config";
import AuthService from "../services/AuthService";
import { useApprovalQueueStore } from '@/lib/approvalQueueStore';

type NavItem = {
  name: string;
  icon: React.ReactNode;
  path?: string;
  subItems?: { name: string; path: string; pro?: boolean; new?: boolean; badge?: string }[];
  badge?: { text: string; color?: "primary" | "success" | "error" | "warning" | "info" | "light" | "dark" };
  allowedRoles?: string[]; // Role IDs that can access this item
  requiredPermissions?: string[]; // Permissions required to access this item
};

// Removed unused types

// Icon mapping for dynamic navigation
const iconMap: Record<string, React.ReactNode> = {
  'GridIcon': <GridIcon />,
  'BoxCubeIcon': <BoxCubeIcon />,
  'ChevronDownIcon': <ChevronDownIcon />,
  'HorizontaLDots': <HorizontaLDots />,
  'UserIcon': <UserIcon />,
  'ChatIcon': <ChatIcon />,
  'DocsIcon': <DocsIcon />,
  'PlugInIcon': <PlugInIcon />,
  'BellIcon': <BellIcon />,
  'EnvelopeIcon': <EnvelopeIcon />,
  'TaskIcon': <TaskIcon />,
  'GroupIcon': <GroupIcon />,
  'FileIcon': <FileIcon />,
  'FolderIcon': <FolderIcon />,
  'PieChartIcon': <PieChartIcon />,
  'ListIcon': <ListIcon />,
  'TableIcon': <TableIcon />,
  'PageIcon': <PageIcon />,
  'BoltIcon': <BoltIcon />,
  'InfoIcon': <InfoIcon />,
  'DollarLineIcon': <DollarLineIcon />,
  'CalenderIcon': <CalenderIcon />,
  'TimeIcon': <TimeIcon />,
};

// Route to navigation item mapping - updated to match backend paths exactly
const ESS_DEFAULT_ROUTES: string[] = [];

const routeToNavItem: Record<string, { name: string; icon: string; category: string }> = {
  // Main routes
  '/Version': { name: 'Version', icon: 'BoltIcon', category: 'main' },
  '/Help': { name: 'Help', icon: 'DocsIcon', category: 'main' },

  // Services routes
  '/services': { name: 'Services Overview', icon: 'BoxCubeIcon', category: 'services' },
  '/services/service-categories': { name: 'Service Categories', icon: 'FolderIcon', category: 'services' },
  '/services/service-master': { name: 'Service Master', icon: 'TableIcon', category: 'services' },
  '/services/pricing-rules': { name: 'Pricing Rules', icon: 'DollarLineIcon', category: 'services' },

  // Dashboard routes
  '/dashboard': { name: 'Salon Overview', icon: 'PieChartIcon', category: 'dashboards' },
  '/chat-dashboard': { name: 'Chat Dashboard', icon: 'ChatIcon', category: 'dashboards' },
  '/leads-dashboard': { name: 'Enquiry Analytics', icon: 'ListIcon', category: 'dashboards' },
  '/manage-stylists': { name: 'Manage Stylists', icon: 'UserIcon', category: 'dashboards' },




  // Knowledge Hub routes
  '/organisation': { name: 'Salon Organisation', icon: 'GroupIcon', category: 'knowledge_hub' },
  '/customer': { name: 'Salon Customers', icon: 'UserIcon', category: 'knowledge_hub' },
  '/knowledge-hub/file-management': { name: 'File Management', icon: 'FileIcon', category: 'knowledge_hub' },
  '/knowledge-hub/Upload File': { name: 'Upload File', icon: 'FileIcon', category: 'knowledge_hub' },
  //'/customer-self-service': { name: 'Customer Self-Service', icon: 'UserIcon', category: 'self_service' },


  // Lead Management routes
  '/crm-leads': { name: 'Lead Studio', icon: 'ListIcon', category: 'lead_management' },
  '/crm-settings': { name: 'Settings', icon: 'FileIcon', category: 'lead_management' },

  // Helpdesk routes
  '/helpdesk-customer-ticket': { name: 'Customer Support', icon: 'TaskIcon', category: 'helpdesk' },
  '/helpdesk-ticket': { name: 'All Tickets', icon: 'TaskIcon', category: 'helpdesk' },
  '/helpdesk-settings': { name: 'Settings', icon: 'FileIcon', category: 'helpdesk' },


  // // Recruitment Center routes
  // '/Jobs': { name: 'Applicants', icon: 'UserIcon', category: 'Recruitment_Center' },
  // '/job-listings': { name: 'Job Listings', icon: 'FileIcon', category: 'Recruitment_Center' },
  // '/Job-Setting': { name: 'Job Settings', icon: 'FileIcon', category: 'Recruitment_Center' },
  // '/hr-dashboard': { name: 'Hire Portal', icon: 'PieChartIcon', category: 'Recruitment_Center' },

  // Integration Center routes
  '/integration-center-connectors': { name: 'Connectors', icon: 'PlugInIcon', category: 'integration_center' },
  '/WhatsApp-Integration': { name: 'WhatsApp Integration', icon: 'ChatIcon', category: 'integration_center' },

  // Contacts routes
  //'/contacts': { name: 'Contacts', icon: 'UserIcon', category: 'contacts' },

  // Controls routes
  '/controls-users': { name: 'Manage Users', icon: 'UserIcon', category: 'controls' },
  '/controls-subscription': { name: 'Subscription', icon: 'DollarLineIcon', category: 'controls' },
  '/controls-system-status': { name: 'System Status', icon: 'BoltIcon', category: 'controls' },
  '/controls-dashboard-settings': { name: 'Notification Settings', icon: 'FileIcon', category: 'controls' },
  '/pre-prompt': { name: 'AI Prompt Management', icon: 'BoltIcon', category: 'controls' },
  '/Email-Setting': { name: 'Email Settings', icon: 'EnvelopeIcon', category: 'controls' },
  '/avatars': { name: 'Bot Appearance', icon: 'BoltIcon', category: 'controls' },
  '/landing-page-settings': { name: 'Landing Page Manager', icon: 'BoltIcon', category: 'controls' },
  '/chatbot-settings': { name: 'Chatbot Config', icon: 'BoltIcon', category: 'controls' },

  // Helpdesk / Salon Support routes
  // '/helpdesk-dashboard': { name: 'Support Dashboard', icon: 'PieChartIcon', category: 'helpdesk' },
  // '/helpdesk-ticket': { name: 'Customer Tickets', icon: 'TaskIcon', category: 'helpdesk' },
  // '/helpdesk-employee-ticket': { name: 'Staff Tickets', icon: 'UserIcon', category: 'helpdesk' },
  // '/helpdesk-settings': { name: 'Support Settings', icon: 'BoltIcon', category: 'helpdesk' },

  // // Survey & Feedback routes
  // '/survey-feedback': { name: 'Salon Feedback', icon: 'FileIcon', category: 'survey_feedback' },
  // '/survey-feedback/responses': { name: 'Feedback Responses', icon: 'TableIcon', category: 'survey_feedback' },
  // '/survey-feedback/dashboard': { name: 'Feedback Analytics', icon: 'PieChartIcon', category: 'survey_feedback' },

  // Appointment routes
  '/appointment': { name: 'Salon Bookings', icon: 'CalenderIcon', category: 'appointments' },

  // Admin Approval Center routes
  '/admin-approval-center': { name: 'Admin Approval Center', icon: 'ShieldIcon', category: 'admin_approval_center' },


};

// Category configurations - updated to match backend structure
const getCategoryConfig = (pendingCount: number) => ({
  'main': { name: 'Main', icon: 'GridIcon' },
  'services': { name: 'Services', icon: 'BoxCubeIcon' },
  'dashboards': { name: 'Dashboards', icon: 'PieChartIcon' },
  'Recruitment_Center': { name: 'Recruitment Center', icon: 'UserIcon' },
  'knowledge_hub': { name: 'Knowledge Base', icon: 'DocsIcon' },
  'lead_management': { name: 'Lead Studio', icon: 'ListIcon' },
  'helpdesk': { name: 'Salon Support', icon: 'TaskIcon' },
  'self_service': { name: 'Customer Self-Service', icon: 'UserIcon' },
  'integration_center': { name: 'Integration Center', icon: 'PlugInIcon' },
  'contacts': { name: 'Contacts', icon: 'UserIcon' },
  'controls': { name: 'Controls', icon: 'FileIcon' },
  'survey_feedback': { name: 'Salon Feedback', icon: 'FileIcon' },
  'appointments': { name: 'Salon Bookings', icon: 'CalenderIcon' },
  'ess': { name: 'Staff Self-Service', icon: 'UserIcon' },
  'ess_analytics': { name: 'ESS Analytics', icon: 'PieChartIcon' },
  'ess_approval_flows': { name: 'ESS Approval Flows', icon: 'TaskIcon' },
  'admin_approval_center': {
    name: 'Admin Control Tower',
    icon: 'ShieldIcon',
    badge: pendingCount > 0 ? {
      text: pendingCount.toString(),
      color: pendingCount > 10 ? 'error' : pendingCount > 5 ? 'warning' : 'success'
    } : { text: 'MASTER', color: 'primary' as const }
  },

});

// [STRICT MENUS] Define Verified Menus for Roles
const CUSTOMER_MENU_ITEMS: NavItem[] = [
  { name: 'Dashboard', icon: <GridIcon />, path: '/dashboard', allowedRoles: ['customer'] },
  {
    name: 'My Activities',
    icon: <CalenderIcon />,
    subItems: [
      { name: 'Appointments', path: '/customer-self-service/appointments', pro: false, new: false },
      { name: 'Memberships', path: '/customer-self-service/membership', pro: false, new: false },
      { name: 'Payments', path: '/customer-self-service/payments', pro: false, new: false },
    ]
  },
  { name: 'Book Service', icon: <BoxCubeIcon />, path: '/customer-self-service/appointments', allowedRoles: ['customer'] },
  { name: 'Style Profile', icon: <UserIcon />, path: '/customer-self-service/patch-test', allowedRoles: ['customer'] },
  { name: 'Support', icon: <TaskIcon />, path: '/customer-self-service/complaints', allowedRoles: ['customer'] },
];

const EMPLOYEE_MENU_ITEMS: NavItem[] = [
  { name: 'My Dashboard', icon: <GridIcon />, path: '/ess-portal', allowedRoles: ['employee'] },
  {
    name: 'My Work',
    icon: <CalenderIcon />,
    subItems: [
      { name: 'Today\'s Schedule', path: '/ess-portal/my-day', pro: false, new: false },
      { name: 'My Appointments', path: '/ess-portal/my-appointments', pro: false, new: false },
    ]
  },
  {
    name: 'Finance',
    icon: <DollarLineIcon />,
    subItems: [
      { name: 'Earnings & Tips', path: '/ess-portal/earnings', pro: false, new: false },
      { name: 'Payslips', path: '/ess-portal/payslips', pro: false, new: false },
      { name: 'Expenses', path: '/ess-portal/expenses', pro: false, new: false },
    ]
  },
  {
    name: 'HR & Leaves',
    icon: <DocsIcon />,
    subItems: [
      { name: 'Apply Leave', path: '/ess-portal/leave', pro: false, new: false },
      { name: 'Attendance', path: '/ess-portal/attendance', pro: false, new: false },
      { name: 'Profile', path: '/ess-portal/profile-performance', pro: false, new: false },
    ]
  },
  {
    name: 'Help & Support',
    icon: <TaskIcon />,
    subItems: [
      { name: 'My Tickets', path: '/helpdesk-employee-ticket', pro: false, new: false },
      { name: 'Help Center', path: '/ess-portal/help-support', pro: false, new: false },
    ]
  },
];

// Function to find the first submenu with items
const getDefaultOpenSubmenu = (): { type: "main"; index: number } | null => {
  return null;
};

const AppSidebar: React.FC = () => {
  const { theme } = useTheme();
  const themeColors = getGlamourColors(theme);
  const store = useApprovalQueueStore();
  const pendingCount = useMemo(() => {
    return store.requests.filter((req) => req.status === 'Pending').length;
  }, [store.requests]);
  const colors = {
    sidebarBg: themeColors.sidebar,
    accent: GLAMOUR_COLORS.gold, // Active left bar should be gold
    text: themeColors.text,
    textMuted: themeColors.textMuted,
    icon: themeColors.icon,
    iconActive: themeColors.iconActive,
    divider: theme === "dark" ? "rgba(212,175,55,0.28)" : "rgba(200,180,150,0.22)",
    hoverBg: "rgba(212,175,55,0.12)",
  };
  const { isExpanded, isMobileOpen, isHovered, setIsHovered, toggleSidebar } = useSidebar();
  const pathname = usePathname();
  const { user, checkAuth } = useAuth();
  const router = useRouter();
  const [isHydrated, setIsHydrated] = useState(false);
  const [navItems, setNavItems] = useState<NavItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Track hydration state
  useEffect(() => {
    setIsHydrated(true);
  }, []);

  // Transform user routes to navigation items
  const transformUserRoutesToNavItems = useCallback((routes: string[]): NavItem[] => {
    const normalizedSet = new Set(routes);
    normalizedSet.add("/customer-self-service");
    normalizedSet.add("/services");
    normalizedSet.add("/services/service-categories");
    normalizedSet.add("/services/service-master");
    normalizedSet.add("/services/pricing-rules");
    normalizedSet.add("/manage-stylists");
    normalizedSet.add("/simulator");
    ESS_DEFAULT_ROUTES.forEach((path) => normalizedSet.add(path));

    const normalizedRoutes = Array.from(normalizedSet);

    const subItemBadges: Record<string, string> = {
      '/ess-portal/my-appointments': '3',
      '/ess-portal/help-support': '5',
    };
    // Separate main routes from other routes
    const mainRoutes: string[] = [];
    const otherRoutes: string[] = [];

    normalizedRoutes.forEach(routePath => {
      // Routes should already be normalized (/'/' -> '/Home') before reaching here
      const navItem = routeToNavItem[routePath];

      if (navItem) {
        if (navItem.category === 'main') {
          mainRoutes.push(routePath);
        } else {
          otherRoutes.push(routePath);
        }
      }
    });

    // Group other routes by category
    const routesByCategory: Record<string, string[]> = {};
    otherRoutes.forEach(routePath => {
      const navItem = routeToNavItem[routePath];
      if (navItem) {
        if (!routesByCategory[navItem.category]) {
          routesByCategory[navItem.category] = [];
        }
        routesByCategory[navItem.category].push(routePath);
      }
    });

    if (!routesByCategory['ess']) {
      routesByCategory['ess'] = [];
    }
    ESS_DEFAULT_ROUTES.forEach((path) => {
      if (!routesByCategory['ess'].includes(path)) {
        routesByCategory['ess'].push(path);
      }
    });

    // Define category order to ensure proper positioning
    const categoryOrder = [
      // 1. Core Overview & Actions
      'dashboards',
      'admin_approval_center',

      // 2. Front Office Operations
      'appointments',
      'services',
      'lead_management',
      'contacts',

      // 3. HR & Staff Management
      'Recruitment_Center',

      // 4. Customer Support & Engagement
      'helpdesk',
      'knowledge_hub',
      'survey_feedback',
      'self_service',

      // 6. System & Configuration
      'integration_center',
      'controls',
    ];

    const navItems: NavItem[] = [];

    // All other categories with dropdowns in specified order
    categoryOrder.forEach(category => {
      const routePaths = routesByCategory[category];
      if (!routePaths) return;
      const categoryInfo = getCategoryConfig(pendingCount)[category as keyof ReturnType<typeof getCategoryConfig>];
      if (!categoryInfo) return;

      // Category-specific ordering
      if (category === 'Recruitment_Center') {
        const order = ['/hr-dashboard', '/job-listings', '/Jobs', '/Job-Setting'];
        routePaths.sort((a, b) => {
          const ia = order.indexOf(a);
          const ib = order.indexOf(b);
          return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib);
        });
      }

      if (category === 'dashboards') {
        const order = ['/dashboard', '/chat-dashboard', '/leads-dashboard', '/manage-stylists'];
        routePaths.sort((a, b) => {
          const ia = order.indexOf(a);
          const ib = order.indexOf(b);
          return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib);
        });
      }

      if (category === 'knowledge_hub') {
        const order = ['/organisation', '/customer', '/employee', '/knowledge-hub/file-management', '/knowledge-hub/Upload File'];
        routePaths.sort((a, b) => {
          const ia = order.indexOf(a);
          const ib = order.indexOf(b);
          return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib);
        });
      }

      if (category === 'procurement') {
        const order = ['/procurement/vendors', '/procurement/refill', '/procurement/maintenance', '/procurement/purchase-orders', '/procurement/ratings'];
        routePaths.sort((a, b) => {
          const ia = order.indexOf(a);
          const ib = order.indexOf(b);
          return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib);
        });
      }

      if (category === 'survey_feedback') {
        const order = ['/survey-feedback', '/survey-feedback/responses', '/survey-feedback/dashboard'];
        routePaths.sort((a, b) => {
          const ia = order.indexOf(a);
          const ib = order.indexOf(b);
          return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib);
        });
      }

      if (category === 'controls') {
        const order = [
          '/controls-users',
          '/controls-subscription',
          '/Email-Setting',
          '/landing-page-settings',
          '/controls-dashboard-settings',
          '/chatbot-settings',
          '/avatars',
          '/pre-prompt',
          '/controls-system-status'
        ];
        routePaths.sort((a, b) => {
          const ia = order.indexOf(a);
          const ib = order.indexOf(b);
          return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib);
        });
      }

      if (category === 'admin_approval_center') {
        const order = [
          '/admin-approval-center'
        ];
        routePaths.sort((a, b) => {
          const ia = order.indexOf(a);
          const ib = order.indexOf(b);
          return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib);
        });
      }

      if (category === 'community') {
        const order = [
          '/community',
          '/community/feed',
          '/community/forum',
          '/community/tips',
          '/community/moderation'
        ];
        routePaths.sort((a, b) => {
          const ia = order.indexOf(a);
          const ib = order.indexOf(b);
          return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib);
        });
      }

      // Categories that should always show as submenu (even with single route)
      const alwaysSubmenuCategories = ['Recruitment_Center', 'helpdesk', 'survey_feedback', 'admin_approval_center', 'integration_center', 'community', 'procurement'];
      const shouldForceSubmenu = alwaysSubmenuCategories.includes(category);

      if (routePaths.length === 1 && !shouldForceSubmenu) {
        // Single route - create direct link (unless category should always be submenu)
        const routePath = routePaths[0];
        const navItem = routeToNavItem[routePath];
        navItems.push({
          name: navItem.name,
          icon: iconMap[navItem.icon] || <GridIcon />,
          path: routePath,
          allowedRoles: [],
          requiredPermissions: [],
        });
      } else {
        // Multiple routes or forced submenu - create submenu
        const subItems = routePaths.map(routePath => {
          const navItem = routeToNavItem[routePath];
          return {
            name: navItem.name,
            path: routePath,
            pro: false,
            new: false,
            badge: subItemBadges[routePath],
          };
        });

        const navItem: NavItem = {
          name: categoryInfo.name,
          icon: iconMap[categoryInfo.icon] || <GridIcon />,
          subItems,
          allowedRoles: [],
          requiredPermissions: [],
        };

        // Add badge if it exists
        if ('badge' in categoryInfo && categoryInfo.badge) {
          navItem.badge = {
            text: categoryInfo.badge.text,
            color: categoryInfo.badge.color as "primary" | "success" | "error" | "warning" | "info" | "light" | "dark"
          };
        }

        navItems.push(navItem);
      }
    });

    // Add all main routes at the END
    mainRoutes.forEach(routePath => {
      const navItem = routeToNavItem[routePath];
      if (navItem) {
        navItems.push({
          name: navItem.name,
          icon: iconMap[navItem.icon] || <GridIcon />,
          path: routePath,
          allowedRoles: [],
          requiredPermissions: [],
        });
      }
    });

    const essNavIndex = navItems.findIndex(
      (nav) => nav.name === getCategoryConfig(pendingCount)['ess'].name && Array.isArray(nav.subItems),
    );
    if (essNavIndex !== -1 && navItems[essNavIndex].subItems) {
      navItems[essNavIndex].subItems = ESS_DEFAULT_ROUTES.map((path) => {
        const navItem = routeToNavItem[path];
        return {
          name: navItem?.name || path,
          path,
          pro: false,
          new: false,
          badge: subItemBadges[path],
        };
      });
    }

    return navItems;
  }, [pendingCount]); // Include pendingCount since it's used in getCategoryConfig

  // Fallback function to fetch role-based paths
  const fetchRoleBasedPaths = useCallback(async () => {
    // Prevent multiple simultaneous calls
    if (isFetching.current) {
      console.log('AppSidebar: fetchRoleBasedPaths already in progress, skipping...');
      return;
    }

    try {
      const authService = AuthService.getInstance();
      const token = authService.getToken();

      if (!token || (!user?.role_id && !user?.role_name && !(user as any)?.role)) {
        setNavItems([]);
        return;
      }

      console.log('AppSidebar: Fetching role-based paths as fallback...');

      const response = await fetch(`${RBAC_CONFIG.BACKEND_URL}${RBAC_CONFIG.API_ENDPOINTS.USER_PATHS}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        credentials: 'include',
      });

      if (response.ok) {
        const data = await response.json();

        if (data.user_paths?.accessible_paths) {
          let routes = data.user_paths.accessible_paths;

          if (routes.length === 0) {
            console.log('AppSidebar: No accessible paths found in fallback, granting default admin routes');
            // If the backend has no configured routes, give admins the core set
            routes = [
              '/dashboard', '/services', '/services/service-categories', '/services/service-master',
              '/services/pricing-rules', '/appointment', '/crm-leads', '/contacts', '/controls-settings',
              '/chat-dashboard'
            ];
          }

          // [SECURITY FIX] Stop forcing Admin/Employee routes for Customers
          const isCustomer =
            user?.role_name?.toLowerCase() === 'customer' ||
            user?.role_name?.toLowerCase() === 'client' ||
            user?.role_name?.toLowerCase() === 'user';

          if (!isCustomer) {
            // Ensure Recruitment Center routes are always included (add to routes if missing)
            const recruitmentRoutes = ['/Jobs', '/hr-dashboard'];
            const missingRecruitmentRoutes = recruitmentRoutes.filter(route => !routes.includes(route));
            if (missingRecruitmentRoutes.length > 0) {
              routes = [...routes, ...missingRecruitmentRoutes];
              console.log('AppSidebar: Added Recruitment Center routes to role-based paths:', missingRecruitmentRoutes);
            }

            // Ensure Survey & Feedback routes are always included (add to routes if missing)
            const surveyRoutes = ['/survey-feedback', '/survey-feedback/responses', '/survey-feedback/dashboard'];
            const missingSurveyRoutes = surveyRoutes.filter(route => !routes.includes(route));
            if (missingSurveyRoutes.length > 0) {
              routes = [...routes, ...missingSurveyRoutes];
              console.log('AppSidebar: Added Survey & Feedback routes to role-based paths:', missingSurveyRoutes);
            }

            // Ensure Landing Page Controls routes are always included (add to routes if missing)
            const landingPageRoutes = ['/landing-page-settings'];
            const missingLandingPageRoutes = landingPageRoutes.filter(route => !routes.includes(route));
            if (missingLandingPageRoutes.length > 0) {
              routes = [...routes, ...missingLandingPageRoutes];
              console.log('AppSidebar: Added Landing Page Controls routes to role-based paths:', missingLandingPageRoutes);
            }

            // Ensure Chatbot Settings routes are always included (add to routes if missing)
            const chatbotRoutes = ['/chatbot-settings'];
            const missingChatbotRoutes = chatbotRoutes.filter(route => !routes.includes(route));
            if (missingChatbotRoutes.length > 0) {
              routes = [...routes, ...missingChatbotRoutes];
              console.log('AppSidebar: Added Chatbot Settings routes to role-based paths:', missingChatbotRoutes);
            }

            // Ensure Helpdesk routes are always included
            const helpdeskRoutes = [
              '/helpdesk-dashboard',
              '/helpdesk-ticket',
              '/helpdesk-settings'
            ];
            const missingHelpdeskRoutes = helpdeskRoutes.filter(route => !routes.includes(route));
            if (missingHelpdeskRoutes.length > 0) {
              routes = [...routes, ...missingHelpdeskRoutes];
              console.log('AppSidebar: Added Helpdesk routes to role-based paths:', missingHelpdeskRoutes);
            }

            // Ensure Community & Forums routes are always included (add to routes if missing)
            const communityRoutes = [
              '/community',
              '/community/feed',
              '/community/forum',
              '/community/tips',
              '/community/moderation'
            ];
            const missingCommunityRoutes = communityRoutes.filter(route => !routes.includes(route));
            if (missingCommunityRoutes.length > 0) {
              routes = [...routes, ...missingCommunityRoutes];
              console.log('AppSidebar: Added Community & Forums routes to role-based paths:', missingCommunityRoutes);
            }

            // Ensure Vendor & Procurement routes are always included (add to routes if missing)
            const procurementRoutes = [
              '/procurement/vendors',
              '/procurement/refill',
              '/procurement/maintenance',
              '/procurement/purchase-orders',
              '/procurement/ratings'
            ];
            // Ensure Procurement Hub is in dashboards
            const dashboardsRoutes = ['/dashboard', '/chat-dashboard', '/leads-dashboard', '/manage-stylists', '/procurement'];
            const missingDashboardsRoutes = dashboardsRoutes.filter(route => !routes.includes(route));
            if (missingDashboardsRoutes.length > 0) {
              routes = [...routes, ...missingDashboardsRoutes];
              console.log('AppSidebar: Added Dashboard routes to role-based paths:', missingDashboardsRoutes);
            }
            const missingProcurementRoutes = procurementRoutes.filter(route => !routes.includes(route));
            if (missingProcurementRoutes.length > 0) {
              routes = [...routes, ...missingProcurementRoutes];
              console.log('AppSidebar: Added Vendor & Procurement routes to role-based paths:', missingProcurementRoutes);
            }

            // Ensure Core Admin Operations are always included
            const coreAdminRoutes = [
              '/services', '/services/service-categories', '/services/service-master', '/services/pricing-rules',
              '/appointment', '/crm-leads', '/contacts', '/controls-settings', '/crm-settings/#category-4'
            ];
            const missingCoreRoutes = coreAdminRoutes.filter(route => !routes.includes(route));
            if (missingCoreRoutes.length > 0) {
              routes = [...routes, ...missingCoreRoutes];
              console.log('AppSidebar: Added Core Admin routes to role-based paths:', missingCoreRoutes);
            }
          }

          // Normalize '/' to '/Home' when routes come from backend (same as main fetch)
          routes = routes.map((route: string) => (route === '/' ? '/Home' : route));

          const transformedNavItems = transformUserRoutesToNavItems(routes);

          // Cache the result
          routesCache.current = {
            data: transformedNavItems,
            timestamp: Date.now()
          };

          setNavItems(transformedNavItems);
          console.log('AppSidebar: Role-based paths fetched and cached successfully:', routes.length, 'routes');
        } else {
          console.log('AppSidebar: No user_paths found in fallback response');
          setNavItems([]);
        }
      } else {
        console.log('AppSidebar: Fallback API failed with status:', response.status);
        setNavItems([]);
      }
    } catch (error) {
      console.error('AppSidebar: Error fetching role-based paths:', error);
      setNavItems([]);
    }
  }, [user?.role_id, transformUserRoutesToNavItems]); // Include transformUserRoutesToNavItems in dependencies

  // Cache for user routes to prevent repeated API calls
  const routesCache = useRef<{ data: NavItem[]; timestamp: number } | null>(null);
  const isFetching = useRef(false);

  // Fetch user routes from backend
  const fetchUserRoutes = useCallback(async () => {
    // Prevent multiple simultaneous calls
    if (isFetching.current) {
      console.log('AppSidebar: fetchUserRoutes already in progress, skipping...');
      return;
    }

    // Check cache first (cache for 5 minutes)
    const now = Date.now();
    const cacheDuration = 5 * 60 * 1000; // 5 minutes
    if (routesCache.current && (now - routesCache.current.timestamp) < cacheDuration) {
      console.log('AppSidebar: Using cached routes');
      setNavItems(routesCache.current.data);
      setIsLoading(false);
      return;
    }

    isFetching.current = true;

    try {
      // Use AuthService to get token instead of direct localStorage access
      const authService = AuthService.getInstance();
      const token = authService.getToken();

      if (!token) {
        setNavItems([]);
        setIsLoading(false);
        return;
      }

      // [STRICT MENU ENFORCEMENT]
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const userRoleRaw = (user as any)?.role_name || (user as any)?.role || (user as any)?.role_id || '';
      const userRole = userRoleRaw.toLowerCase();

      console.log('[AppSidebar Debug] User Object:', user);
      console.log('[AppSidebar Debug] Detected Role:', userRole);

      if (userRole === 'customer' || userRole === 'client' || userRole === 'user') {
        console.log('AppSidebar: Enforcing Strict CUSTOMER MENU');
        setNavItems(CUSTOMER_MENU_ITEMS);
        setIsLoading(false);
        isFetching.current = false;
        return;
      }

      if (userRole === 'employee' || userRole === 'stylist' || userRole === 'staff' || userRole === 'barber') {
        console.log('AppSidebar: Enforcing Strict EMPLOYEE MENU');
        setNavItems(EMPLOYEE_MENU_ITEMS);
        setIsLoading(false);
        isFetching.current = false;
        return;
      }

      // ONLY ADMINS proceed to fetch dynamic routes
      const response = await fetch(`${RBAC_CONFIG.BACKEND_URL}${RBAC_CONFIG.API_ENDPOINTS.USER_ROUTES}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        credentials: 'include',
      });

      if (response.ok) {
        const data = await response.json();

        // Handle different possible response formats
        let routes: string[] = [];

        if (Array.isArray(data.routes)) {
          if (data.routes.length > 0 && typeof data.routes[0] === 'object') {
            // If routes is an array of objects with path property
            routes = data.routes.map((route: { path?: string; route?: string }) => route.path || route.route).filter((route: string | undefined): route is string => typeof route === 'string');
          } else {
            // If routes is an array of strings (paths)
            routes = data.routes;
          }
        } else if (Array.isArray(data)) {
          // If the entire response is an array
          routes = data.map((route: { path?: string; route?: string }) => route.path || route.route || route).filter((route): route is string => typeof route === 'string');
        }

        // [SECURITY FIX] Stop forcing Admin/Employee routes for Customers
        const isCustomer =
          user?.role_name?.toLowerCase() === 'customer' ||
          user?.role_name?.toLowerCase() === 'client' ||
          user?.role_name?.toLowerCase() === 'user';

        if (!isCustomer) {
          // Ensure Recruitment Center routes are always included (add to routes if missing)
          const recruitmentRoutes = ['/Jobs', '/hr-dashboard'];
          const missingRecruitmentRoutes = recruitmentRoutes.filter(route => !routes.includes(route));
          if (missingRecruitmentRoutes.length > 0) {
            routes = [...routes, ...missingRecruitmentRoutes];
            console.log('AppSidebar: Added Recruitment Center routes to ensure visibility:', missingRecruitmentRoutes);
          }

          // Ensure Survey & Feedback routes are always included (add to routes if missing)
          const surveyRoutes = ['/survey-feedback', '/survey-feedback/responses', '/survey-feedback/dashboard'];
          const missingSurveyRoutes = surveyRoutes.filter(route => !routes.includes(route));
          if (missingSurveyRoutes.length > 0) {
            routes = [...routes, ...missingSurveyRoutes];
            console.log('AppSidebar: Added Survey & Feedback routes to ensure visibility:', missingSurveyRoutes);
          }

          // Ensure ESS Portal routes are always included (add to routes if missing)
          const essRoutes = [
            '/ess-portal',
            '/ess-portal/my-day',
            '/ess-portal/my-appointments',
            '/ess-portal/earnings',
            '/ess-portal/profile-performance',
            '/ess-portal/training',
            '/ess-portal/help-support',
            '/ess-portal/payslips',
            '/ess-portal/leave',
            '/ess-portal/attendance',
            '/ess-portal/expenses',
            '/ess-portal/assets'
          ];
          const missingEssRoutes = essRoutes.filter(route => !routes.includes(route));
          if (missingEssRoutes.length > 0) {
            routes = [...routes, ...missingEssRoutes];
            console.log('AppSidebar: Added ESS Portal routes to ensure visibility:', missingEssRoutes);
          }

          // Ensure ESS Approval Flows routes are always included (add to routes if missing)
          const essApprovalFlowsRoutes = [
            '/ess-approval-flows',
            '/ess-approval-flows/finance',
            '/ess-approval-flows/attendance-details',
            '/ess-approval-flows/leave-settings',
            '/ess-approval-flows/manager-approvals'
          ];
          const missingEssApprovalRoutes = essApprovalFlowsRoutes.filter(route => !routes.includes(route));
          if (missingEssApprovalRoutes.length > 0) {
            routes = [...routes, ...missingEssApprovalRoutes];
            console.log('AppSidebar: Added ESS Approval Flows routes to ensure visibility:', missingEssApprovalRoutes);
          }

          // Ensure Community & Forums routes are always included (add to routes if missing)
          const communityRoutes = [
            '/community',
            '/community/feed',
            '/community/forum',
            '/community/tips',
            '/community/moderation'
          ];
          const missingCommunityRoutes = communityRoutes.filter(route => !routes.includes(route));
          if (missingCommunityRoutes.length > 0) {
            routes = [...routes, ...missingCommunityRoutes];
            console.log('AppSidebar: Added Community & Forums routes to ensure visibility:', missingCommunityRoutes);
          }

          // Ensure Vendor & Procurement routes are always included (add to routes if missing)
          const procurementRoutes = [
            '/procurement/vendors',
            '/procurement/refill',
            '/procurement/maintenance',
            '/procurement/purchase-orders',
            '/procurement/ratings'
          ];
          // Ensure Procurement Hub is in dashboards
          const dashboardsRoutes = ['/dashboard', '/chat-dashboard', '/leads-dashboard', '/manage-stylists', '/procurement'];
          const missingDashboardsRoutes = dashboardsRoutes.filter(route => !routes.includes(route));
          if (missingDashboardsRoutes.length > 0) {
            routes = [...routes, ...missingDashboardsRoutes];
            console.log('AppSidebar: Added Dashboard routes to ensure visibility:', missingDashboardsRoutes);
          }
          const missingProcurementRoutes = procurementRoutes.filter(route => !routes.includes(route));
          if (missingProcurementRoutes.length > 0) {
            routes = [...routes, ...missingProcurementRoutes];
            console.log('AppSidebar: Added Vendor & Procurement routes to ensure visibility:', missingProcurementRoutes);
          }

          // Ensure Core Admin Operations are always included (Services, Appointments, CRM, Contacts) if missing
          const coreAdminRoutes = [
            '/services', '/services/service-categories', '/services/service-master', '/services/pricing-rules',
            '/appointment', '/crm-leads', '/contacts', '/controls-settings'
          ];
          const missingCoreRoutes = coreAdminRoutes.filter(route => !routes.includes(route));
          if (missingCoreRoutes.length > 0) {
            routes = [...routes, ...missingCoreRoutes];
            console.log('AppSidebar: Added Core Admin routes to ensure visibility:', missingCoreRoutes);
          }
        }

        // Normalize '/' to '/dashboard' when routes come from backend
        // This is the proper place to fix the root cause
        routes = routes.map(route => route === '/' ? '/dashboard' : route);

        // If no routes found, try fallback
        if (routes.length === 0) {
          console.log('AppSidebar: No routes found, trying fallback fetch...');
          await fetchRoleBasedPaths();
          return;
        }

        // Transform routes to navigation items
        const transformedNavItems = transformUserRoutesToNavItems(routes);

        // Cache the result
        routesCache.current = {
          data: transformedNavItems,
          timestamp: now
        };

        setNavItems(transformedNavItems);
        console.log('AppSidebar: User routes fetched successfully:', routes.length, 'routes');
      } else {
        console.log('AppSidebar: User routes failed, trying fallback...');
        // Fallback: try to get role-based paths if user routes fail
        await fetchRoleBasedPaths();
      }
    } catch (error) {
      console.error('AppSidebar: Error fetching user routes:', error);
      // Fallback: try to get role-based paths if user routes fail
      await fetchRoleBasedPaths();
    } finally {
      setIsLoading(false);
      isFetching.current = false;
    }
  }, [transformUserRoutesToNavItems, fetchRoleBasedPaths, user?.role_name]); // Include all dependencies

  // Manual system initialization function
  // const initializeSystem = useCallback(async () => {
  //   try {
  //     const authService = AuthService.getInstance();
  //     const token = authService.getToken();

  //     if (!token) {
  //       console.log('AppSidebar: No token available for system initialization');
  //       return;
  //     }

  //     console.log('AppSidebar: Attempting to initialize system...');

  //     const response = await fetch(`${RBAC_CONFIG.BACKEND_URL}${RBAC_CONFIG.API_ENDPOINTS.SYSTEM_INITIALIZE}`, {
  //       method: 'POST',
  //       headers: {
  //         'Authorization': `Bearer ${token}`,
  //         'Content-Type': 'application/json',
  //       },
  //     });

  //     if (response.ok) {
  //       const data = await response.json();
  //       console.log('AppSidebar: System initialized successfully:', data);

  //       // Clear cache and refetch routes
  //       routesCache.current = null;
  //       await fetchUserRoutes();
  //     } else {
  //       console.log('AppSidebar: System initialization failed with status:', response.status);
  //     }
  //   } catch (error) {
  //     console.error('AppSidebar: Error initializing system:', error);
  //   }
  // }, [fetchUserRoutes]);

  // Track if we've already fetched routes for this user
  const hasFetchedRoutes = useRef(false);
  const lastUserId = useRef<string | null>(null);

  // Clear cache when user logs out
  useEffect(() => {
    if (!checkAuth() || !user) {
      const shouldClearNavState =
        routesCache.current !== null ||
        hasFetchedRoutes.current ||
        lastUserId.current !== null ||
        navItems.length > 0;

      if (shouldClearNavState) {
        console.log('AppSidebar: User logged out, clearing cache...');
        routesCache.current = null;
        hasFetchedRoutes.current = false;
        lastUserId.current = null;
        if (navItems.length > 0) {
          setNavItems([]);
        }
      }
    }
  }, [checkAuth, user, navItems.length]);

  // Fetch user routes on mount and when user changes
  useEffect(() => {
    if (isHydrated && checkAuth() && user && (user.role_id || user.role_name || (user as any).role)) {
      // Only fetch if we haven't fetched for this user yet, or if the user has changed
      if (!hasFetchedRoutes.current || lastUserId.current !== user.user_id) {
        hasFetchedRoutes.current = true;
        lastUserId.current = user.user_id;
        fetchUserRoutes();
      } else {
        setIsLoading(false);
      }
    } else if (isHydrated) {
      setIsLoading(false);
    }
  }, [isHydrated, user?.user_id, checkAuth, fetchUserRoutes, user]); // Include user in dependencies

  // Filter navigation items based on user role
  const filterNavItemsByRole = useCallback((items: NavItem[]): NavItem[] => {
    // During SSR or before hydration, show all items to prevent hydration mismatch
    if (!isHydrated) {
      return items;
    }

    if (!checkAuth() || !user) {
      return items; // Show all items if not authenticated (for login page)
    }

    // Since we're using user routes from backend, all items are already filtered
    // Just return the items as they come from the backend
    return items;
  }, [user, checkAuth, isHydrated]);

  // Get filtered navigation items
  const filteredNavItems = filterNavItemsByRole(navItems);
  // Removed unused filteredOthersItems variable



  const isActive = useCallback(
    (path: string) => {
      // Special case for Inbox: consider /inbox and /previous-chat as active
      if (path === "/inbox") {
        return pathname === "/inbox" || pathname === "/previous-chat";
      }
      return path === pathname;
    },
    [pathname]
  );

  // Set default open submenu - this will open the first submenu with items by default
  const [openSubmenu, setOpenSubmenu] = useState<{
    type: "main" | "others";
    index: number;
  } | null>(getDefaultOpenSubmenu());

  const subMenuRefs = useRef<Record<string, HTMLDivElement | null>>({});

  // Auto-expand parent section if child page is active
  useEffect(() => {
    if (!filteredNavItems || filteredNavItems.length === 0) return;

    // Find which submenu contains the active path
    const activeSubmenuIndex = filteredNavItems.findIndex((nav) => {
      if (!nav.subItems || nav.subItems.length === 0) return false;
      return nav.subItems.some((subItem) => isActive(subItem.path));
    });

    // If we found an active submenu, expand it only if state needs to change
    if (activeSubmenuIndex !== -1) {
      setOpenSubmenu((prev) => {
        if (prev?.type === "main" && prev.index === activeSubmenuIndex) {
          return prev;
        }
        return { type: "main", index: activeSubmenuIndex };
      });
    }
  }, [pathname, filteredNavItems, isActive]);

  // Cleanup refs when component unmounts
  useEffect(() => {
    return () => {
      subMenuRefs.current = {};
    };
  }, []);

  const handleSubmenuToggle = useCallback((index: number, menuType: "main" | "others") => {
    setOpenSubmenu((prevOpenSubmenu) => {
      // Only update if the state actually needs to change
      if (
        prevOpenSubmenu &&
        prevOpenSubmenu.type === menuType &&
        prevOpenSubmenu.index === index
      ) {
        return null;
      }
      if (
        !prevOpenSubmenu ||
        prevOpenSubmenu.type !== menuType ||
        prevOpenSubmenu.index !== index
      ) {
        return { type: menuType, index };
      }
      return prevOpenSubmenu;
    });
  }, []);

  // Prefetch helper to improve nav speed
  const prefetchPath = useCallback((path?: string) => {
    if (!path) return;
    try {
      router.prefetch?.(path);
    } catch { }
  }, [router]);

  const renderMenuItems = (
    navItems: NavItem[],
    menuType: "main" | "others"
  ) => (
    <ul className="flex flex-col gap-4 p-0 m-0">
      {navItems.map((nav, index) => (
        <li key={`${menuType}-${nav.name}-${index}`}>
          {nav.subItems && nav.subItems.length > 0 ? (
            <button
              onClick={() => handleSubmenuToggle(index, menuType)}
              className={`menu-item group cursor-pointer relative ${(!isExpanded && !isHovered && !isMobileOpen) ? 'justify-center' : 'justify-start'}`}
              style={{
                background: openSubmenu?.type === menuType && openSubmenu?.index === index ? "rgba(255,255,255,0.04)" : "transparent",
                borderWidth: "1px",
                borderStyle: "solid",
                borderColor: openSubmenu?.type === menuType && openSubmenu?.index === index ? "rgba(255,255,255,0.08)" : "transparent",
                color: openSubmenu?.type === menuType && openSubmenu?.index === index ? colors.text : colors.textMuted,
              }}
              onMouseEnter={(e) => {
                if (!(openSubmenu?.type === menuType && openSubmenu?.index === index)) {
                  e.currentTarget.style.background = colors.hoverBg;
                  e.currentTarget.style.color = colors.text;
                }
              }}
              onMouseLeave={(e) => {
                if (!(openSubmenu?.type === menuType && openSubmenu?.index === index)) {
                  e.currentTarget.style.background = "transparent";
                  e.currentTarget.style.color = colors.textMuted;
                }
              }}
              aria-expanded={openSubmenu?.type === menuType && openSubmenu?.index === index}
              aria-controls={`submenu-${menuType}-${index}`}
            >
              {(openSubmenu?.type === menuType && openSubmenu?.index === index) && (
                <span
                  className="absolute left-0 top-2 bottom-2 w-1 rounded-full"
                  style={{ background: colors.accent }}
                />
              )}
              {(isExpanded || isHovered || isMobileOpen) && (
                <>
                  <div className="flex min-w-0 flex-1 items-center gap-4">
                    <span
                      className="flex h-6 w-6 flex-shrink-0 items-center justify-center"
                      style={{
                        color: openSubmenu?.type === menuType && openSubmenu?.index === index ? colors.iconActive : colors.icon,
                      }}
                    >
                      {nav.icon}
                    </span>
                    <span className="menu-item-text" style={{ color: openSubmenu?.type === menuType && openSubmenu?.index === index ? colors.text : colors.textMuted }}>{nav.name}</span>
                  </div>
                  <div className="ml-auto flex min-w-[20px] items-center justify-end gap-2">
                    {nav.badge && (
                      <Badge
                        variant="light"
                        color={nav.badge.color || "primary"}
                        size="sm"
                      >
                        {nav.badge.text}
                      </Badge>
                    )}
                    <ChevronDownIcon
                      className="w-5 h-5 transition-transform duration-200"
                      style={{
                        color: openSubmenu?.type === menuType && openSubmenu?.index === index ? colors.accent : colors.textMuted,
                        transform: openSubmenu?.type === menuType && openSubmenu?.index === index ? "rotate(180deg)" : "rotate(0deg)",
                      }}
                    />
                  </div>
                </>
              )}
              {(!isExpanded && !isHovered && !isMobileOpen) && (
                <span
                  className="flex h-6 w-6 flex-shrink-0 items-center justify-center"
                  style={{
                    color: openSubmenu?.type === menuType && openSubmenu?.index === index ? colors.iconActive : colors.icon,
                  }}
                >
                  {nav.icon}
                </span>
              )}
            </button>
          ) : (
            nav.path && (
              <Link
                href={nav.path}
                className={`menu-item group relative ${(!isExpanded && !isHovered && !isMobileOpen) ? 'justify-center' : 'justify-start'}`}
                style={{
                  background: nav.path && isActive(nav.path) ? "rgba(255,255,255,0.04)" : "transparent",
                  borderWidth: "1px",
                  borderStyle: "solid",
                  borderColor: nav.path && isActive(nav.path) ? "rgba(255,255,255,0.08)" : "transparent",
                  color: nav.path && isActive(nav.path) ? colors.text : colors.textMuted,
                }}
                onMouseEnter={(e) => {
                  if (nav.path && !isActive(nav.path)) {
                    e.currentTarget.style.background = colors.hoverBg;
                    e.currentTarget.style.color = colors.text;
                  }
                  if (nav.path) {
                    prefetchPath(nav.path);
                  }
                }}
                onMouseLeave={(e) => {
                  if (nav.path && !isActive(nav.path)) {
                    e.currentTarget.style.background = "transparent";
                    e.currentTarget.style.color = colors.textMuted;
                  }
                }}
                prefetch
              >
                {nav.path && isActive(nav.path) && (
                  <span
                    className="absolute left-0 top-2 bottom-2 w-1 rounded-full"
                    style={{ background: colors.accent }}
                  />
                )}
                {(isExpanded || isHovered || isMobileOpen) && (
                  <>
                    <div className="flex min-w-0 flex-1 items-center gap-4">
                      <span
                        className="flex h-6 w-6 flex-shrink-0 items-center justify-center"
                        style={{
                          color: nav.path && isActive(nav.path) ? colors.iconActive : colors.icon,
                        }}
                      >
                        {nav.icon}
                      </span>
                      <span className="menu-item-text" style={{ color: nav.path && isActive(nav.path) ? colors.text : colors.textMuted }}>{nav.name}</span>
                    </div>
                    <div className="ml-auto flex min-w-[20px] items-center justify-end gap-2">
                      {nav.badge && (
                        <Badge
                          variant="light"
                          color={nav.badge.color || "primary"}
                          size="sm"
                        >
                          {nav.badge.text}
                        </Badge>
                      )}
                    </div>
                  </>
                )}
                {(!isExpanded && !isHovered && !isMobileOpen) && (
                  <span
                    className="flex h-6 w-6 flex-shrink-0 items-center justify-center"
                    style={{
                      color: nav.path && isActive(nav.path) ? colors.iconActive : colors.icon,
                    }}
                  >
                    {nav.icon}
                  </span>
                )}
              </Link>
            )
          )}
          {nav.subItems &&
            nav.subItems.length > 0 &&
            (
              <div
                ref={(el) => {
                  const key = `${menuType}-${index}`;
                  if (subMenuRefs.current[key] !== el) {
                    subMenuRefs.current[key] = el;
                  }
                }}
                id={`submenu-${menuType}-${index}`}
                role="region"
                aria-label={`${nav.name} submenu`}
                className={`overflow-hidden transition-all duration-300 ease-in-out ${openSubmenu?.type === menuType && openSubmenu?.index === index
                  ? "max-h-[600px] opacity-100"
                  : "max-h-0 opacity-0"
                  }`}
              >
                <ul className="mt-3 space-y-1 ml-8 pl-4" style={{
                  borderLeftWidth: "1px",
                  borderLeftStyle: "solid",
                  borderLeftColor: colors.divider
                }}>
                  {nav.subItems.map((subItem, subIndex) => (
                    <li key={`${menuType}-${nav.name}-${index}-${subItem.name}-${subIndex}`}>
                      <Link
                        href={subItem.path}
                        className="menu-dropdown-item relative"
                        style={{
                          background: isActive(subItem.path) ? "rgba(255,255,255,0.03)" : "transparent",
                          color: isActive(subItem.path) ? colors.text : colors.textMuted,
                          borderWidth: "1px",
                          borderStyle: "solid",
                          borderColor: "transparent",
                        }}
                        onMouseEnter={(e) => {
                          if (!isActive(subItem.path)) {
                            e.currentTarget.style.background = colors.hoverBg;
                            e.currentTarget.style.color = colors.text;
                          }
                          prefetchPath(subItem.path);
                        }}
                        onMouseLeave={(e) => {
                          if (!isActive(subItem.path)) {
                            e.currentTarget.style.background = "transparent";
                            e.currentTarget.style.color = colors.textMuted;
                          }
                        }}
                        aria-current={isActive(subItem.path) ? "page" : undefined}
                        onClick={e => {
                          e.stopPropagation(); // Prevent parent button from toggling
                          // Keep submenu open when clicking on a child item
                        }}
                        prefetch
                      >
                        {isActive(subItem.path) && (
                          <span
                            className="absolute left-0 top-2 bottom-2 w-0.5 rounded-full"
                            style={{ background: colors.accent }}
                          />
                        )}
                        <div className="flex items-center gap-2">
                          <span>{subItem.name}</span>
                          {subItem.badge && (
                            <span
                              className="rounded-full px-2 py-0.5 text-[10px] font-semibold"
                              style={{
                                background: colors.accent,
                                color: theme === "dark" ? "#0C0C0E" : "#1F140C",
                              }}
                            >
                              {subItem.badge}
                            </span>
                          )}
                        </div>
                        <span className="flex items-center gap-1 ml-auto">
                          {subItem.new && (
                            <span
                              className={`ml-auto ${isActive(subItem.path)
                                ? "menu-dropdown-badge-active"
                                : "menu-dropdown-badge-inactive"
                                } menu-dropdown-badge `}
                            >
                              new
                            </span>
                          )}
                          {subItem.pro && (
                            <span
                              className={`ml-auto ${isActive(subItem.path)
                                ? "menu-dropdown-badge-active"
                                : "menu-dropdown-badge-inactive"
                                } menu-dropdown-badge `}
                            >
                              pro
                            </span>
                          )}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
        </li>
      ))}
    </ul>
  );

  // Show loading state
  if (isLoading) {
    return (
      <aside
        className="fixed mt-16 flex flex-col lg:mt-0 top-0 px-6 left-0 backdrop-blur-xl h-screen transition-all duration-300 ease-in-out z-50 shadow-xl lg:translate-x-0"
        style={{
          width: "90px",
          background: colors.sidebarBg,
          overflow: "hidden",
          borderWidth: "0",
          borderRightWidth: "1px",
          borderStyle: "solid",
          borderRightColor: theme === "dark" ? "rgba(212,175,55,0.28)" : themeColors.border,
          boxShadow: theme === "dark"
            ? "4px 0 16px rgba(0,0,0,0.5), 0 0 0 1px rgba(212,175,55,0.15)"
            : "2px 0 12px rgba(0,0,0,0.1)",
          zIndex: 50,
          opacity: 1,
          visibility: "visible" as const,
          display: "flex" as const,
        }}
      >
        <div className="flex items-center justify-center h-full">
          <div
            className="animate-spin rounded-full h-8 w-8"
            style={{
              borderWidth: "2px",
              borderStyle: "solid",
              borderTopColor: colors.accent,
              borderRightColor: themeColors.border,
              borderBottomColor: themeColors.border,
              borderLeftColor: themeColors.border,
            }}
          />
        </div>
      </aside>
    );
  }

  return (
    <aside
      className={`fixed mt-16 flex flex-col lg:mt-0 top-0 px-6 left-0 backdrop-blur-xl h-screen transition-all duration-300 ease-in-out z-50 shadow-xl
        ${isMobileOpen ? "translate-x-0" : "-translate-x-full"}
        lg:translate-x-0`}
      style={{
        width: isExpanded || isMobileOpen || isHovered ? "290px" : "90px",
        background: theme === "dark" ? "#0A0A0C" : "#FFF9F0",
        borderWidth: "0",
        borderRightWidth: "2px",
        borderStyle: "solid",
        borderRightColor: theme === "dark" ? "rgba(212,175,55,0.28)" : "rgba(200,180,150,0.22)",
        color: colors.text,
        boxShadow: theme === "dark"
          ? "8px 0 24px rgba(0,0,0,0.6), 0 0 0 1px rgba(212,175,55,0.2)"
          : "4px 0 16px rgba(0,0,0,0.15)",
        zIndex: 999,
        opacity: 1,
        visibility: "visible" as const,
        display: "flex" as const,
        position: "fixed" as const,
        top: 0,
        left: 0,
        height: "100vh",
        overflow: "hidden",
      }}
      onMouseEnter={() => !isExpanded && setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => {
        // Prefetch visible first-level links on focus for keyboard users
        filteredNavItems.forEach(item => {
          if (item.path) prefetchPath(item.path);
          item.subItems?.forEach(si => prefetchPath(si.path));
        });
      }}
    >
      <div className="mb-4 hidden justify-end md:flex lg:hidden">
        <button
          onClick={toggleSidebar}
          className="rounded-full px-4 py-1 text-xs font-semibold"
          style={{
            border: `1px solid ${colors.accent}`,
            color: colors.text,
          }}
        >
          {isExpanded ? "Collapse" : "Expand"}
        </button>
      </div>
      <div
        className={`py-8 flex ${!isExpanded && !isHovered ? "lg:justify-center" : "justify-start"}`}
      >
        <Link href="/dashboard" className="group">
          {(isExpanded || isHovered || isMobileOpen) ? (
            <div
              className="flex flex-row items-center gap-4 p-4 rounded-2xl transition-all duration-200"
              style={{
                background: "rgba(255,255,255,0.02)",
                borderWidth: "1px",
                borderStyle: "solid",
                borderColor: "rgba(255,255,255,0.05)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(255,255,255,0.04)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "rgba(255,255,255,0.02)";
              }}
            >
              <div className="relative">
                <Image
                  className="rounded-xl shadow-sm group-hover:scale-105 transition-transform duration-200"
                  src={"/images/logo/s_logo.png"}
                  alt="Logo"
                  width={40}
                  height={40}
                />
              </div>
              <div>
                <div className="text-xs uppercase tracking-[0.5em]" style={{ color: `${colors.text}80` }}>Glamour</div>
                <span className="text-xl font-semibold" style={{ color: colors.text }}>Unisex Salon</span>
              </div>
            </div>
          ) : (
            <div
              className="p-3 rounded-xl transition-all duration-200 group"
              style={{
                background: theme === "dark" ? themeColors.panel : themeColors.card,
                borderWidth: "1px",
                borderStyle: "solid",
                borderColor: themeColors.border,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = theme === "dark" ? themeColors.panel : themeColors.panel;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = theme === "dark" ? themeColors.panel : themeColors.card;
              }}
            >
              <Image
                src={"/images/logo/s_logo.png"}
                alt="Logo"
                width={35}
                height={35}
                className="rounded-lg group-hover:scale-105 transition-transform duration-200"
              />
            </div>
          )}
        </Link>
      </div>
      <div className="flex flex-col flex-1 overflow-hidden">
        <div className="flex-1 overflow-y-auto duration-300 ease-linear no-scrollbar">
          <nav className="mb-6">
            <div className="flex flex-col gap-4">
              <div>
                {renderMenuItems(filteredNavItems, "main")}
              </div>
            </div>
          </nav>
        </div>

        {/* User Profile Section */}
        {(isExpanded || isHovered || isMobileOpen) && user && (
          <div
            className="p-4 backdrop-blur-sm"
            style={{
              borderTopWidth: "1px",
              borderTopStyle: "solid",
              borderTopColor: colors.divider,
              background: theme === "dark" ? "rgba(255,255,255,0.02)" : "rgba(255,255,255,0.85)",
            }}
          >
            <div
              className="flex items-center gap-3 p-3 rounded-xl shadow-sm"
              style={{
                background: theme === "dark" ? themeColors.panel : themeColors.card,
                borderWidth: "1px",
                borderStyle: "solid",
                borderColor: themeColors.border,
              }}
            >
              <div className="relative">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold text-sm shadow-sm"
                  style={{
                    background: `linear-gradient(135deg, ${colors.accent}, #B58E22)`,
                    borderWidth: "1px",
                    borderStyle: "solid",
                    borderColor: colors.accent,
                    boxShadow: `0 0 12px rgba(200,164,90,0.25)`,
                  }}
                >
                  {user.full_name ? user.full_name.charAt(0).toUpperCase() : user.email ? user.email.charAt(0).toUpperCase() : 'U'}
                </div>
                <div
                  className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full"
                  style={{
                    background: "#8ce99a",
                    borderWidth: "2px",
                    borderStyle: "solid",
                    borderColor: colors.sidebarBg,
                  }}
                />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold truncate" style={{ color: colors.text }}>
                  {user.full_name || user.email?.split('@')[0] || 'User'}
                </div>
                <div className="text-xs truncate" style={{ color: colors.textMuted }}>
                  {user.email || 'user@example.com'}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
};

export default AppSidebar;
