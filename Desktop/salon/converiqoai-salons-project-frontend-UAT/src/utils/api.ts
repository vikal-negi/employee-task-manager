import { getWhatsAppBotApiUrl } from '@/config/urls';

const getBackendUrl = (): string => {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL;
  if (!apiUrl) {
    throw new Error('NEXT_PUBLIC_API_URL environment variable is not set');
  }
  return apiUrl;
};

// Get survey public URL base from environment variable
const getSurveyPublicUrlBase = (): string => {
  return process.env.NEXT_PUBLIC_SURVEY_PUBLIC_URL || process.env.NEXT_PUBLIC_SURVEY_BASE_URL || '';
};

// Construct survey public link from environment variable and survey ID
export const getSurveyPublicLink = (surveyId: string): string => {
  const baseUrl = getSurveyPublicUrlBase();
  if (!baseUrl) {
    console.error('NEXT_PUBLIC_SURVEY_PUBLIC_URL or NEXT_PUBLIC_SURVEY_BASE_URL environment variable is not set. Please set it in your .env file.');
    // Fallback: construct from API URL if available (no hardcoded domain)
    const apiUrl = getBackendUrl();
    try {
      const url = new URL(apiUrl);
      // Construct survey URL from API domain (no hardcoded values)
      return `${url.protocol}//surveys.${url.hostname}/survey/${surveyId}`;
    } catch (error) {
      console.error('Failed to construct survey URL from API URL:', error);
      throw new Error('NEXT_PUBLIC_SURVEY_PUBLIC_URL or NEXT_PUBLIC_SURVEY_BASE_URL must be set in environment variables');
    }
  }
  // Ensure base URL doesn't end with a slash
  const cleanBaseUrl = baseUrl.replace(/\/$/, '');
  return `${cleanBaseUrl}/survey/${surveyId}`;
};

// Export both the function and a constant for backward compatibility
export const BACKEND_URL = getBackendUrl();
export { getBackendUrl };



// Fetch with timeout helper to avoid hanging requests in prod/staging
export async function fetchWithTimeout(
  input: RequestInfo | URL,
  init: RequestInit & { timeoutMs?: number } = {}
) {
  const { timeoutMs = 10000, ...rest } = init;
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(input, { ...rest, signal: controller.signal });
  } finally {
    clearTimeout(timeoutId);
  }
}



// Test backend connectivity
export async function testBackendConnection() {
  try {
    const response = await fetch(`${BACKEND_URL}/health`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    return response.ok;
  } catch {
    return false;
  }
}



// Check if privacy consent service is available
export async function isPrivacyServiceHealthy(): Promise<boolean> {
  try {
    const response = await fetch(`${BACKEND_URL}/api/v1/privacy/consent`, {
      method: 'GET',
      headers: getAuthHeaders(),
      cache: 'no-store',
    });
    // Healthy only if the server responds successfully and not a 5xx
    return response.ok && response.status < 500;
  } catch {
    return false;
  }
}



// Enhanced getAuthHeaders function to support all token types used in the application
export function getAuthHeaders(): HeadersInit {
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    accept: 'application/json',
  };



  if (typeof window !== 'undefined') {
    // Support all possible token keys used across the application
    const token =
      localStorage.getItem('jwtToken') ||
      localStorage.getItem('access_token') ||
      localStorage.getItem('accessToken');

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }



    // Attach CSRF token if available
    try {
      const csrf =
        localStorage.getItem('XSRF-TOKEN') ||
        document.cookie.split('; ').find(c => c.startsWith('XSRF-TOKEN='))?.split('=')[1];
      if (csrf) {
        headers['X-CSRF-Token'] = csrf;
      }
    } catch (error) {
      // Silently fail if we can't access localStorage or cookies
      console.warn('Failed to get CSRF token:', error);
    }
  }



  return headers;
}



// Helper function to handle API responses
async function handleApiResponse(response: Response, skipAuthClear: boolean = false) {
  if (response.status === 401) {
    // Only clear auth data if not explicitly skipped (e.g., for privacy consent)
    if (!skipAuthClear && typeof window !== 'undefined') {
      localStorage.removeItem('access_token');
      localStorage.removeItem('userData');
      document.cookie = 'isAuthenticated=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
    }
    throw new Error('Authentication failed. Please log in again.');
  }

  if (!response.ok) {
    throw new Error(`API request failed: ${response.status} ${response.statusText}`);
  }

  return response.json();
}



