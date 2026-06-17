"use client";

import { useSidebar } from "@/context/SidebarContext";
import { useAuth } from "@/hooks/useAuth";
import { useTheme } from "@/context/ThemeContext";
import { getBackgroundStyle } from "@/utils/glamourTheme";
import AppHeader from "@/layout/AppHeader";
import AppSidebar from "@/layout/AppSidebar";
import MobileBottomNav from "@/layout/MobileBottomNav"; // Import MobileBottomNav
import Backdrop from "@/layout/Backdrop";
// Removed old FloatingChat - using new JavaScript bundle chatbot
import React, { useEffect } from "react";


import { usePathname } from "next/navigation";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { theme } = useTheme();
  const { isExpanded, isHovered, isMobileOpen } = useSidebar();
  const { isLoading, user } = useAuth();
  const pathname = usePathname(); // Get current path
  // const colors = getGlamourColors(theme);

  // Chatbot logic removed from Admin Layout as it should only appear on the Landing Page



  // Dynamic class for main content margin based on sidebar state
  const mainContentMargin = isMobileOpen
    ? "ml-0"
    : isExpanded || isHovered
      ? "lg:ml-[290px]"
      : "lg:ml-[90px]";

  // Show loading while checking authentication
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="h-8 w-8 border-2 border-[#D4AF37] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen xl:flex" style={getBackgroundStyle(theme)}>
      {/* Sidebar and Backdrop */}
      <AppSidebar />
      <MobileBottomNav /> {/* Add Mobile Bottom Nav */}
      <Backdrop />
      {/* Main Content Area */}
      <div
        className={`flex-1 transition-all  duration-300 ease-in-out ${mainContentMargin} overflow-hidden `}
        style={{ background: "transparent" }}
      >
        {/* Header */}

        <AppHeader />

        {/* Page Content */}
        <div className="p-4 mx-auto max-w-(--breakpoint-2xl) md:p-6 min-h-screen" style={{ background: "transparent", paddingBottom: "12rem" }}>{children}</div>
      </div>


    </div>
  );
}
