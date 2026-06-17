'use client';

import { useCallback, useState } from 'react';
import { useRouter } from 'next/navigation';
import AuthService from '@/services/AuthService';

export function useSignInRedirect() {
  const router = useRouter();
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSignIn = useCallback(async () => {
    if (isProcessing) return;
    setIsProcessing(true);

    const authService = AuthService.getInstance();

    try {
      if (authService.isAuthenticated()) {
        await authService.logout();
      } else {
        router.push('/signin');
      }
    } catch (error) {
      console.warn('Sign-in redirect fallback triggered:', error);
      authService.forceLocalLogout();
      router.push('/signin');
    } finally {
      setIsProcessing(false);
    }
  }, [isProcessing, router]);

  return { handleSignIn, isProcessing };
}