// File Management
export async function uploadFiles(domain: string, files: File[]) {
  const formData = new FormData();
  files.forEach(file => formData.append('files', file));

  const headers: HeadersInit = {};
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('access_token');
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
  }

  const res = await fetch(`${BACKEND_URL}/domain/${domain}/upload`, {
    method: 'POST',
    headers,
    body: formData,
  });
  return res.json();
}



// FAQ CSV Upload
export async function uploadFaqCsv(
  file: File,
  domain: string = 'Customer_faq',
  rebuildIndex: boolean = true,
) {
  const formData = new FormData();
  formData.append('files', file);
  formData.append('domain', domain);
  formData.append('rebuild_index', String(rebuildIndex));

  const res = await fetch(`${BACKEND_URL}/api/v1/faq/files/upload`, {
    method: 'POST',
    headers: {
      'accept': 'application/json',
    },
    body: formData,
  });

  if (!res.ok) {
    let message = `Upload failed: ${res.status} ${res.statusText}`;
    try {
      const data = await res.json();
      if (data && (data.message || data.detail || data.error)) {
        message = data.message || data.detail || data.error;
      }
    } catch (error) {
      console.warn('Failed to parse error response:', error);
    }
    throw new Error(message);
  }

  return res.json();
}



// Fetch FAQ files
export async function fetchFaqFiles(domain: string) {
  const url = `${BACKEND_URL}/api/v1/faq/files?domain=${encodeURIComponent(domain)}`;
  const res = await fetch(url, {
    method: 'GET',
    headers: {
      'accept': 'application/json',
    },
  });

  if (!res.ok) {
    let message = `Failed to fetch FAQ files: ${res.status} ${res.statusText}`;
    try {
      const data = await res.json();
      if (data && (data.message || data.detail || data.error)) {
        message = data.message || data.detail || data.error;
      }
    } catch { }
    throw new Error(message);
  }

  return res.json();
}



export async function listFiles(domain: string, page = 1, pageSize = 10) {
  const res = await fetch(`${BACKEND_URL}/domain/${domain}/files?page=${page}&page_size=${pageSize}`, {
    headers: getAuthHeaders(),
  });
  return handleApiResponse(res);
}



export async function deleteFaqCsv(
  filename: string,
  domain: string = 'Customer_faq',
  rebuildIndex: boolean = true,
) {
  const url = `${BACKEND_URL}/api/v1/faq/files/${encodeURIComponent(filename)}?domain=${encodeURIComponent(domain)}&rebuild_index=${rebuildIndex}`;
  const res = await fetch(url, {
    method: 'DELETE',
    headers: { 'accept': 'application/json' },
  });

  if (!res.ok) {
    let message = `Delete failed: ${res.status} ${res.statusText}`;
    try {
      const data = await res.json();
      if (data && (data.message || data.detail || data.error)) {
        message = data.message || data.detail || data.error;
      }
    } catch (error) {
      console.warn('Failed to parse error response:', error);
    }
    throw new Error(message);
  }

  return res.json();
}



export async function deleteFiles(domain: string, filenames: string[]) {
  const res = await fetch(`${BACKEND_URL}/domain/${domain}/files`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
    body: JSON.stringify({ filenames }),
  });
  return res.json();
}



// Query & Chat
export async function queryDomain(domain: string, data: unknown) {
  const res = await fetch(`${BACKEND_URL}/query/${domain}`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  return res.json();
}



// Session Management
export async function listSessions(domain: string) {
  const res = await fetch(`${BACKEND_URL}/domain/${domain}/sessions`, {
    headers: getAuthHeaders(),
  });
  return res.json();
}



export async function updateSessionTitle(domain: string, oldTitle: string, newTitle: string) {
  const res = await fetch(`${BACKEND_URL}/domain/${domain}/session/title`, {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify({ old_title: oldTitle, new_title: newTitle }),
  });
  return res.json();
}



export async function deleteSession(domain: string, title: string) {
  const res = await fetch(`${BACKEND_URL}/domain/${domain}/session/${title}`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  });
  return res.json();
}



export async function getConversationDetails(domain: string, title: string) {
  const res = await fetch(`${BACKEND_URL}/domain/${domain}/session/${title}`, {
    headers: getAuthHeaders(),
  });
  return res.json();
}



