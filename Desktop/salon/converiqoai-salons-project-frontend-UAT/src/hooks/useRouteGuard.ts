import { useState, useEffect } from 'react';
import RouteGuard from '@/services/RouteGuard';

export function useRouteGuard() {
  const [isInitialized, setIsInitialized] = useState(false);
  const [accessibleRoutes, setAccessibleRoutes] = useState<string[]>([]);

  useEffect(() => {
    const initializeRouteGuard = async () => {
      try {
        await RouteGuard.getInstance().initialize();
        setAccessibleRoutes(RouteGuard.getInstance().getAccessibleRoutes());
        setIsInitialized(true);
      } catch (error) {
        console.error('Error initializing route guard:', error);
        setIsInitialized(true);
      }
    };

    initializeRouteGuard();
  }, []);

  const canAccessRoute = (path: string): { allowed: boolean; redirectTo?: string } => {
    return RouteGuard.getInstance().canAccessRoute(path);
  };

  const checkPermission = async (resource: string, action: string): Promise<boolean> => {
    return RouteGuard.getInstance().checkPermission(resource, action);
  };

  const checkRoleAccess = async (roleIds: string[]): Promise<boolean> => {
    return RouteGuard.getInstance().checkRoleAccess(roleIds);
  };

  const getDefaultRedirect = async (): Promise<string> => {
    return RouteGuard.getInstance().getDefaultRedirect();
  };

  const isPublicRoute = (path: string): boolean => {
    return RouteGuard.getInstance().isPublicRoute(path);
  };

  const shouldRedirect = (path: string): { should: boolean; redirectTo?: string } => {
    return RouteGuard.getInstance().shouldRedirect(path);
  };

  const getAccessibleRoutes = (): string[] => {
    return RouteGuard.getInstance().getAccessibleRoutes();
  };

  return {
    isInitialized,
    accessibleRoutes,
    canAccessRoute,
    checkPermission,
    checkRoleAccess,
    getDefaultRedirect,
    isPublicRoute,
    shouldRedirect,
    getAccessibleRoutes,
  };
} 