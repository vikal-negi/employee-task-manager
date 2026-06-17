"use client";

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import { useAuth } from '@/hooks/useAuth';
import { useTheme } from '@/context/ThemeContext';
import { getBackgroundStyle } from '@/utils/glamourTheme';
import DashboardHeader from '@/components/header/DashboardHeader';
import { Users, RefreshCw, Bell } from 'lucide-react';

const ESSPortalDashboard = dynamic(() => import('@/components/ess-portal/ESSPortalDashboard'), {
  ssr: false,
  loading: () => <div className="flex justify-center items-center h-64">Loading...</div>
});

export default function ESSPortalPage() {
  const { isLoading } = useAuth();
  const { theme } = useTheme();
  const [showNotifications, setShowNotifications] = useState(false);

  // Sample notifications data
  const notifications = [
    {
      id: 1,
      title: "Leave Request Approved",
      message: "Your annual leave request for Dec 15-20 has been approved by your manager.",
      time: "2 hours ago",
      type: "success"
    },
    {
      id: 2,
      title: "Payslip Available",
      message: "Your November 2024 payslip is now available for download.",
      time: "1 day ago",
      type: "info"
    },
    {
      id: 3,
      title: "Expense Claim Pending",
      message: "Your travel expense claim is pending manager approval.",
      time: "3 days ago",
      type: "warning"
    }
  ];

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="h-8 w-8 border-2 border-sky-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen overflow-hidden" style={getBackgroundStyle(theme)}>
      <div className="relative z-10 w-full p-4 sm:p-6 lg:p-8 space-y-8">
        <DashboardHeader
          title="Employee Self Service Portal"
          subtitle="Advanced employee self-service system with intelligent workflow automation, comprehensive HR services management, and enterprise-grade security for multinational operations."
          icon={Users}
          breadcrumbs={[{ label: 'Home', href: '/Home' }, { label: 'ESS Portal' }]}
          badges={['Smart Workflows', 'Auto Processing', 'Compliance Ready']}
          actions={(
            <>
              <div className="relative">
                <button
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="relative p-3 rounded-2xl backdrop-blur-sm border text-white hover:bg-white/30 transition-all duration-200 hover:scale-105"
                  style={{
                    background: theme === "dark" ? "rgba(212,175,55,0.2)" : "rgba(255,255,255,0.2)",
                    borderColor: theme === "dark" ? "rgba(212,175,55,0.3)" : "rgba(255,255,255,0.3)",
                  }}
                  title="Notifications"
                >
                  <Bell className="w-5 h-5" />
                  {notifications.length > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                      {notifications.length}
                    </span>
                  )}
                </button>

                {/* Notifications Dropdown */}
                {showNotifications && (
                  <div className="absolute right-0 mt-3 w-80 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 z-50 backdrop-blur-xl">
                    <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Notifications</h3>
                    </div>
                    <div className="max-h-96 overflow-y-auto">
                      {notifications.length > 0 ? (
                        notifications.map((notification) => (
                          <div key={notification.id} className="p-4 border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                            <div className="flex items-start gap-3">
                              <div 
                                className="w-3 h-3 rounded-full mt-2 flex-shrink-0"
                                style={{
                                  background: notification.type === 'success' ? '#22c55e' :
                                    notification.type === 'warning' ? '#eab308' : '#D4AF37'
                                }}
                              />
                              <div className="flex-1 min-w-0">
                                <h4 className="text-sm font-medium text-gray-900 dark:text-white truncate">{notification.title}</h4>
                                <p className="text-xs text-gray-600 dark:text-gray-400 mt-1 line-clamp-2">{notification.message}</p>
                                <p className="text-xs text-gray-400 dark:text-gray-500 mt-2">{notification.time}</p>
                              </div>
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="p-8 text-center">
                          <div className="text-gray-400 mb-3">
                            <Bell className="w-12 h-12 mx-auto" />
                          </div>
                          <p className="text-sm text-gray-500 dark:text-gray-400">No notifications yet</p>
                          <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">You&apos;ll see updates here when they&apos;re available</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
              <button
                onClick={() => window.location.reload()}
                className="flex items-center px-4 py-3 rounded-2xl backdrop-blur-sm border text-white hover:bg-white/30 transition-all duration-200 hover:scale-105"
                style={{
                  background: theme === "dark" ? "rgba(212,175,55,0.2)" : "rgba(255,255,255,0.2)",
                  borderColor: theme === "dark" ? "rgba(212,175,55,0.3)" : "rgba(255,255,255,0.3)",
                }}
                title="Refresh Data"
              >
                <RefreshCw className="w-5 h-5 mr-2" />
                <span className="text-sm font-medium">Refresh</span>
              </button>
            </>
          )}
        />

        <ESSPortalDashboard />
      </div>
    </div>
  );
}