export async function saveSession(domain: string, sessionId: string, title: string) {
  const res = await fetch(`${BACKEND_URL}/domain/${domain}/save-session`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify({ session_id: sessionId, title }),
  });
  return res.json();
}



// System Prompt
export async function getSystemPrompt(domain: string) {
  const res = await fetch(`${BACKEND_URL}/domain/${domain}/system-prompt`, {
    headers: getAuthHeaders(),
  });
  return res.json();
}



export async function updateSystemPrompt(domain: string, prompt: string) {
  const res = await fetch(`${BACKEND_URL}/domain/${domain}/system-prompt`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify({ prompt }),
  });
  return res.json();
}



// User Type Analysis
export async function analyzeUserType(message: string) {
  const res = await fetch(`${BACKEND_URL}/analyze-user-type`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify({ message }),
  });
  return res.json();
}



// Health Check
export async function healthCheck() {
  try {
    const res = await fetch(`${BACKEND_URL}/health`, {
      headers: getAuthHeaders(),
    });
    return handleApiResponse(res);
  } catch (error) {
    throw error;
  }
}



// User Authentication (Legacy - use loginWithDevice for new implementations)
export async function login({ identifier, password, device_type }: { identifier: string; password: string; device_type?: string }) {
  const body: { identifier: string; password: string; device_type?: string } = { identifier, password };
  if (device_type) body.device_type = device_type;

  const url = `${BACKEND_URL}/api/v1/login`;

  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'accept': 'application/json',
      },
      body: JSON.stringify(body),
      // credentials: 'include', // Temporarily removed to test CORS
    });



    if (!res.ok) {
      let errorMsg = 'Login failed';
      try {
        const data = await res.json();
        if (data && (data.message || data.error || data.detail)) {
          errorMsg = data.message || data.error || data.detail;
        }
      } catch {
        errorMsg = `Login failed: ${res.status} ${res.statusText}`;
      }
      throw new Error(errorMsg);
    }



    const responseData = await res.json();
    return responseData;
  } catch (error) {
    // Check if it's a network error
    if (error instanceof TypeError && error.message.includes('fetch')) {
      throw new Error('Unable to connect. Either your internet is offline or the server is temporarily unavailable. Please try again shortly.');
    }

    // Re-throw the original error
    throw error;
  }
}



export async function getConversation(domain: string, title: string) {
  const res = await fetch(`${BACKEND_URL}/domain/${domain}/session/${encodeURIComponent(title)}`, {
    headers: getAuthHeaders(),
  });
  return res.json();
}

// OTP Based Login
export async function requestLoginOtp(identifier: string) {
  const url = `${BACKEND_URL}/api/v1/request-login-otp`;
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'accept': 'application/json',
    },
    body: JSON.stringify({ identifier }),
  });
  return handleApiResponse(res);
}

export async function verifyLoginOtp(identifier: string, otp: string, device_type: string = 'Web') {
  const url = `${BACKEND_URL}/api/v1/verify-login-otp`;
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'accept': 'application/json',
    },
    body: JSON.stringify({ identifier, otp, device_type }),
  });
  return handleApiResponse(res);
}



// Avatar Upload and Download
export async function uploadAvatar(file: File) {
  const formData = new FormData();
  formData.append('file', file);

  const res = await fetch(`${BACKEND_URL}/customize/upload-avatar/`, {
    method: 'POST',
    headers: {
      'accept': 'application/json',
    },
    body: formData,
  });

  if (!res.ok) {
    throw new Error(`Upload failed: ${res.statusText}`);
  }

  return res.json();
}



export async function downloadAvatar() {
  const res = await fetch(`${BACKEND_URL}/customize/download-avatar/`, {
    method: 'GET',
    headers: {
      'accept': 'application/json',
    },
  });

  if (!res.ok) {
    throw new Error(`Download failed: ${res.statusText}`);
  }

  return res.json();
}



// Theme Colors
export async function getThemeColors() {
  const res = await fetch(`${BACKEND_URL}/customize/theme-colors/`, {
    method: 'GET',
    headers: { 'accept': 'application/json' },
  });
  return res.json();
}



// Chat UI Details
export async function getChatUIDetails(widgetId: string = 'Model') {
  const res = await fetch(`${BACKEND_URL}/customize/widget/${widgetId}`, {
    method: 'GET',
    headers: { 'accept': 'application/json' },
  });
  return res.json();
}



