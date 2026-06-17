'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Scissors, Crown, Star } from 'lucide-react';
import { useTenant } from '@/context/TenantContext';

export function QuickLinks() {
  const { tenant } = useTenant();

  const links = [
    {
      id: 'services',
      label: 'Salon Services',
      description: 'Explore our premium hair, skin, and wellness treatments.',
      icon: Scissors,
      href: '#services',
    },
    {
      id: 'bridal',
      label: 'Bridal & Events',
      description: 'Bespoke styling and makeup for your most special day.',
      icon: Crown,
      href: '#bridal',
    },
    {
      id: 'membership',
      label: 'VIP Memberships',
      description: 'Exclusive perks, priority bookings, and savings.',
      icon: Star,
      href: '#membership',
    },
  ];

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 
            className="text-3xl font-bold mb-4"
            style={{ 
              color: tenant.colors.text,
              fontFamily: tenant.typography.headingFont 
            }}
          >
            Explore Our World
          </h2>
          <p 
            className="text-lg max-w-2xl mx-auto"
            style={{ 
              color: tenant.colors.textSecondary,
              fontFamily: tenant.typography.bodyFont 
            }}
          >
            Discover everything we have to offer to elevate your beauty experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {links.map((link, index) => {
            const Icon = link.icon;
            return (
              <motion.div
                key={link.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Link href={link.href} className="block group h-full">
                  <div 
                    className="p-8 rounded-2xl h-full transition-all duration-300 transform hover:-translate-y-2 hover:shadow-xl text-center border"
                    style={{ 
                      backgroundColor: tenant.colors.surface,
                      borderColor: tenant.colors.secondary + '20' 
                    }}
                  >
                    <div 
                      className="w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-6 transition-colors duration-300"
                      style={{ 
                        backgroundColor: tenant.colors.primary + '15',
                        color: tenant.colors.primary 
                      }}
                    >
                      <Icon size={32} />
                    </div>
                    <h3 
                      className="text-xl font-bold mb-3"
                      style={{ 
                        color: tenant.colors.text,
                        fontFamily: tenant.typography.headingFont 
                      }}
                    >
                      {link.label}
                    </h3>
                    <p 
                      style={{ 
                        color: tenant.colors.textSecondary,
                        fontFamily: tenant.typography.bodyFont 
                      }}
                    >
                      {link.description}
                    </p>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
