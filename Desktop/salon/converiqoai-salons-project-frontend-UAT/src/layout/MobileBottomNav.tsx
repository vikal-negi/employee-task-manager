import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSidebar } from "@/context/SidebarContext";
import { useTheme } from "@/context/ThemeContext";
import { getGlamourColors } from "@/utils/glamourTheme";
import {
    LayoutDashboard,
    Calendar,
    Users,
    Menu,
    X
} from "lucide-react";

export default function MobileBottomNav() {
    const pathname = usePathname();
    const { isMobileOpen, setMobileOpen } = useSidebar();
    const { theme } = useTheme();
    const colors = getGlamourColors(theme);

    const isActive = (path: string) => pathname === path || pathname?.startsWith(path + "/");

    return (
        <div
            className="fixed bottom-0 left-0 right-0 z-[1000] lg:hidden pb-6"
            style={{
                background: theme === 'dark' ? "rgba(18, 18, 18, 0.95)" : "rgba(255, 255, 255, 0.95)",
                backdropFilter: "blur(12px)",
                borderTop: `1px solid ${colors.border}`,
                boxShadow: "0 -4px 20px rgba(0,0,0,0.05)"
            }}
        >
            <div className="flex justify-around items-center h-16 px-2">
                {/* Dashboard */}
                <Link
                    href="/dashboard"
                    className="flex flex-col items-center justify-center w-full h-full gap-1"
                    style={{
                        color: isActive('/dashboard') ? colors.gold : colors.textMuted
                    }}
                >
                    <LayoutDashboard size={20} strokeWidth={isActive('/dashboard') ? 2.5 : 2} />
                    <span className="text-[10px] font-medium">Home</span>
                </Link>

                {/* Appointments */}
                <Link
                    href="/appointments"
                    className="flex flex-col items-center justify-center w-full h-full gap-1"
                    style={{
                        color: isActive('/appointments') ? colors.gold : colors.textMuted
                    }}
                >
                    <Calendar size={20} strokeWidth={isActive('/appointments') ? 2.5 : 2} />
                    <span className="text-[10px] font-medium">Calendar</span>
                </Link>

                {/* Clients/Leads */}
                <Link
                    href="/leads"
                    className="flex flex-col items-center justify-center w-full h-full gap-1"
                    style={{
                        color: isActive('/leads') ? colors.gold : colors.textMuted
                    }}
                >
                    <Users size={20} strokeWidth={isActive('/leads') ? 2.5 : 2} />
                    <span className="text-[10px] font-medium">Clients</span>
                </Link>

                {/* Menu Toggle */}
                <button
                    onClick={() => setMobileOpen(!isMobileOpen)}
                    className="flex flex-col items-center justify-center w-full h-full gap-1 transition-colors"
                    style={{
                        color: isMobileOpen ? colors.gold : colors.textMuted
                    }}
                >
                    {isMobileOpen ? (
                        <X size={20} strokeWidth={2.5} />
                    ) : (
                        <Menu size={20} strokeWidth={2} />
                    )}
                    <span className="text-[10px] font-medium">{isMobileOpen ? "Close" : "Menu"}</span>
                </button>
            </div>
        </div>
    );
}