// Update Chat UI Details
export async function updateChatUIDetails(widgetId: string = 'Model', data: {
  Name: string;
  Welcome_message: string;
  image_link: string;
  theme: {
    color_1: string;
    color_2: string;
    color_3: string;
    color_4: string;
    color_5: string;
  };
}) {
  const res = await fetch(`${BACKEND_URL}/customize/update-widget/${widgetId}`, {
    method: 'PUT',
    headers: {
      'accept': 'application/json',
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(data),
  });
  return res.json();
}




// Privacy & Cookie Endpoints
export async function getPrivacyConsent() {
  try {
    // Check if the service is healthy before making the call
    const isHealthy = await isPrivacyServiceHealthy();
    if (!isHealthy) {
      console.warn('Privacy consent service is not healthy, skipping API call');
      throw new Error('Privacy consent service temporarily unavailable');
    }



    const res = await fetch(`${BACKEND_URL}/api/v1/privacy/consent`, {
      method: 'GET',
      headers: getAuthHeaders(),
    });

    // Handle 500 errors specifically for privacy consent
    if (res.status === 500) {
      console.warn('Privacy consent API returned 500 error - server issue detected');
      throw new Error('Privacy consent service temporarily unavailable');
    }

    return handleApiResponse(res);
  } catch (error) {
    // Re-throw the error to be handled by the calling function
    throw error;
  }
}



export async function savePrivacyConsentApi(data: {
  cookie_policy_accepted: boolean;
  cache_policy_accepted: boolean;
  user_cookie_notification: boolean;
  user_cache_notification: boolean;
}) {
  const res = await fetch(`${BACKEND_URL}/api/v1/privacy/consent`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
    credentials: 'include',
  });
  // Skip auth clearing for privacy consent - it's handled gracefully in cookieUtils
  return handleApiResponse(res, true);
}



export async function removePrivacyConsent() {
  const res = await fetch(`${BACKEND_URL}/api/v1/privacy/remove`, {
    method: 'POST',
    headers: getAuthHeaders(),
  });
  return handleApiResponse(res);
}



export async function logPrivacyEventApi(event: {
  event_type: string;
  reason: string;
}) {
  const res = await fetch(`${BACKEND_URL}/api/v1/privacy/events`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(event),
    credentials: 'include',

  });
  return handleApiResponse(res);
}



export async function getPrivacyStats() {
  const res = await fetch(`${BACKEND_URL}/api/v1/privacy/stats`, {
    method: 'GET',
    headers: getAuthHeaders(),
  });
  return handleApiResponse(res);
}



export async function getPrivacyNotifications() {
  const res = await fetch(`${BACKEND_URL}/api/v1/privacy/notifications`, {
    method: 'GET',
    headers: getAuthHeaders(),
  });
  return handleApiResponse(res);
}



export async function getCookieStatus() {
  const res = await fetch(`${BACKEND_URL}/api/v1/cookie-status`, {
    method: 'GET',
    headers: getAuthHeaders(),
  });
  return handleApiResponse(res);
}



export async function clearCache() {
  const res = await fetch(`${BACKEND_URL}/api/v1/clear-cache`, {
    method: 'POST',
    headers: getAuthHeaders(),
  });
  return handleApiResponse(res);
}



// ==================== SESSION MANAGEMENT ENDPOINTS ====================



/**
 * Get all active sessions for the current user
 */
export async function getUserSessions() {
  const res = await fetch(`${BACKEND_URL}/api/v1/sessions`, {
    method: 'GET',
    headers: getAuthHeaders(),
    credentials: 'include',
  });
  return handleApiResponse(res);
}



/**
 * Refresh access token using refresh token
 */
export async function refreshToken() {
  const res = await fetch(`${BACKEND_URL}/api/v1/refresh`, {
    method: 'POST',
    headers: getAuthHeaders(),
    credentials: 'include',
  });
  return handleApiResponse(res);
}



/**
 * Logout from current session only
 */
export async function logoutCurrentSession() {
  const res = await fetch(`${BACKEND_URL}/api/v1/logout`, {
    method: 'POST',
    headers: getAuthHeaders(),
    credentials: 'include',
  });
  return handleApiResponse(res);
}



/**
 * Logout from all sessions (all devices)
 */
export async function logoutAllSessions() {
  const res = await fetch(`${BACKEND_URL}/api/v1/logout-all`, {
    method: 'POST',
    headers: getAuthHeaders(),
    credentials: 'include',
  });
  return handleApiResponse(res);
}



