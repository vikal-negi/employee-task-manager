import axios, { AxiosInstance, InternalAxiosRequestConfig } from 'axios';

// Canonical token key - use this everywhere
export const TOKEN_KEY = 'access_token';

/**
 * Get auth token from storage (with legacy key migration)
 * Consolidates multiple legacy keys into single canonical key
 */
export function getAuthToken(): string | null {
  if (typeof window === 'undefined') return null;

  // Check canonical key first
  let token = localStorage.getItem(TOKEN_KEY);

  // Migrate from legacy keys if needed
  if (!token) {
    const legacyKeys = ['jwtToken', 'accessToken'];
    for (const key of legacyKeys) {
      token = localStorage.getItem(key);
      if (token) {
        // Migrate to canonical key
        localStorage.setItem(TOKEN_KEY, token);
        localStorage.removeItem(key);
        break;
      }
    }
  }

  return token;
}

// Create axios instance with base configuration
const api: AxiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
  timeout: 10000, // 10 second timeout
});

// Request interceptor to add authentication headers
api.interceptors.request.use(
  (config: InternalAxiosRequestConfig): InternalAxiosRequestConfig => {
    const token = getAuthToken();

    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    // Handle 401 errors (unauthenticated)
    if (error.response?.status === 401) {
      // Clear auth data
      if (typeof window !== 'undefined') {
        localStorage.removeItem('access_token');
        localStorage.removeItem('userData');
        document.cookie = 'isAuthenticated=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
      }

      // Redirect to login or show error
      console.error('Authentication failed. Please log in again.');
    }

    return Promise.reject(error);
  }
);

export { api };
export default api;



