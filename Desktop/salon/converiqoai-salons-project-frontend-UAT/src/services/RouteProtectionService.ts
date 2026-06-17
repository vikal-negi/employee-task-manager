import AuthService from './AuthService';
import { 
  RouteAccessResponse, 
  UserRoutesResponse, 
  RolePathsResponse,
  // SystemStatus,
  BackendRoute,
  // RoleRouteMapping,
  // APIResponse
} from '@/types/rbac';


class RouteProtectionService {
  private static instance: RouteProtectionService;
  private authService: AuthService;

  private constructor() {
    this.authService = AuthService.getInstance();
  }

  public static getInstance(): RouteProtectionService {
    if (!RouteProtectionService.instance) {
      RouteProtectionService.instance = new RouteProtectionService();
    }
    return RouteProtectionService.instance;
  }

  /**
   * Get user routes and roles
   */
  async getUserRoutes(): Promise<UserRoutesResponse | null> {
    try {
      const token = this.authService.getToken();
      if (!token) {
        throw new Error('No authentication token available');
      }

      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/frontend-routes/user/routes`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        if (response.status === 404) {
          console.warn('User routes endpoint not found (404) - this might be expected if RBAC is not fully configured');
          return null;
        } else if (response.status === 401) {
          console.warn('User routes endpoint returned 401 Unauthorized - user may not be authenticated');
          return null;
        } else if (response.status === 403) {
          console.warn('User routes endpoint returned 403 Forbidden - user may not have permission');
          return null;
        }
        throw new Error(`Failed to fetch user routes: ${response.status} ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error fetching user routes:', error);
      // Return null instead of throwing to prevent app crashes
      return null;
    }
  }

  /**
   * Get role-based paths
   */
  async getRolePaths(): Promise<RolePathsResponse> {
    try {
      const token = this.authService.getToken();
      if (!token) {
        throw new Error('No authentication token available');
      }

      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/frontend-routes/role-paths`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`Failed to fetch role paths: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error fetching role paths:', error);
      throw error;
    }
  }

  /**
   * Check specific route access with strict backend validation
   */
  async checkRouteAccess(route: string): Promise<RouteAccessResponse> {
    try {
      const token = this.authService.getToken();
      if (!token) {
        return {
          hasAccess: false,
          access: false,
          message: 'No authentication token available',
          reason: 'UNAUTHENTICATED',
          status: 'UNAUTHENTICATED',
          status_code: 401
        } as RouteAccessResponse;
      }

      // Fix the API endpoint format - remove the extra slash
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/frontend-routes/routes/check/${encodeURIComponent(route)}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (response.ok) {
        const data = await response.json();
        return {
          hasAccess: data.access === true,
          access: data.access === true,
          message: data.message || 'Access granted',
          permissions: data.permissions || [],
          user_roles: data.user_roles || [],
          route: data.route || route,
          status: data.status || 'ACCESS_GRANTED',
          status_code: 200
        } as RouteAccessResponse;
      } else if (response.status === 403) {
        // Handle strict access denial from backend
        const errorData = await response.json().catch(() => ({}));
        return {
          hasAccess: false,
          access: false,
          message: errorData.message || 'Access denied - Route not assigned to your role',
          reason: 'ACCESS_DENIED',
          route: route,
          status: 'ACCESS_DENIED',
          user_roles: errorData.user_roles || [],
          required_roles: errorData.required_roles || [],
          status_code: 403
        } as RouteAccessResponse;
      } else if (response.status === 401) {
        // Handle authentication issues
        return {
          hasAccess: false,
          access: false,
          message: 'Authentication required',
          reason: 'UNAUTHENTICATED',
          route: route,
          status: 'UNAUTHENTICATED',
          status_code: 401
        } as RouteAccessResponse;
      } else {
        // Handle other errors
        const errorData = await response.json().catch(() => ({}));
        return {
          hasAccess: false,
          access: false,
          message: errorData.message || `Access check failed: ${response.statusText}`,
          reason: 'ERROR',
          route: route,
          status: 'ERROR',
          status_code: response.status
        } as RouteAccessResponse;
      }
    } catch (error) {
      console.error('Route access check failed:', error);
      
      return {
        hasAccess: false,
        access: false,
        message: 'Failed to check route access',
        reason: 'ERROR',
        route: route,
        status: 'ERROR',
        status_code: 500
      } as RouteAccessResponse;
    }
  }

  /**
   * Get user redirect path
   */
  async getUserRedirectPath(): Promise<{ success: boolean; redirect_path: string; role: string; description: string }> {
    try {
      const token = this.authService.getToken();
      if (!token) {
        throw new Error('No authentication token available');
      }

      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/frontend-routes/user/redirect-path`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`Failed to fetch user redirect path: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error fetching user redirect path:', error);
      throw error;
    }
  }

  /**
   * Check if user has access to multiple routes
   */
  async checkMultipleRoutes(routes: string[]): Promise<Record<string, RouteAccessResponse>> {
    const results: Record<string, RouteAccessResponse> = {};
    
    await Promise.all(
      routes.map(async (route) => {
        results[route] = await this.checkRouteAccess(route);
      })
    );

    return results;
  }

