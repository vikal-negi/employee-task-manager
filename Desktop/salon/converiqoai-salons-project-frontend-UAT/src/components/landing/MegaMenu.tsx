'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { ChevronDown, Sparkles, Scissors, Heart, Hand, Waves } from 'lucide-react';
import { useState } from 'react';
import { useTenant } from '@/context/TenantContext';

const categoryIcons: Record<string, React.ComponentType<{ size?: number }>> = {
  hair: Scissors,
  skin: Heart,
  spa: Waves,
  makeup: Heart,
  nails: Hand,
  ai_consult: Sparkles,
};

export function MegaMenu() {
  const { tenant } = useTenant();
  const [isOpen, setIsOpen] = useState(false);

  const enabledCategories = tenant.serviceCategories.filter(cat => cat.enabled);

  return (
    <div className="relative">
      <button
        onMouseEnter={(e) => {
          setIsOpen(true);
          e.currentTarget.style.color = tenant.colors.primary;
        }}
        onMouseLeave={(e) => {
          setIsOpen(false);
          e.currentTarget.style.color = tenant.colors.text;
        }}
        className="flex items-center gap-2 text-sm font-medium transition-colors duration-200 relative group"
        style={{ color: tenant.colors.text, fontFamily: tenant.typography.bodyFont }}
      >
        Services
        <ChevronDown
          size={16}
          className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
        />
        <span
          className="absolute -bottom-1 left-0 w-0 h-0.5 transition-all duration-200 group-hover:w-full"
          style={{ backgroundColor: tenant.colors.primary }}
        ></span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 mt-2 w-screen max-w-6xl rounded-2xl shadow-2xl border overflow-hidden z-50"
            onMouseEnter={() => setIsOpen(true)}
            onMouseLeave={() => setIsOpen(false)}
            style={{
              backgroundColor: tenant.colors.surface,
              borderColor: tenant.colors.secondary + '20',
              fontFamily: tenant.typography.bodyFont
            }}
          >
            <div className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {enabledCategories.map((category) => {
                  const Icon = categoryIcons[category.id] || Sparkles;
                  const enabledServices = category.services.filter(service => service.enabled);

                  return (
                    <div key={category.id} className="space-y-4">
                      <div
                        className="flex items-center gap-3 pb-3 border-b"
                        style={{ borderColor: tenant.colors.secondary + '20' }}
                      >
                        <div
                          className="p-2 rounded-lg"
                          style={{
                            backgroundColor: tenant.colors.primary + '10',
                            color: tenant.colors.primary
                          }}
                        >
                          <Icon size={20} />
                        </div>
                        <h3
                          className="font-semibold text-lg"
                          style={{
                            color: tenant.colors.text,
                            fontFamily: tenant.typography.headingFont
                          }}
                        >
                          {category.name}
                        </h3>
                      </div>

                      <div className="space-y-3">
                        {enabledServices.map((service) => (
                          <Link
                            key={service.id}
                            href={`/services/${service.id}`}
                            className="block group"
                          >
                            <div
                              className="p-3 rounded-lg transition-colors duration-200"
                              onMouseEnter={(e) => {
                                e.currentTarget.style.backgroundColor = tenant.colors.primary + '08';
                                const title = e.currentTarget.querySelector('h4') as HTMLElement | null;
                                if (title) title.style.color = tenant.colors.primary;
                              }}
                              onMouseLeave={(e) => {
                                e.currentTarget.style.backgroundColor = 'transparent';
                                const title = e.currentTarget.querySelector('h4') as HTMLElement | null;
                                if (title) title.style.color = tenant.colors.text;
                              }}
                            >
                              <h4
                                className="font-medium transition-colors duration-200"
                                style={{ color: tenant.colors.text }}
                              >
                                {service.name}
                              </h4>
                              {service.description && (
                                <p
                                  className="text-sm text-gray-600 mt-1 leading-tight"
                                  style={{ color: tenant.colors.textSecondary }}
                                >
                                  {service.description}
                                </p>
                              )}
                              {service.price && (
                                <p
                                  className="text-sm font-semibold mt-2"
                                  style={{ color: tenant.colors.primary }}
                                >
                                  {service.price}
                                </p>
                              )}
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* CTA Section */}
              <div
                className="mt-8 pt-8 border-t"
                style={{ borderColor: tenant.colors.secondary + '20' }}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3
                      className="text-xl font-bold mb-2"
                      style={{
                        color: tenant.colors.text,
                        fontFamily: tenant.typography.headingFont
                      }}
                    >
                      Need Help Choosing?
                    </h3>
                    <p
                      className="text-gray-600"
                      style={{ color: tenant.colors.textSecondary }}
                    >
                      Our AI stylist can recommend the perfect services for you
                    </p>
                  </div>
                  <Link
                    href="/ai-consultation"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-colors duration-200 shadow-sm"
                    style={{
                      backgroundColor: tenant.colors.primary,
                      color: tenant.colors.accent,
                    }}
                  >
                    <Sparkles size={18} />
                    Start AI Consultation
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
