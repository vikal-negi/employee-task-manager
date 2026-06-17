'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone } from 'lucide-react';
import { useSignInRedirect } from '@/hooks/useSignInRedirect';
import { useTenant } from '@/context/TenantContext';
import { MegaMenu } from './MegaMenu';
import { useState } from 'react';

export function Navbar() {
  const { tenant } = useTenant();
  const { handleSignIn, isProcessing } = useSignInRedirect();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Filter enabled navigation items
  const enabledNavItems = tenant.navigation.filter(item => item.enabled);

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="sticky top-0 z-50 backdrop-blur-xl shadow-sm"
        style={{
          backgroundColor: tenant.colors.background + '95',
          borderBottom: `1px solid ${tenant.colors.secondary}20`
        }}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-20 items-center justify-between">
            {/* Logo and Brand */}
            <div className="flex items-center gap-4">
              <Link href="/" className="flex items-center gap-3 group">
                <div
                  className="relative h-12 w-12 overflow-hidden rounded-xl shadow-sm group-hover:shadow-md transition-shadow duration-200"
                  style={{
                    border: `1px solid ${tenant.colors.secondary}20`,
                    backgroundColor: tenant.colors.surface
                  }}
                >
                  {tenant.logo ? (
                    <Image
                      src={tenant.logo}
                      alt={`${tenant.name} Logo`}
                      fill
                      sizes="48px"
                      className="object-contain p-2"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.style.display = 'none';
                        const parent = target.parentElement;
                        if (parent) {
                          parent.innerHTML = `<span class="flex h-full w-full items-center justify-center text-sm font-bold rounded-lg" style="color: ${tenant.colors.primary}; background-color: ${tenant.colors.primary}20;">${tenant.name
                            .split(' ')
                            .map((word) => word[0])
                            .slice(0, 2)
                            .join('')
                            .toUpperCase()}</span>`;
                        }
                      }}
                    />
                  ) : (
                    <span
                      className="flex h-full w-full items-center justify-center text-sm font-bold rounded-lg"
                      style={{
                        color: tenant.colors.primary,
                        backgroundColor: tenant.colors.primary + '20',
                        fontFamily: tenant.typography.headingFont
                      }}
                    >
                      {tenant.name
                        .split(' ')
                        .map((word) => word[0])
                        .slice(0, 2)
                        .join('')
                        .toUpperCase()}
                    </span>
                  )}
                </div>
                <div className="hidden sm:block">
                  <h1
                    className="text-lg font-bold leading-tight"
                    style={{
                      color: tenant.colors.text,
                      fontFamily: tenant.typography.headingFont
                    }}
                  >
                    {tenant.name}
                  </h1>
                  <p
                    className="text-sm leading-tight"
                    style={{
                      color: tenant.colors.textSecondary,
                      fontFamily: tenant.typography.bodyFont
                    }}
                  >
                    {tenant.tagline}
                  </p>
                </div>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              {enabledNavItems.map((item) => {
                if (item.id === 'services') {
                  return <MegaMenu key={item.id} />;
                }
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    className="text-sm font-medium transition-colors duration-200 relative group"
                    style={{
                      color: tenant.colors.text,
                      fontFamily: tenant.typography.bodyFont
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = tenant.colors.primary;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = tenant.colors.text;
                    }}
                  >
                    {item.label}
                    <span
                      className="absolute -bottom-1 left-0 w-0 h-0.5 transition-all duration-200 group-hover:w-full"
                      style={{ backgroundColor: tenant.colors.primary }}
                    ></span>
                  </Link>
                );
              })}
            </nav>

            {/* Desktop Actions */}
            <div className="hidden md:flex items-center gap-3">
              {/* Quick Contact */}
              <div className="hidden lg:flex items-center gap-2 px-3 py-2 text-sm" style={{ color: tenant.colors.textSecondary }}>
                <Phone size={16} />
                <span>(555) 123-4567</span>
              </div>

              {/* Book Now CTA */}
              {tenant.booking_enabled && (
                <button
                  type="button"
                  onClick={() => {
                    if ((window as any).mobiloliteWidgetNew) {
                      const container = document.getElementById('mobilolite-new-container');
                      if (container && container.classList.contains('minimized')) {
                        (window as any).mobiloliteWidgetNew.toggleMinimize();
                      }
                      (window as any).mobiloliteWidgetNew.showBookMeetingFormInChat();
                    }
                  }}
                  className="inline-flex items-center px-6 py-2 text-sm font-semibold rounded-lg transition-colors duration-200 shadow-sm"
                  style={{
                    backgroundColor: tenant.colors.primary,
                    color: tenant.colors.accent,
                    fontFamily: tenant.typography.bodyFont
                  }}
                >
                  Book Now
                </button>
              )}

              {/* Sign In */}
              <button
                type="button"
                onClick={handleSignIn}
                disabled={isProcessing}
                className="inline-flex items-center px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-200"
                style={{
                  color: tenant.colors.text,
                  backgroundColor: tenant.colors.surface,
                  border: `1px solid ${tenant.colors.secondary}30`,
                  fontFamily: tenant.typography.bodyFont
                }}
              >
                {isProcessing ? (
                  <div
                    className="w-4 h-4 border-2 rounded-full animate-spin mr-2"
                    style={{
                      borderColor: tenant.colors.secondary + '30',
                      borderTopColor: tenant.colors.primary
                    }}
                  ></div>
                ) : null}
                {isProcessing ? 'Signing In...' : 'Sign In'}
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg transition-colors duration-200"
              style={{
                color: tenant.colors.text,
                backgroundColor: tenant.colors.surface
              }}
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden border-t"
              style={{
                borderColor: tenant.colors.secondary + '20',
                backgroundColor: tenant.colors.surface
              }}
            >
              <div className="px-4 py-6 space-y-4">
                {/* Mobile Navigation Links */}
                <nav className="space-y-2">
                  {enabledNavItems.map((item) => (
                    <Link
                      key={item.id}
                      href={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block px-4 py-3 text-base font-medium rounded-lg transition-colors duration-200"
                      style={{
                        color: tenant.colors.text,
                        fontFamily: tenant.typography.bodyFont
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = tenant.colors.primary + '10';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = 'transparent';
                      }}
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>

                {/* Mobile Contact */}
                <div className="pt-4 border-t space-y-3" style={{ borderColor: tenant.colors.secondary + '20' }}>
                  <div className="flex items-center gap-3 px-4 py-3">
                    <Phone size={18} style={{ color: tenant.colors.primary }} />
                    <span style={{ color: tenant.colors.text, fontFamily: tenant.typography.bodyFont }}>
                      (555) 123-4567
                    </span>
                  </div>

                  {tenant.booking_enabled && (
                    <button
                      type="button"
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        if ((window as any).mobiloliteWidgetNew) {
                          const container = document.getElementById('mobilolite-new-container');
                          if (container && container.classList.contains('minimized')) {
                            (window as any).mobiloliteWidgetNew.toggleMinimize();
                          }
                          (window as any).mobiloliteWidgetNew.showBookMeetingFormInChat();
                        }
                      }}
                      className="block w-full text-center px-4 py-3 text-base font-semibold rounded-lg transition-colors duration-200"
                      style={{
                        backgroundColor: tenant.colors.primary,
                        color: tenant.colors.accent,
                        fontFamily: tenant.typography.bodyFont
                      }}
                    >
                      Book Now
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={handleSignIn}
                    disabled={isProcessing}
                    className="w-full flex items-center justify-center px-4 py-3 text-base font-medium rounded-lg transition-colors duration-200"
                    style={{
                      color: tenant.colors.text,
                      backgroundColor: tenant.colors.surface,
                      border: `1px solid ${tenant.colors.secondary}30`,
                      fontFamily: tenant.typography.bodyFont
                    }}
                  >
                    {isProcessing ? (
                      <div
                        className="w-5 h-5 border-2 rounded-full animate-spin mr-3"
                        style={{
                          borderColor: tenant.colors.secondary + '30',
                          borderTopColor: tenant.colors.primary
                        }}
                      ></div>
                    ) : null}
                    {isProcessing ? 'Signing In...' : 'Sign In'}
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-25 z-40 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </>
  );
}

