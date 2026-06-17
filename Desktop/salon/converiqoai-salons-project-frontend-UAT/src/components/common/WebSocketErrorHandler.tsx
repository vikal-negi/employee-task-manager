"use client";

import { useEffect } from 'react';

const shouldSuppressMessage = (input: unknown) => {
  if (typeof input !== "string") return false;
  if (input.includes("WebSocket connection to") && input.includes("webpack-hmr")) {
    return true;
  }
  if (input.includes("use-websocket.js")) {
    return true;
  }
  return false;
};

export default function WebSocketErrorHandler() {
  useEffect(() => {
    // Suppress WebSocket connection errors in development
    const originalError = console.error;
    const originalWarn = console.warn;

    console.error = (...args) => {
      if (shouldSuppressMessage(args[0])) {
        return;
      }
      originalError.apply(console, args);
    };

    console.warn = (...args) => {
      if (shouldSuppressMessage(args[0])) {
        return;
      }
      originalWarn.apply(console, args);
    };

    // Handle WebSocket errors globally
    const handleWebSocketError = (event: Event) => {
      let message: unknown = null;

      if ("message" in event && typeof (event as ErrorEvent).message === "string") {
        message = (event as ErrorEvent).message;
      } else if ("reason" in event) {
        const reason = (event as PromiseRejectionEvent).reason;
        message = typeof reason === "string" ? reason : reason?.message;
      }

      if (shouldSuppressMessage(message)) {
        event.stopPropagation();
        event.preventDefault();
      }
    };

    window.addEventListener('error', handleWebSocketError, true);
    window.addEventListener('unhandledrejection', handleWebSocketError, true);

    // Cleanup function
    return () => {
      console.error = originalError;
      console.warn = originalWarn;
      window.removeEventListener('error', handleWebSocketError, true);
      window.removeEventListener('unhandledrejection', handleWebSocketError, true);
    };
  }, []);

  return null;
}
