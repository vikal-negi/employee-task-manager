'use client';
import React, { useState, useRef, useEffect } from 'react';
import Image from "next/image";
import Link from "next/link";
import { useTheme } from '@/context/ThemeContext';
import { inter, playfair } from '@/utils/glamourTheme';

type DashboardHeaderProps = {
  title: string;
  subtitle?: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  iconColor?: string;
  gradientFrom?: string;
  gradientTo?: string;
  actions?: React.ReactNode;
  showHelp?: boolean;
  onHelpToggle?: () => void;
  helpContent?: React.ReactNode;
  breadcrumbs?: Array<{ label: string; href?: string }>;
  badges?: string[];
  meta?: React.ReactNode;
  variant?: 'default' | 'minimal' | 'hero';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
};

export default function DashboardHeader({
  title,
  subtitle,
  icon: Icon,
  iconColor = "text-white",
  actions,
  showHelp = false,
  onHelpToggle,
  helpContent,
  breadcrumbs,
  badges,
  meta,
  variant = 'hero',
  size = 'lg',
  className = ''
}: DashboardHeaderProps) {
  const { theme } = useTheme();
  const [isHelpVisible, setIsHelpVisible] = useState(showHelp);
  const helpRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);

  // Enhanced breadcrumb data
  const defaultBreadcrumbs = [
    { label: 'Home', href: '/dashboard' },
    { label: title }
  ];
  const finalBreadcrumbs = breadcrumbs || defaultBreadcrumbs;

  // Handle help toggle with smooth animation
  const handleHelpToggle = () => {
    setIsHelpVisible(!isHelpVisible);
    onHelpToggle?.();
  };

  // Handle keyboard navigation
  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Escape' && isHelpVisible) {
      setIsHelpVisible(false);
      onHelpToggle?.();
    }
  };

  // Focus management for accessibility
  useEffect(() => {
    if (isHelpVisible && helpRef.current) {
      helpRef.current.focus();
    }
  }, [isHelpVisible]);

  // Variant-based styling
  const getVariantStyles = () => {
    switch (variant) {
      case 'minimal':
        return {
          container: theme === 'dark'
            ? `bg-[rgba(18,18,20,0.65)] border-[rgba(255,255,255,0.05)] shadow-theme-sm`
            : 'bg-white border border-gray-200 shadow-theme-sm',
          content: 'p-0.5',
          title: theme === 'dark' ? 'text-sm sm:text-base font-bold text-[#F5E6BE]' : 'text-sm sm:text-base font-bold text-gray-900',
          subtitle: theme === 'dark' ? 'text-[#C8B89A]' : 'text-gray-600',
          breadcrumb: theme === 'dark' ? 'text-[#988C76]' : 'text-gray-500',
          icon: theme === 'dark' ? 'bg-[rgba(18,18,20,0.65)] text-[#C3A878]' : 'bg-gray-100 text-gray-700'
        };
      default:
        return {
          container: theme === 'dark'
            ? 'bg-gradient-to-br from-[#050505] via-[#161616] to-[#2A2623]'
            : 'bg-gradient-to-br from-[#C8A45A] via-[#C0913F] to-[#B37A24]',
          content: 'p-6 lg:p-10',
          title: 'text-white',
          subtitle: 'text-white/90',
          breadcrumb: 'text-white/80',
          icon: 'bg-white/20 text-white border-white/30'
        };
    }
  };

  const styles = getVariantStyles();

  // Size-based styling
  const getSizeStyles = () => {
    switch (size) {
      case 'sm':
        return {
          content: 'p-4 lg:p-6',
          title: 'text-xl sm:text-2xl font-bold',
          subtitle: 'text-sm sm:text-base',
          icon: 'w-10 h-10 sm:w-12 sm:h-12',
          iconSize: 'w-5 h-5 sm:w-6 sm:h-6'
        };
      case 'md':
        return {
          content: 'p-6 lg:p-8',
          title: 'text-2xl sm:text-3xl lg:text-4xl font-bold',
          subtitle: 'text-base sm:text-lg',
          icon: 'w-12 h-12 sm:w-14 sm:h-14',
          iconSize: 'w-6 h-6 sm:w-7 sm:h-7'
        };
      default:
        return {
          content: 'p-6 lg:p-8',
          title: 'text-2xl sm:text-3xl lg:text-4xl font-bold',
          subtitle: 'text-base sm:text-lg',
          icon: 'w-12 h-12 sm:w-14 sm:h-14',
          iconSize: 'w-6 h-6 sm:w-7 sm:h-7'
        };
    }
  };

  const sizeStyles = getSizeStyles();

  return (
    <header
      ref={headerRef}
      className={`relative overflow-hidden rounded-3xl shadow-xl border border-transparent mb-8 ${styles.container} ${className}`}
      onKeyDown={handleKeyDown}
      role="banner"
      aria-label={`Page header for ${title}`}
    >
      {/* Enhanced Background Pattern */}
      {variant !== 'minimal' && (
        <div className="absolute inset-0">
          {/* Subtle geometric pattern */}
          <svg className="absolute inset-0 w-full h-full opacity-10" viewBox="0 0 100 100" preserveAspectRatio="none">
            <defs>
              <pattern
                id={`pattern-${title.toLowerCase().replace(/\s+/g, '-')}`}
                x="0" y="0"
                width="40" height="40"
                patternUnits="userSpaceOnUse"
              >
                <circle cx="20" cy="20" r="1.5" fill="rgba(255,255,255,0.1)" />
                <circle cx="0" cy="0" r="0.5" fill="rgba(255,255,255,0.05)" />
                <circle cx="40" cy="0" r="0.5" fill="rgba(255,255,255,0.05)" />
                <circle cx="0" cy="40" r="0.5" fill="rgba(255,255,255,0.05)" />
                <circle cx="40" cy="40" r="0.5" fill="rgba(255,255,255,0.05)" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill={`url(#pattern-${title.toLowerCase().replace(/\s+/g, '-')})`} />
          </svg>

          {/* Watermark logo for brand recognition */}
          <div className="absolute inset-0 pointer-events-none select-none">
            <div className="absolute right-8 top-8 opacity-5">
              <Image
                src="/images/logo/mobiloitte_logo.png"
                alt="GlowBar Salon watermark"
                width={192}
                height={192}
                className="w-48 h-48 object-contain"
                priority
              />
            </div>
          </div>
        </div>
      )}

      <div className={`relative z-10 ${sizeStyles.content}`}>
        {/* Enhanced Breadcrumb Navigation */}
        <nav
          className="flex items-center text-sm flex-shrink-0 mb-2 lg:mb-3"
          aria-label="Breadcrumb"
        >
          <ol className="flex items-center space-x-2">
            {finalBreadcrumbs.map((crumb, index) => (
              <li key={index} className="flex items-center">
                {index > 0 && (
                  <svg
                    className="w-4 h-4 mx-2 text-white opacity-60"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                )}
                {crumb.href ? (
                  <Link
                    href={crumb.href}
                    className={`hover:opacity-100 transition-opacity duration-200 font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent rounded-md px-1 py-0.5 ${styles.breadcrumb} ${inter.className}`}
                    aria-label={`Navigate to ${crumb.label}`}
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className={`font-semibold ${styles.breadcrumb} ${inter.className}`}>
                    {crumb.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        {/* Main Header Content */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 lg:gap-6">
          {/* Enhanced Icon with Better Accessibility */}
          <div className="relative flex-shrink-0">
            <div
              className={`${sizeStyles.icon} rounded-2xl ${styles.icon} backdrop-blur-sm border flex items-center justify-center shadow-xl transition-all duration-300 hover:scale-105 focus-within:ring-2 focus-within:ring-white/50 focus-within:ring-offset-2 focus-within:ring-offset-transparent`}
              role="img"
              aria-label={`${title} section icon`}
            >
              {Icon && <Icon className={`${sizeStyles.iconSize} ${iconColor}`} />}
            </div>
            {/* Subtle animation ring */}
            {variant !== 'minimal' && (
              <div className="absolute inset-0 rounded-2xl border-2 border-white/20 animate-pulse" />
            )}
          </div>

          <div className="min-w-0 flex-1">
            <h1 className={`${styles.title} ${sizeStyles.title} ${playfair.className} mb-2 flex items-center gap-3 flex-wrap`}>
              <span className="break-words">{title}</span>
              {onHelpToggle && (
                <button
                  onClick={handleHelpToggle}
                  className={`p-2 rounded-xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-white/50 focus:ring-offset-2 focus:ring-offset-transparent ${isHelpVisible
                    ? "bg-white/20 text-white shadow-lg"
                    : "text-white/70 hover:text-white hover:bg-white/10"
                    }`}
                  title={isHelpVisible ? "Hide Quick Tips" : "Show Quick Tips"}
                  aria-label={isHelpVisible ? "Hide Quick Tips" : "Show Quick Tips"}
                  aria-expanded={isHelpVisible}
                >
                  <svg
                    className="w-5 h-5 sm:w-6 sm:h-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </button>
              )}
            </h1>
            {subtitle && (
              <p className={`${styles.subtitle} ${sizeStyles.subtitle} max-w-3xl leading-relaxed`}>
                {subtitle}
              </p>
            )}
          </div>

          {/* Action Buttons with Better Spacing */}
          {actions && (
            <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0 mt-4 sm:mt-0">
              {actions}
            </div>
          )}
        </div>

        {/* Hero Badges */}
        {badges && badges.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {badges.map((badge) => (
              <span
                key={badge}
                className={`px-3 py-1 rounded-full border text-[0.6rem] tracking-[0.35em] uppercase bg-white/10 border-white/30 text-white ${inter.className}`}
              >
                {badge}
              </span>
            ))}
          </div>
        )}

        {/* Meta info */}
        {meta && (
          <div className={`mt-4 text-xs ${inter.className}`} style={{ color: 'rgba(255,255,255,0.85)' }}>
            {meta}
          </div>
        )}

        {/* Enhanced Help Content with Better UX */}
        {isHelpVisible && helpContent && (
          <div
            ref={helpRef}
            className="mt-8 p-6 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 focus:outline-none"
            tabIndex={-1}
            role="region"
            aria-label="Quick Tips"
            aria-live="polite"
          >
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-lg font-semibold text-white">Quick Tips</h3>
              <button
                onClick={handleHelpToggle}
                className="p-1 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-white/50"
                aria-label="Close Quick Tips"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="text-white/90">
              {helpContent}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
