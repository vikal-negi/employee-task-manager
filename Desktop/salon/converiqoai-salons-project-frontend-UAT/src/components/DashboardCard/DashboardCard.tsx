// components/DashboardCard.tsx
"use client";
import React from "react";
import Link from "next/link";
import { useTheme } from "@/context/ThemeContext";
import { useDashboardData } from "@/hooks/useDashboardData";
import { getGlamourColors, getGlassCard, getIconWrapper, getMutedText, hoverCard, GLAMOUR_COLORS } from "@/utils/glamourTheme";
import { Settings } from "lucide-react";

type DashboardCardProps = {
  label: string;
  count: number;
  icon: React.ReactNode;
  className?: string;
  card_id?: string;
};

const DashboardCard: React.FC<DashboardCardProps> = ({ label, count, icon, className }) => {
  const { theme } = useTheme();
  const colors = getGlamourColors(theme);
  const cardStyle = getGlassCard(theme, "default");

  return (
    <div
      className={`group relative rounded-2xl p-6 flex flex-col items-center justify-center text-center min-h-[140px] sm:min-h-[160px] md:min-h-[170px] overflow-hidden transition-all duration-300 ease-out ${className || ""}`}
      style={cardStyle}
      onMouseEnter={(e) => {
        Object.assign(e.currentTarget.style, hoverCard(theme));
      }}
      onMouseLeave={(e) => {
        Object.assign(e.currentTarget.style, cardStyle);
      }}
    >
      {/* Background gradient overlay */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={theme === "dark"
          ? { background: "linear-gradient(to bottom right, transparent, transparent, rgba(212,175,55,0.1))" }
          : { background: "linear-gradient(to bottom right, transparent, transparent, rgba(212,175,55,0.08))" }
        }
      />

      {/* Icon with enhanced styling */}
      <div className="relative z-10 mb-4" style={getIconWrapper(theme)}>
        <div className="text-3xl transition-transform duration-300 group-hover:scale-110" style={{ color: colors.iconGold }}>
          {icon}
        </div>
      </div>

      {/* Count with enhanced typography */}
      <div
        className="relative z-10 text-3xl font-bold mb-2 group-hover:scale-105 transition-transform duration-300"
        style={theme === "dark"
          ? {
            background: "linear-gradient(to right, #F5E6BE, #C8B89A)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text"
          }
          : { color: colors.text }
        }
      >
        {count}
      </div>

      {/* Label with improved styling */}
      <div className="relative z-10 text-sm font-medium text-center whitespace-normal break-words max-w-full leading-relaxed transition-colors duration-300" style={getMutedText(theme)}>
        {label}
      </div>

      {/* Subtle animated border */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 blur-xl"
        style={{
          background: `linear-gradient(to right, ${GLAMOUR_COLORS.gold}33, ${GLAMOUR_COLORS.warmGold}33, ${GLAMOUR_COLORS.goldAccent}33)`
        }}
      />
    </div>
  );
};

export default DashboardCard;

// Dynamic grid for dashboard cards used across pages
export type DashboardCardItem = {
  card_id?: string;
  label: string;
  count: number;
  icon: React.ReactNode;
  href?: string;
  onClick?: () => void;
  cardClassName?: string;
};

type DashboardCardGridProps = {
  items: DashboardCardItem[];
  gridClassName?: string;
  wrapperClassName?: string;
};

export const DashboardCardGrid: React.FC<DashboardCardGridProps> = ({
  items,
  gridClassName = "grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-5 gap-2 sm:gap-4 md:gap-6 w-full max-w-screen-xl",
  wrapperClassName,
}) => {
  const { isCardEnabled, loading } = useDashboardData();

  if (loading) {
    return <div className="h-40 w-full bg-white/5 animate-pulse rounded-3xl" />;
  }

  // Filter items based on configuration gating
  const enabledItems = items.filter(item => {
    if (!item.card_id) return true; // Default to visible if no ID provided
    return isCardEnabled(item.card_id);
  });

  if (enabledItems.length === 0 && items.length > 0) {
    return (
      <div className="w-full p-8 rounded-3xl border border-dashed text-center opacity-60 bg-white/5">
        <Settings className="w-8 h-8 mx-auto mb-2 text-gold opacity-50" />
        <p className="text-sm font-medium">No dashboard modules are currently configured.</p>
        <p className="text-xs mt-1 text-gray-500">Enable modules in the Admin Control Panel to see data.</p>
      </div>
    );
  }

  return (
    <div className={wrapperClassName}>
      <div className={gridClassName}>
        {enabledItems.map((item, idx) => {
          const card = (
            <DashboardCard
              key={`${item.label}-${idx}`}
              label={item.label}
              count={item.count}
              icon={item.icon}
              className={item.cardClassName}
            />
          );

          if (item.href) {
            return (
              <Link href={item.href} key={`${item.label}-${idx}`} style={{ cursor: "pointer" }}>
                {card}
              </Link>
            );
          }

          if (item.onClick) {
            return (
              <button key={`${item.label}-${idx}`} onClick={item.onClick} style={{ cursor: "pointer" }} className="text-left">
                {card}
              </button>
            );
          }

          return (
            <div key={`${item.label}-${idx}`} style={{ cursor: "default" }}>
              {card}
            </div>
          );
        })}
      </div>
    </div>
  );
};