/**
 * Revoke a specific session by session_id
 */
export async function revokeSession(sessionId: string) {
  const formData = new FormData();
  formData.append('session_id', sessionId);



  const headers = getAuthHeaders();
  // Remove Content-Type to let browser set it for FormData
  delete (headers as Record<string, unknown>)['Content-Type'];



  const res = await fetch(`${BACKEND_URL}/api/v1/sessions/revoke`, {
    method: 'POST',
    headers,
    body: formData,
    credentials: 'include',
  });
  return handleApiResponse(res);
}



/**
 * Get current user's presence and activity
 */
export async function getMyActivity() {
  const res = await fetch(`${BACKEND_URL}/api/v1/me/activity`, {
    method: 'GET',
    headers: getAuthHeaders(),
    credentials: 'include',
  });
  return handleApiResponse(res);
}



/**
 * Get recent activity for all users (admin function)
 */
export async function getRecentActivity(limit: number = 50) {
  const res = await fetch(`${BACKEND_URL}/api/v1/recent-activity?limit=${limit}`, {
    method: 'GET',
    headers: getAuthHeaders(),
    credentials: 'include',
  });
  return handleApiResponse(res);
}



/**
 * Get current session status and information
 */
export async function getSessionStatus() {
  const res = await fetch(`${BACKEND_URL}/api/v1/session-status`, {
    method: 'GET',
    headers: getAuthHeaders(),
    credentials: 'include',
  });
  return handleApiResponse(res);
}



/**
 * Get specific user's latest session info
 */
export async function getUserLatestSession(userId: string) {
  const res = await fetch(`${BACKEND_URL}/api/v1/user_sessions/${userId}`, {
    method: 'GET',
    headers: getAuthHeaders(),
  });
  return handleApiResponse(res);
}



/**
 * Enhanced login function with device type support
 */
export async function loginWithDevice({ identifier, password, device_type = 'Web' }: {
  identifier: string;
  password: string;
  device_type?: string
}) {
  const body = { identifier, password, device_type };

  const url = `${BACKEND_URL}/api/v1/login`;

  try {
    const start = performance.now?.() ?? Date.now();
    const res = await fetchWithTimeout(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'accept': 'application/json',
      },
      body: JSON.stringify(body),
      credentials: 'include',
      timeoutMs: 10000,
    });
    const end = performance.now?.() ?? Date.now();
    if (process.env.NODE_ENV !== 'production') {
      console.log(`Auth login latency: ${(end - start).toFixed(0)}ms, status ${res.status}`);
    }

    if (!res.ok) {
      let errorMsg = 'Login failed';
      try {
        const data = await res.json();
        if (data && (data.message || data.error || data.detail)) {
          errorMsg = data.message || data.error || data.detail;
        }
      } catch {
        errorMsg = `Login failed: ${res.status} ${res.statusText}`;
      }
      throw new Error(errorMsg);
    }



    const responseData = await res.json();
    return responseData;
  } catch (error) {
    // Check if it's a network error
    if (error instanceof TypeError && error.message.includes('fetch')) {
      throw new Error('Unable to connect. Either your internet is offline or the server is temporarily unavailable. Please try again shortly.');
    }

    // Re-throw the original error
    throw error;
  }
}



// WhatsApp Bot Sessions
export async function getWhatsAppBotSessions() {
  try {
    const res = await fetch(`${getWhatsAppBotApiUrl()}/aiagent/sessions`, {
      method: 'GET',
      headers: {
        'accept': 'application/json',
      },
    });

    if (!res.ok) {
      throw new Error(`Failed to fetch WhatsApp bot sessions: ${res.status} ${res.statusText}`);
    }

    const data = await res.json();
    return data;
  } catch (error) {
    console.error('Error fetching WhatsApp bot sessions:', error);
    throw error;
  }
}



// Get individual WhatsApp session details
export async function getWhatsAppBotSession(sessionId: string) {
  try {
    const encodedSessionId = encodeURIComponent(sessionId);
    const res = await fetch(`${getWhatsAppBotApiUrl()}/aiagent/session/${encodedSessionId}`, {
      method: 'GET',
      headers: {
        'accept': 'application/json',
      },
    });

    if (!res.ok) {
      throw new Error(`Failed to fetch WhatsApp bot session: ${res.status} ${res.statusText}`);
    }

    const data = await res.json();
    return data;
  } catch (error) {
    console.error('Error fetching WhatsApp bot session:', error);
    return null; // Return null instead of throwing to prevent UI crash
  }
}



