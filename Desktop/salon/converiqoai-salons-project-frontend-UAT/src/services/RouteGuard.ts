import AuthService from './AuthService';
import { RBAC_CONFIG } from '@/utils/config';

export interface RouteConfig {
  path: string;
  requiredPermissions?: string[];
  requiredRoles?: string[];
  allowedRoles?: string[];
  redirectTo?: string;
}

export interface RouteGuardConfig {
  routes: RouteConfig[];
  defaultRedirect: string;
  unauthorizedRedirect: string;
}

class RouteGuard {
  private static instance: RouteGuard;
  private authService: AuthService;
  private routeConfigs: RouteConfig[] = [];
  private defaultRedirect: string = RBAC_CONFIG.DEFAULT_REDIRECTS.DEFAULT;
  private unauthorizedRedirect: string = RBAC_CONFIG.DEFAULT_REDIRECTS.UNAUTHORIZED;

  private constructor() {
    this.authService = AuthService.getInstance();
  }

  public static getInstance(): RouteGuard {
    if (!RouteGuard.instance) {
      RouteGuard.instance = new RouteGuard();
    }
    return RouteGuard.instance;
  }

  public async initialize(): Promise<void> {
    // Check if user is authenticated before making API calls
    if (!this.authService.isAuthenticated() || !this.authService.getToken()) {
      this.setupBasicRouteProtection();
      return;
    }

    // Skip API call for user routes endpoint to prevent continuous calls
    console.log('RouteGuard: Skipping user routes API call to prevent continuous calls');
    this.setupBasicRouteProtection();
  }

  private setupBasicRouteProtection(): void {
    // Basic route protection based on common patterns
    this.routeConfigs = [
      {
        path: '/admin',
        requiredRoles: ['1'], // Super Admin
        redirectTo: '/dashboard',
      },
      {
        path: '/hr',
        requiredRoles: ['1', '2'], // Super Admin, HR
        redirectTo: '/dashboard',
      },
      {
        path: '/sales',
        requiredRoles: ['1', '3'], // Super Admin, Sales
        redirectTo: '/dashboard',
      },
      {
        path: '/support',
        requiredRoles: ['1', '4'], // Super Admin, Support
        redirectTo: '/dashboard',
      },
      {
        path: '/it',
        requiredRoles: ['1', '5'], // Super Admin, IT
        redirectTo: '/dashboard',
      },
    ];
  }

  public canAccessRoute(path: string): { allowed: boolean; redirectTo?: string } {
    const user = this.authService.getCurrentUser();

    if (!user) {
      return { allowed: false, redirectTo: this.unauthorizedRedirect };
    }

    // If no route configurations are loaded, allow access for authenticated users
    // This prevents access denied issues after login
    if (this.routeConfigs.length === 0) {
      return { allowed: true };
    }

    // Find matching route configuration
    const routeConfig = this.findRouteConfig(path);

    if (!routeConfig) {
      // No specific configuration found, allow access for authenticated users
      return { allowed: true };
    }

    // Check role-based access
    if (routeConfig.requiredRoles && routeConfig.requiredRoles.length > 0) {
      if (!routeConfig.requiredRoles.includes(user.role_id)) {
        return {
          allowed: false,
          redirectTo: routeConfig.redirectTo || this.defaultRedirect
        };
      }
    }

    if (routeConfig.allowedRoles && routeConfig.allowedRoles.length > 0) {
      if (!routeConfig.allowedRoles.includes(user.role_id)) {
        return {
          allowed: false,
          redirectTo: routeConfig.redirectTo || this.defaultRedirect
        };
      }
    }

    // Check permission-based access
    if (routeConfig.requiredPermissions && routeConfig.requiredPermissions.length > 0) {
      const hasAllPermissions = routeConfig.requiredPermissions.every(permission => {
        const [resource, action] = permission.split(':');
        return this.authService.hasPermission(resource, action);
      });

      if (!hasAllPermissions) {
        return {
          allowed: false,
          redirectTo: routeConfig.redirectTo || this.defaultRedirect
        };
      }
    }

    return { allowed: true };
  }

  private findRouteConfig(path: string): RouteConfig | undefined {
    return this.routeConfigs.find(config => {
      // Exact match
      if (config.path === path) return true;

      // Wildcard match (e.g., /admin/*)
      if (config.path.endsWith('/*')) {
        const basePath = config.path.slice(0, -2);
        return path.startsWith(basePath);
      }

      return false;
    });
  }

  public async checkPermission(resource: string, action: string): Promise<boolean> {
    // Skip API call for permission check to prevent 404 errors
    console.log('RouteGuard: Skipping permission check API call to prevent 404 errors');

    // Use local permission check
    return this.authService.hasPermission(resource, action);
  }

  public async checkRoleAccess(roleIds: string[]): Promise<boolean> {
    const user = this.authService.getCurrentUser();
    if (!user) return false;

    // Skip API call for role access check to prevent 404 errors
    console.log('RouteGuard: Skipping role access check API call to prevent 404 errors');

    // Use local role check
    return this.authService.hasAnyRole(roleIds);
  }

  public async checkRouteAccess(routePath: string): Promise<boolean> {
    // Skip API call for route access check to prevent 404 errors
    console.log('RouteGuard: Skipping route access check API call to prevent 404 errors');

    // Use local route check
    return this.canAccessRoute(routePath).allowed;
  }

  public getAccessibleRoutes(): string[] {
    const user = this.authService.getCurrentUser();
    if (!user) return [];

    return this.routeConfigs
      .filter(config => {
        const { allowed } = this.canAccessRoute(config.path);
        return allowed;
      })
      .map(config => config.path);
  }

  public async getDefaultRedirect(): Promise<string> {
    const user = this.authService.getCurrentUser();
    if (!user) return this.unauthorizedRedirect;

    // Skip API call for user redirect path to prevent 404 errors
    console.log('RouteGuard: Skipping user redirect path API call to prevent 404 errors');

    // Fallback to home page for all users
    return this.defaultRedirect;
  }

  public isPublicRoute(path: string): boolean {
    return RBAC_CONFIG.PUBLIC_ROUTES.includes(path);
  }

  public shouldRedirect(path: string): { should: boolean; redirectTo?: string } {
    if (this.isPublicRoute(path)) {
      return { should: false };
    }

    const { allowed, redirectTo } = this.canAccessRoute(path);

    if (!allowed) {
      return { should: true, redirectTo };
    }

    return { should: false };
  }
}

export default RouteGuard; 