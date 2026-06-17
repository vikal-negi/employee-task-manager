'use client';

import { motion } from 'framer-motion';
import { useTenant } from '@/context/TenantContext';
import { Crown, Star, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export function Specialties() {
  const { tenant } = useTenant();

  return (
    <>
      {/* Bridal Section */}
      <section id="bridal" className="py-24" style={{ backgroundColor: tenant.colors.background }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="flex-1"
            >
              <div 
                className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6"
                style={{ 
                  backgroundColor: tenant.colors.primary + '15',
                  color: tenant.colors.primary 
                }}
              >
                <Crown size={32} />
              </div>
              <h2 
                className="text-4xl font-bold mb-6"
                style={{ 
                  color: tenant.colors.text,
                  fontFamily: tenant.typography.headingFont 
                }}
              >
                Bridal & Special Events
              </h2>
              <p 
                className="text-lg mb-8 leading-relaxed"
                style={{ 
                  color: tenant.colors.textSecondary,
                  fontFamily: tenant.typography.bodyFont 
                }}
              >
                Your most important day deserves nothing short of perfection. Our master bridal stylists provide bespoke hair, makeup, and pre-wedding wellness packages designed specifically to make you radiant. From initial consultation and trial runs to on-location styling for the entire bridal party, we ensure every detail is flawless.
              </p>
              <ul className="space-y-4 mb-10" style={{ color: tenant.colors.text }}>
                {['Customized Bridal Makeup & Hair Styling', 'Pre-Wedding Skin & Hair Care Journeys', 'On-Location & In-Salon Suites available', 'Complimentary Consultations'].map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 font-medium">
                    <span style={{ color: tenant.colors.primary }}>❖</span> {feature}
                  </li>
                ))}
              </ul>
              <button 
                onClick={() => {
                  if ((window as any).mobiloliteWidgetNew) {
                    const container = document.getElementById('mobilolite-new-container');
                    if (container && container.classList.contains('minimized')) {
                      (window as any).mobiloliteWidgetNew.toggleMinimize();
                    }
                    (window as any).mobiloliteWidgetNew.showLeadFormInChat('bridal_enquiry');
                  }
                }}
                className="inline-flex items-center gap-2 group font-semibold"
                style={{ color: tenant.colors.primary }}
              >
                Book a Bridal Consultation
                <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="flex-1 w-full"
            >
              <div 
                className="aspect-[4/3] rounded-3xl w-full border border-gray-100 bg-gray-50 flex items-center justify-center text-center p-8"
                style={{ 
                  borderColor: tenant.colors.secondary + '30',
                  background: `linear-gradient(135deg, ${tenant.colors.surface} 0%, ${tenant.colors.background} 100%)`
                }}
              >
                <div style={{ color: tenant.colors.textSecondary, opacity: 0.6 }}>
                  <Crown size={64} className="mx-auto mb-4" />
                  <p className="font-medium tracking-widest uppercase">Luxury Bridal Suite</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Membership Section */}
      <section id="membership" className="py-24" style={{ backgroundColor: tenant.colors.surface }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row-reverse items-center gap-16">
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="flex-1"
            >
              <div 
                className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6"
                style={{ 
                  backgroundColor: tenant.colors.primary + '15',
                  color: tenant.colors.primary 
                }}
              >
                <Star size={32} />
              </div>
              <h2 
                className="text-4xl font-bold mb-6"
                style={{ 
                  color: tenant.colors.text,
                  fontFamily: tenant.typography.headingFont 
                }}
              >
                VIP Memberships
              </h2>
              <p 
                className="text-lg mb-8 leading-relaxed"
                style={{ 
                  color: tenant.colors.textSecondary,
                  fontFamily: tenant.typography.bodyFont 
                }}
              >
                Consistency is the key to lasting beauty. Our VIP memberships offer an unparalleled, continuous luxury experience. Enjoy priority bookings, exclusive access to our newest treatments, and significant value on our premium services every month.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
                {[
                  { title: 'Priority Access', desc: 'Jump the queue with exclusive booking windows' },
                  { title: 'Monthly Credits', desc: 'Use credits towards any premium service' },
                  { title: 'Retail Savings', desc: 'Exclusive pricing on luxury retail products' },
                  { title: 'VIP Events', desc: 'Invitations to exclusive wellness events' }
                ].map((perk, i) => (
                  <div key={i} className="p-4 rounded-xl border" style={{ borderColor: tenant.colors.secondary + '20', backgroundColor: tenant.colors.background }}>
                    <h4 className="font-bold mb-1" style={{ color: tenant.colors.text }}>{perk.title}</h4>
                    <p className="text-sm" style={{ color: tenant.colors.textSecondary }}>{perk.desc}</p>
                  </div>
                ))}
              </div>
              <div className="flex gap-4">
                <button 
                  onClick={() => {
                    if ((window as any).mobiloliteWidgetNew) {
                      const container = document.getElementById('mobilolite-new-container');
                      if (container && container.classList.contains('minimized')) {
                        (window as any).mobiloliteWidgetNew.toggleMinimize();
                      }
                      (window as any).mobiloliteWidgetNew.showLeadFormInChat('membership_enquiry');
                    }
                  }}
                  className="inline-flex items-center justify-center px-8 py-3 rounded-lg font-semibold transition-colors duration-200"
                  style={{ 
                    backgroundColor: tenant.colors.primary, 
                    color: tenant.colors.accent,
                    fontFamily: tenant.typography.bodyFont
                  }}
                >
                  Join the Club
                </button>
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="flex-1 w-full"
            >
              <div 
                className="aspect-[4/3] rounded-3xl w-full border flex items-center justify-center relative overflow-hidden"
                style={{ 
                  borderColor: tenant.colors.secondary + '30',
                  background: `radial-gradient(circle at center, ${tenant.colors.secondary} 0%, ${tenant.colors.surface} 100%)`
                }}
              >
                <div style={{ color: tenant.colors.accent, opacity: 0.8 }} className="text-center z-10 p-8">
                  <Star size={64} className="mx-auto mb-4" />
                  <p className="font-bold text-2xl mb-2 tracking-wide uppercase font-heading">The Black Card</p>
                  <p className="text-sm tracking-widest uppercase">Limitless Elegance</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
