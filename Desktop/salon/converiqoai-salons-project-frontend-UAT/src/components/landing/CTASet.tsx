'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { useTenant } from '@/context/TenantContext';

const secondaryCTAs = [
  { label: 'Offers & Packages', href: '#pricing' },
  { label: 'Memberships', href: '#pricing' },
  { label: 'Bridal / Special Services', href: '#pricing' },
  { label: 'Customer Support', href: '#support' },
  { label: 'Feedback', href: '#support' },
  { label: 'Talk to Front Desk', href: '#support' },
];

export function CTASet() {
  const { tenant } = useTenant();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (
        menuOpen &&
        menuRef.current &&
        !menuRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('mousedown', handleClick);
    return () => window.removeEventListener('mousedown', handleClick);
  }, [menuOpen]);

  const stylistsAvailable = (tenant.stylists || []).length > 0;
  const primaryCTAs = [
    { label: 'Book Appointment', href: '#contact-us' },
    { label: 'Services & Pricing', href: '#services' },
    {
      label: stylistsAvailable ? 'Meet Our Stylists' : 'Next Available Stylist',
      href: stylistsAvailable ? '#stylists' : '#contact-us',
    },
  ];

  return (
    <section className="mt-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="glamour-card flex flex-wrap items-center justify-between gap-3 p-6">
          <div className="flex flex-wrap gap-3">
            {primaryCTAs.map((action) => (
              <Link
                key={action.label}
                href={action.href}
                className="glamour-button-primary text-sm"
                style={{
                  fontFamily: 'var(--font-body, Inter, sans-serif)',
                }}
              >
                {action.label}
              </Link>
            ))}
          </div>

          <div className="relative" ref={menuRef}>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="glamour-button-ghost text-sm"
              aria-haspopup="true"
              aria-expanded={menuOpen}
            >
              Show secondary actions
            </button>

            {menuOpen && (
              <div className="glamour-panel absolute right-0 mt-3 w-64 space-y-2 p-3 shadow-2xl">
                {secondaryCTAs.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="menu-dropdown-item"
                    style={{
                      fontFamily: 'var(--font-body, Inter, sans-serif)',
                    }}
                  >
                    <span className="menu-dropdown-badge menu-dropdown-badge-active">
                      CTA
                    </span>
                    <span className="menu-dropdown-item menu-item-text">
                      {item.label}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
