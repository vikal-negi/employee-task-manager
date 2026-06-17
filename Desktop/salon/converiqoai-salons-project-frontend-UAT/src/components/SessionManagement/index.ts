// Session Management - Re-exports
// This file maintains backward compatibility with existing imports

export * from './types';
export { default as useSessionApi, getAuthHeaders } from './useSessionApi';

// The main component remains at src/components/SessionManagement.tsx for now
// This structure allows gradual migration to the modular pattern
