'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight } from 'lucide-react';
import { useTenant } from '@/context/TenantContext';

type HeroProps = {
  config?: Record<string, unknown>; // Tenant hero config
};

export function Hero({ config }: HeroProps = {}) {
  const { tenant } = useTenant();
  const heroConfig = config || tenant.hero;

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        {heroConfig.backgroundImage && typeof heroConfig.backgroundImage === 'string' ? (
          <Image
            src={heroConfig.backgroundImage}
            alt="Luxury salon interior"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        ) : (
          <div
            className="w-full h-full"
            style={{ backgroundColor: tenant.colors.secondary }}
          />
        )}
        {/* Luxury Gradient Overlay (reduced opacity for dark texture) */}
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(135deg, ${tenant.colors.secondary}99 0%, ${tenant.colors.secondary}40 50%, transparent 100%)`
          }}
        />
        {/* Subtle Pattern Overlay */}
        <div className="absolute inset-0 opacity-10">
          <div
            className="w-full h-full"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, ${tenant.colors.primary}40 1px, transparent 0)`,
              backgroundSize: '20px 20px'
            }}
          />
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="max-w-4xl mx-auto"
        >
          {/* AI Badge */}
          {tenant.ai_consult_enabled && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8 border"
              style={{
                backgroundColor: tenant.colors.primary + '15',
                borderColor: tenant.colors.primary + '30',
                color: tenant.colors.primary,
                fontFamily: tenant.typography.bodyFont
              }}
            >
              <Sparkles size={16} />
              <span className="text-sm font-medium">AI-Powered Styling Intelligence</span>
            </motion.div>
          )}

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-bold leading-tight mb-6"
            style={{
              color: tenant.colors.accent,
              fontFamily: tenant.typography.headingFont,
              fontSize: tenant.typography.fontSize.h1
            }}
          >
            {String(heroConfig.headline || '')}
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="leading-relaxed mb-12 max-w-3xl mx-auto"
            style={{
              color: tenant.colors.accent + 'E6',
              fontFamily: tenant.typography.bodyFont,
              fontSize: tenant.typography.fontSize.body
            }}
          >
            {String(heroConfig.subheadline || '')}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          >
            {/* Primary CTA */}
            <Link
              href={heroConfig.primaryCTA && typeof heroConfig.primaryCTA === 'object' && 'href' in heroConfig.primaryCTA ? String(heroConfig.primaryCTA.href) : '#'}
              className="group inline-flex items-center gap-3 px-8 py-4 text-lg font-semibold rounded-full transition-all duration-300 shadow-lg hover:shadow-xl"
              style={{
                backgroundColor: tenant.colors.primary,
                color: tenant.colors.accent,
                fontFamily: tenant.typography.bodyFont
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = tenant.colors.primary + 'E6';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = tenant.colors.primary;
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              {heroConfig.primaryCTA && typeof heroConfig.primaryCTA === 'object' && 'text' in heroConfig.primaryCTA ? String(heroConfig.primaryCTA.text) : 'Learn More'}
              <ArrowRight size={20} className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

            {/* Secondary CTA */}
            <Link
              href={heroConfig.secondaryCTA && typeof heroConfig.secondaryCTA === 'object' && 'href' in heroConfig.secondaryCTA ? String(heroConfig.secondaryCTA.href) : '#'}
              className="inline-flex items-center gap-3 px-8 py-4 text-lg font-medium rounded-full border-2 transition-all duration-300"
              style={{
                borderColor: tenant.colors.accent + '60',
                color: tenant.colors.accent,
                fontFamily: tenant.typography.bodyFont,
                backgroundColor: 'transparent'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = tenant.colors.accent + '10';
                e.currentTarget.style.borderColor = tenant.colors.accent;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.borderColor = tenant.colors.accent + '60';
              }}
            >
              {heroConfig.secondaryCTA && typeof heroConfig.secondaryCTA === 'object' && 'text' in heroConfig.secondaryCTA ? String(heroConfig.secondaryCTA.text) : 'Contact Us'}
            </Link>
          </motion.div>

          {/* Trust Indicators Preview */}
          {tenant.trustIndicators && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.2 }}
              className="mt-16 flex flex-wrap items-center justify-center gap-8 text-sm"
              style={{
                color: tenant.colors.accent + '80',
                fontFamily: tenant.typography.bodyFont
              }}
            >
              {tenant.trustIndicators.rating && (
                <div className="flex items-center gap-2">
                  <span className="font-semibold">{tenant.trustIndicators.rating}</span>
                  <span>★</span>
                  <span>({tenant.trustIndicators.reviewCount?.toLocaleString()} reviews)</span>
                </div>
              )}
              {tenant.trustIndicators.yearsExperience && (
                <div className="flex items-center gap-2">
                  <span>{tenant.trustIndicators.yearsExperience}+ Years Experience</span>
                </div>
              )}
              {tenant.trustIndicators.clientCount && (
                <div className="flex items-center gap-2">
                  <span>{(tenant.trustIndicators.clientCount / 1000).toFixed(0)}K+ Happy Clients</span>
                </div>
              )}
            </motion.div>
          )}
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div
          className="w-6 h-10 border-2 rounded-full flex justify-center cursor-pointer hover:border-opacity-80 transition-colors"
          style={{ borderColor: tenant.colors.accent + '60' }}
          onClick={() => {
            window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
          }}
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1 h-3 rounded-full mt-2"
            style={{ backgroundColor: tenant.colors.accent }}
          />
        </div>
      </motion.div>
    </section>
  );
}

