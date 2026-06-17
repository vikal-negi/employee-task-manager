'use client';

import { useEffect } from 'react';

import Link from 'next/link';
import { Sparkles, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Navbar } from './Navbar';
import { Hero } from './Hero';
import { QuickLinks } from './QuickLinks';
import { Specialties } from './Specialties';
import { useTenant } from '@/context/TenantContext';
import { useSignInRedirect } from '@/hooks/useSignInRedirect';
import {
  applyChatbotRuntimeConfig,
  cleanupChatbotArtifacts,
  ensureChatbotBundleLoaded,
} from '@/utils/chatbotLoader';

export default function LandingPage() {
  const { tenant } = useTenant();
  const { handleSignIn, isProcessing } = useSignInRedirect();

  // Inject Chatbot
  useEffect(() => {
    applyChatbotRuntimeConfig();
    ensureChatbotBundleLoaded().catch((error) => {
      console.error('Failed to load chatbot bundle on landing page:', error);
    });

    return () => {
      cleanupChatbotArtifacts();
    };
  }, []);


  return (
    <div
      style={{
        fontFamily: tenant.typography.bodyFont,
        backgroundColor: tenant.colors.background,
        color: tenant.colors.text
      }}
    >
      <Navbar />
      <Hero config={tenant.hero} />
      <main style={{ backgroundColor: tenant.colors.surface }}>
        <QuickLinks />
        {/* Services Preview Section */}
        <section id="services" className="py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2
                className="text-4xl font-bold mb-4"
                style={{
                  color: tenant.colors.text,
                  fontFamily: tenant.typography.headingFont
                }}
              >
                Our Services
              </h2>
              <p
                className="text-xl max-w-2xl mx-auto"
                style={{
                  color: tenant.colors.textSecondary,
                  fontFamily: tenant.typography.bodyFont
                }}
              >
                Experience luxury beauty services tailored to your unique style
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {tenant.serviceCategories.slice(0, 4).map((category, index) => {
                const featuredService =
                  category.services.find((service) => service.enabled) ?? category.services[0];
                return (
                  <motion.div
                    key={category.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="group"
                  >
                    <Link
                      href={`/services/${category.id}`}
                      className="block p-6 rounded-2xl transition-all duration-300 hover:shadow-lg"
                      style={{
                        backgroundColor: tenant.colors.surface,
                        border: `1px solid ${tenant.colors.secondary}20`
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'translateY(-4px)';
                        e.currentTarget.style.borderColor = tenant.colors.primary + '40';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.borderColor = tenant.colors.secondary + '20';
                      }}
                    >
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                        style={{
                          backgroundColor: tenant.colors.primary + '15',
                          color: tenant.colors.primary
                        }}
                      >
                        <Sparkles size={24} />
                      </div>
                      <h3
                        className="text-lg font-semibold mb-2"
                        style={{
                          color: tenant.colors.text,
                          fontFamily: tenant.typography.headingFont
                        }}
                      >
                        {category.name}
                      </h3>
                      <p
                        className="text-sm"
                        style={{
                          color: tenant.colors.textSecondary,
                          fontFamily: tenant.typography.bodyFont
                        }}
                      >
                        {category.services.length} services available
                      </p>
                      {featuredService && (
                        <div className="mt-4 flex items-center justify-between text-xs font-semibold text-gray-500">
                          <span>{featuredService.duration ?? "45+ min"}</span>
                          <span>{featuredService.price ? `From ${featuredService.price}` : "From ₹1,200"}</span>
                        </div>
                      )}
                    </Link>
                  </motion.div>
                );
              })}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              viewport={{ once: true }}
              className="text-center mt-12"
            >
              <Link
                href="/services"
                className="inline-flex items-center gap-2 px-8 py-3 rounded-lg font-semibold transition-colors duration-200"
                style={{
                  backgroundColor: tenant.colors.primary,
                  color: tenant.colors.accent,
                  fontFamily: tenant.typography.bodyFont
                }}
              >
                View All Services
                <ArrowRight size={18} />
              </Link>
            </motion.div>
          </div>
        </section>

        <Specialties />

        {/* Contact Section */}
        <section
          id="contact"
          className="py-24"
          style={{ backgroundColor: tenant.colors.secondary }}
        >
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h3
                className="text-3xl font-bold mb-4"
                style={{
                  color: tenant.colors.accent,
                  fontFamily: tenant.typography.headingFont
                }}
              >
                Ready to Transform?
              </h3>
              <p
                className="text-lg mb-8"
                style={{
                  color: tenant.colors.accent + 'E6',
                  fontFamily: tenant.typography.bodyFont
                }}
              >
                Book your consultation today and discover your perfect look
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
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
                    className="inline-flex items-center justify-center px-8 py-3 rounded-lg font-semibold transition-colors duration-200"
                    style={{
                      backgroundColor: tenant.colors.primary,
                      color: tenant.colors.accent,
                      fontFamily: tenant.typography.bodyFont
                    }}
                  >
                    Book Appointment
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleSignIn}
                  disabled={isProcessing}
                  className="inline-flex items-center justify-center px-8 py-3 rounded-lg font-semibold transition-colors duration-200"
                  style={{
                    backgroundColor: tenant.colors.accent + '20',
                    color: tenant.colors.accent,
                    border: `1px solid ${tenant.colors.accent}40`,
                    fontFamily: tenant.typography.bodyFont
                  }}
                >
                  {isProcessing ? 'Signing In...' : 'Sign In'}
                </button>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer
        className="py-12"
        style={{
          backgroundColor: tenant.colors.secondary,
          color: tenant.colors.accent
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h4
              className="text-lg font-semibold mb-2"
              style={{ fontFamily: tenant.typography.headingFont }}
            >
              {tenant.name}
            </h4>
            <p
              className="text-sm opacity-80"
              style={{ fontFamily: tenant.typography.bodyFont }}
            >
              {tenant.tagline}
            </p>
            <div className="mt-6 pt-6 border-t border-white/20">
              <p className="text-xs opacity-60">
                © 2024 {tenant.name}. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>

      {/* Chatbot Widget Script */}

    </div>
  );
}
