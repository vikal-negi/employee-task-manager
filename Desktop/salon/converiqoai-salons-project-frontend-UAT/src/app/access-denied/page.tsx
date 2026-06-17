"use client";
import { useSearchParams, useRouter } from 'next/navigation';
import { useEffect, useState, Suspense } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

// Component that uses useSearchParams
const AccessDeniedContent = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [countdown, setCountdown] = useState(10);

  const route = searchParams?.get('route') || 'Unknown Route';
  const message = searchParams?.get('message') || 'You do not have permission to view this page.';

  // Handle countdown timer
  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Handle navigation when countdown reaches 0
  useEffect(() => {
    if (countdown === 0) {
      router.push('/');
    }
  }, [countdown, router]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-brand-50 dark:bg-gray-950 font-['Inter']">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="max-w-md w-full space-y-8 p-10 bg-white dark:bg-gray-900 rounded-[32px] shadow-[0_30px_100px_-40px_rgba(0,0,0,0.1)] border border-brand-100 dark:border-gray-800"
      >
        <div className="text-center">
          {/* Access Denied Icon */}
          <motion.div
            initial={{ rotate: -10, scale: 0.8 }}
            animate={{ rotate: 0, scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="mx-auto flex items-center justify-center h-20 w-20 rounded-full bg-red-50 dark:bg-red-950/30"
          >
            <svg
              className="h-10 w-10 text-red-500 dark:text-red-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 15v2m0 0v3m0-3h3m-3 0H9m12-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </motion.div>

          <h2 className="mt-8 text-3xl font-bold font-heading text-gray-900 dark:text-white">
            Access Restricted
          </h2>

          <p className="mt-3 text-sm text-gray-500 dark:text-gray-400 leading-relaxed max-w-[280px] mx-auto">
            {message}
          </p>

          <div className="mt-6 p-5 bg-brand-50/50 dark:bg-gray-800/50 border border-brand-100 dark:border-gray-700 rounded-2xl">
            <p className="text-xs uppercase tracking-widest text-brand-500 font-bold">
              Requested Route
            </p>
            <p className="text-sm text-gray-700 dark:text-gray-300 mt-1 font-medium italic">
              {route}
            </p>
          </div>

          <div className="mt-8 space-y-4">
            <Link
              href="/"
              className="w-full flex justify-center py-3.5 px-6 border border-transparent rounded-full shadow-lg shadow-brand-500/20 text-sm font-bold text-white bg-brand-500 hover:bg-brand-600 transition-all active:scale-95"
            >
              Return Home
            </Link>

            <button
              onClick={() => router.back()}
              className="w-full flex justify-center py-3.5 px-6 border border-brand-200 dark:border-gray-700 rounded-full text-sm font-bold text-brand-600 dark:text-brand-400 bg-white dark:bg-gray-800 hover:bg-brand-50 dark:hover:bg-gray-700 transition-all active:scale-95"
            >
              Go Back
            </button>
          </div>

          <div className="mt-8 flex items-center justify-center gap-2 text-xs text-gray-400 font-medium">
            <div className="w-1.5 h-1.5 rounded-full bg-brand-300 animate-pulse" />
            Redirecting in {countdown}s
          </div>
        </div>
      </motion.div>
    </div>
  );
};

// Loading fallback component
const AccessDeniedLoading = () => (
  <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
    <div className="max-w-md w-full space-y-8 p-8">
      <div className="text-center">
        <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-red-100 dark:bg-red-900">
          <div className="h-8 w-8 border-2 border-red-600 border-t-transparent rounded-full animate-spin"></div>
        </div>
        <h2 className="mt-6 text-3xl font-extrabold text-gray-900 dark:text-white">
          Loading...
        </h2>
      </div>
    </div>
  </div>
);

// Main component with Suspense boundary
const AccessDeniedPage = () => {
  return (
    <Suspense fallback={<AccessDeniedLoading />}>
      <AccessDeniedContent />
    </Suspense>
  );
};

export default AccessDeniedPage; 