  /**
   * Get all accessible routes for current user
   */
  async getAccessibleRoutes(): Promise<string[]> {
    try {
      const userRoutes = await this.getUserRoutes();
      if (userRoutes && userRoutes.routes) {
        return userRoutes.routes
          .filter((route: BackendRoute) => route.access)
          .map((route: BackendRoute) => route.path);
      }
      return [];
    } catch (error) {
      console.error('Error getting accessible routes:', error);
      return [];
    }
  }

  /**
   * Check if user has specific permission
   */
  async hasPermission(permission: string): Promise<boolean> {
    try {
      const userRoutes = await this.getUserRoutes();
      if (userRoutes && userRoutes.routes) {
        return userRoutes.routes.some((route: BackendRoute) => 
          route.permissions && route.permissions.includes(permission)
        );
      }
      return false;
    } catch (error) {
      console.error('Error checking permission:', error);
      return false;
    }
  }

  /**
   * Check if user has any of the specified permissions
   */
  async hasAnyPermission(permissions: string[]): Promise<boolean> {
    try {
      const userRoutes = await this.getUserRoutes();
      if (userRoutes && userRoutes.routes) {
        return userRoutes.routes.some((route: BackendRoute) =>
          route.permissions && route.permissions.some((permission: string) => permissions.includes(permission))
        );
      }
      return false;
    } catch (error) {
      console.error('Error checking permissions:', error);
      return false;
    }
  }

  /**
   * Check system initialization status
   */
  async getSystemStatus(): Promise<{ is_initialized: boolean; routes_count: number; mappings_count: number }> {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL || ''}/api/v1/frontend-routes/system-status`, {
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`Failed to fetch system status: ${response.statusText}`);
      }

      const data = await response.json();
      return data.system_status || { is_initialized: false, routes_count: 0, mappings_count: 0 };
    } catch (error) {
      console.error('Error fetching system status:', error);
      return { is_initialized: false, routes_count: 0, mappings_count: 0 };
    }
  }

  /**
   * Initialize system with default routes
   */
  async initializeSystem(): Promise<{ success: boolean; message: string; initialized_roles: string[] }> {
    try {
      const token = this.authService.getToken();
      if (!token) {
        throw new Error('Authentication required for system initialization');
      }

      const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL || ''}/api/v1/frontend-routes/system/initialize`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`Failed to initialize system: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error initializing system:', error);
      throw error;
    }
  }

  /**
   * Get all available routes for admin management
   */
  async getAllRoutes(): Promise<{ success: boolean; routes: BackendRoute[]; count: number }> {
    try {
      const token = this.authService.getToken();
      if (!token) {
        throw new Error('Authentication required');
      }

      const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL || ''}/api/v1/frontend-routes/routes`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`Failed to fetch routes: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error fetching all routes:', error);
      throw error;
    }
  }

  /**
   * Get routes assigned to a specific role
   */
  async getRoutesForRole(roleName: string): Promise<{ success: boolean; routes: BackendRoute[]; count: number }> {
    try {
      const token = this.authService.getToken();
      if (!token) {
        throw new Error('Authentication required');
      }

      const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL || ''}/api/v1/frontend-routes/routes/for-role/${encodeURIComponent(roleName)}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`Failed to fetch routes for role: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error fetching routes for role:', error);
      throw error;
    }
  }

  /**
   * Validate access for multiple routes at once
   */
  async validateMultipleRoutes(routes: string[]): Promise<{ user_roles: string[]; validation_results: RouteAccessResponse[]; granted_access: number; denied_access: number }> {
    try {
      const token = this.authService.getToken();
      if (!token) {
        throw new Error('Authentication required');
      }

      const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL || ''}/api/v1/frontend-routes/routes/validate-access`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(routes),
      });

      if (!response.ok) {
        throw new Error(`Failed to validate routes: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error validating multiple routes:', error);
      throw error;
    }
  }

  /**
   * Get all role-route mappings
   */
  async getAllMappings(): Promise<{ success: boolean; mappings: unknown[]; count: number }> {
    try {
      const token = this.authService.getToken();
      if (!token) {
        throw new Error('Authentication required');
      }

      const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL || ''}/api/v1/frontend-routes/mappings`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`Failed to fetch mappings: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error fetching all mappings:', error);
      throw error;
    }
  }

  /**
   * Bulk assign routes to a role
   */
  async bulkAssignRoutesToRole(roleName: string, routeData: { route_paths: string[] }): Promise<unknown> {
    try {
      const token = this.authService.getToken();
      if (!token) {
        throw new Error('Authentication required');
      }

      const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL || ''}/api/v1/frontend-routes/roles/${encodeURIComponent(roleName)}/bulk-assign-routes`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(routeData),
      });

      if (!response.ok) {
        throw new Error(`Failed to assign routes to role: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error assigning routes to role:', error);
      throw error;
    }
  }

  /**
   * Remove routes from a role
   */
  async removeRoutesFromRole(roleName: string, routePaths: string[]): Promise<unknown> {
    try {
      const token = this.authService.getToken();
      if (!token) {
        throw new Error('Authentication required');
      }

      const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL || ''}/api/v1/frontend-routes/roles/${encodeURIComponent(roleName)}/remove-routes`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(routePaths),
      });

      if (!response.ok) {
        throw new Error(`Failed to remove routes from role: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error removing routes from role:', error);
      throw error;
    }
  }
}

export default RouteProtectionService; 