// Delete a WhatsApp session by session_id
export async function deleteWhatsAppBotSession(sessionId: string) {
  try {
    const encodedSessionId = encodeURIComponent(sessionId);
    const res = await fetch(`${getWhatsAppBotApiUrl()}/aiagent/session/${encodedSessionId}`, {
      method: 'DELETE',
      headers: {
        'accept': 'application/json',
      },
    });

    if (!res.ok) {
      throw new Error(`Failed to delete WhatsApp bot session: ${res.status} ${res.statusText}`);
    }

    const data = await res.json();
    return data;
  } catch (error) {
    console.error('Error deleting WhatsApp bot session:', error);
    throw error;
  }
}



// Telegram Bot Sessions
async function getTelegramBotSessions(limit: number = 100, skip: number = 0) {
  try {
    const res = await fetch(`https://telegram-aiagent.mobiloitte.io/chat/sessions?limit=${limit}&skip=${skip}`, {
      method: 'GET',
      headers: {
        'accept': 'application/json',
      },
      // Short timeout to avoid blocking UI
    });

    if (!res.ok) {
      console.warn(`Telegram API responded with ${res.status}`);
      return [];
    }

    return await res.json();
  } catch (error) {
    console.warn('Failed to fetch Telegram sessions:', error);
    return [];
  }
}

export { getTelegramBotSessions };



// Get individual Telegram session details
async function getTelegramBotSession(sessionId: string) {
  try {
    const encodedSessionId = encodeURIComponent(sessionId);
    const res = await fetch(`https://telegram-aiagent.mobiloitte.io/chat/session/${encodedSessionId}`, {
      method: 'GET',
      headers: {
        'accept': 'application/json',
      },
    });

    if (!res.ok) {
      console.warn(`Telegram details API responded with ${res.status}`);
      return null;
    }

    return await res.json();
  } catch (error) {
    console.warn('Failed to fetch Telegram session details:', error);
    return null;
  }
}

export { getTelegramBotSession };

// Instagram API functions
export async function getInstagramUsers(limit: number = 100, days: number = 7) {
  try {
    const response = await fetchWithTimeout(
      `https://instabot-aiagent.mobiloitte.io/chat/users?limit=${limit}&days=${days}`,
      {
        method: 'GET',
        headers: {
          'accept': 'application/json',
          ...getAuthHeaders(),
        },
      }
    );

    if (!response.ok) {
      console.warn(`Instagram users API responded with ${response.status}`);
      return { users: [], total_count: 0 };
    }

    return await response.json();
  } catch (error) {
    console.warn('Failed to fetch Instagram users:', error);
    return { users: [], total_count: 0 };
  }
}

export async function getInstagramChatHistory(userId: string, limit: number = 50) {
  try {
    const response = await fetchWithTimeout(
      `https://instabot-aiagent.mobiloitte.io/chat/history/${userId}?limit=${limit}`,
      {
        method: 'GET',
        headers: {
          'accept': 'application/json',
          ...getAuthHeaders(),
        },
      }
    );

    if (!response.ok) {
      console.warn(`Instagram history API responded with ${response.status}`);
      return { messages: [], total_messages: 0 };
    }

    return await response.json();
  } catch (error) {
    console.warn('Failed to fetch Instagram history:', error);
    return { messages: [], total_messages: 0 };
  }
}

// Instagram Feedback API functions
export async function getInstagramFeedback(limit: number = 50) {
  const response = await fetchWithTimeout(
    `https://instabot-aiagent.mobiloitte.io/feedback/get?limit=${limit}`,
    {
      method: 'GET',
      headers: {
        'accept': 'application/json',
        ...getAuthHeaders(),
      },
    }
  );

  if (!response.ok) {
    throw new Error(`Failed to fetch Instagram feedback: ${response.status} ${response.statusText}`);
  }

  return response.json();
}

export async function getInstagramFeedbackStats() {
  const response = await fetchWithTimeout(
    `https://instabot-aiagent.mobiloitte.io/feedback/stats`,
    {
      method: 'GET',
      headers: {
        'accept': 'application/json',
        ...getAuthHeaders(),
      },
    }
  );

  if (!response.ok) {
    throw new Error(`Failed to fetch Instagram feedback stats: ${response.status} ${response.statusText}`);
  }

  return response.json();
}

// Survey Management
export async function createSurvey(data: {
  title: string;
  description?: string;
  department?: string;
  questions?: Array<{
    text: string;
    type: string;
    options?: string[];
  }>;
}): Promise<{ survey_id: string; public_link: string; message?: string }> {
  const res = await fetch(`${BACKEND_URL}/api/v1/survey/create`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify({
      title: data.title,
      description: data.description || '',
      department: data.department || 'all',
    }),
  });
  return handleApiResponse(res);
}

export async function sendSurveyEmail(data: {
  survey_id: string;
  recipient_email: string;
  subject?: string;
  message?: string;
}) {
  const res = await fetch(`${BACKEND_URL}/api/v1/survey/send-email`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify({
      recipient_email: data.recipient_email,
      survey_id: data.survey_id,
    }),
  });
  return handleApiResponse(res);
}

// Employee Management
export async function getEmployees(page: number = 1, size: number = 10) {
  const params = new URLSearchParams();
  params.append('page', page.toString());
  params.append('size', size.toString());

  const res = await fetch(`${BACKEND_URL}/api/v1/employees/?${params.toString()}`, {
    method: 'GET',
    headers: getAuthHeaders(),
  });
  return handleApiResponse(res);
}

// Customer Management
export async function getCustomers(page: number = 1, size: number = 10) {
  const params = new URLSearchParams();
  params.append('page', page.toString());
  params.append('size', size.toString());

  const res = await fetch(`${BACKEND_URL}/api/v1/customers/?${params.toString()}`, {
    method: 'GET',
    headers: getAuthHeaders(),
  });
  return handleApiResponse(res);
}

// Survey Feedback Management
export async function getAllSurveyFeedback() {
  try {
    const res = await fetch(`${BACKEND_URL}/api/v1/survey/feedback`, {
      method: 'GET',
      headers: getAuthHeaders(),
    });

    // Handle 404 specifically - endpoint may not exist yet
    if (res.status === 404) {
      console.warn('Survey feedback endpoint not found (404). Returning empty data. Endpoint:', `${BACKEND_URL}/api/v1/survey/feedback`);
      return { feedbacks: [] };
    }

    return handleApiResponse(res);
  } catch (error) {
    // If it's a network error or other issue, log it and return empty data
    console.error('Error fetching survey feedback:', error);
    // Return empty structure to prevent UI breakage
    return { feedbacks: [] };
  }
}

export async function submitSurveyFeedback(
  surveyId: string,
  data: {
    email: string;
    rating: number;
    comment: string;
  }
) {
  // Public survey submissions don't require authentication
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  };

  const requestBody = {
    survey_id: surveyId,
    email: data.email,
    rating: data.rating,
    comment: data.comment,
  };

  // Try multiple endpoint patterns
  const endpoints = [
    `${BACKEND_URL}/api/v1/survey/feedback`, // Main endpoint
    `${BACKEND_URL}/api/v1/survey/${surveyId}/feedback`, // With survey ID in path
    `${BACKEND_URL}/api/v1/survey/submit`, // Alternative endpoint name
    `${BACKEND_URL}/api/v1/survey/${surveyId}/submit`, // With survey ID and submit action
  ];

  // let lastError: Error | null = null; // lastError unused

  for (const endpoint of endpoints) {
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers,
        body: JSON.stringify(requestBody),
      });

      if (res.ok) {
        return handleApiResponse(res);
      }

      // If not 404, it might be a different error (400, 500, etc.) - throw it
      if (res.status !== 404) {
        return handleApiResponse(res);
      }

      // If 404, try next endpoint
      console.warn(`Endpoint ${endpoint} returned 404, trying next...`);
    } catch (error) {
      // const lastError = error instanceof Error ? error : new Error(String(error)); // lastError unused
      console.warn(`Error trying endpoint ${endpoint}:`, error);
      // Continue to next endpoint
    }
  }

  // All endpoints failed
  const errorMessage = `Survey feedback submission failed. Tried endpoints: ${endpoints.join(', ')}. Please ensure the backend API endpoint is implemented.`;
  console.error(errorMessage);
  throw new Error(errorMessage);
}

export async function deleteSurveyFeedback(feedbackId: string) {
  const res = await fetch(`${BACKEND_URL}/api/v1/survey/feedback/${feedbackId}`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  });
  return handleApiResponse(res);
}