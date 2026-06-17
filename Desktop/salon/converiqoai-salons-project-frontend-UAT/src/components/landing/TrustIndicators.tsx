'use client';

import { motion } from 'framer-motion';
import { Award, Users, Star, Shield, Trophy } from 'lucide-react';
import { useTenant } from '@/context/TenantContext';

export function TrustIndicators() {
  const { tenant } = useTenant();

  // Don't render if no trust indicators are configured
  if (!tenant.trustIndicators) return null;

  const { yearsExperience, clientCount, rating, reviewCount, certifications, awards } = tenant.trustIndicators;

  const stats = [
    yearsExperience ? {
      icon: Award,
      value: `${yearsExperience}+`,
      label: 'Years Experience',
    } : null,
    clientCount ? {
      icon: Users,
      value: `${(clientCount / 1000).toFixed(0)}K+`,
      label: 'Happy Clients',
    } : null,
    (rating && reviewCount) ? {
      icon: Star,
      value: `${rating}`,
      label: `${reviewCount.toLocaleString()} Reviews`,
    } : null,
  ].filter((stat): stat is { icon: typeof Award; value: string; label: string } => stat !== null);

  // Don't render if no stats to show
  if (stats.length === 0 && (!certifications || certifications.length === 0) && (!awards || awards.length === 0)) {
    return null;
  }

  return (
    <section
      className="py-16"
      style={{ backgroundColor: tenant.colors.surface }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2
            className="text-3xl font-bold mb-4"
            style={{
              color: tenant.colors.text,
              fontFamily: tenant.typography.headingFont
            }}
          >
            Trusted by Thousands
          </h2>
          <p
            className="text-lg max-w-2xl mx-auto mb-12"
            style={{
              color: tenant.colors.textSecondary,
              fontFamily: tenant.typography.bodyFont
            }}
          >
            Join our community of satisfied clients who trust us with their beauty and wellness journey
          </p>
        </motion.div>

        {/* Stats Grid */}
        {stats.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12"
          >
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div
                  key={index}
                  className="text-center p-6 rounded-2xl"
                  style={{
                    backgroundColor: tenant.colors.surface,
                    border: `1px solid ${tenant.colors.secondary}20`
                  }}
                >
                  <div
                    className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-4"
                    style={{
                      backgroundColor: tenant.colors.primary + '15',
                      color: tenant.colors.primary
                    }}
                  >
                    <Icon size={28} />
                  </div>
                  <div
                    className="text-3xl font-bold mb-2"
                    style={{
                      color: tenant.colors.text,
                      fontFamily: tenant.typography.headingFont
                    }}
                  >
                    {stat.value}
                  </div>
                  <div
                    className="text-sm font-medium"
                    style={{
                      color: tenant.colors.textSecondary,
                      fontFamily: tenant.typography.bodyFont
                    }}
                  >
                    {stat.label}
                  </div>
                </div>
              );
            })}
          </motion.div>
        )}

        {/* Certifications & Awards */}
        {(certifications?.length || awards?.length) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            {/* Certifications */}
            {certifications && certifications.length > 0 && (
              <div
                className="p-6 rounded-2xl"
                style={{
                  backgroundColor: tenant.colors.surface,
                  border: `1px solid ${tenant.colors.secondary}20`
                }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <Shield
                    size={24}
                    style={{ color: tenant.colors.primary }}
                  />
                  <h3
                    className="text-lg font-semibold"
                    style={{
                      color: tenant.colors.text,
                      fontFamily: tenant.typography.headingFont
                    }}
                  >
                    Certifications
                  </h3>
                </div>
                <div className="space-y-3">
                  {certifications.map((cert, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 p-3 rounded-lg"
                      style={{
                        backgroundColor: tenant.colors.primary + '08',
                        border: `1px solid ${tenant.colors.primary}20`
                      }}
                    >
                      <div
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: tenant.colors.primary }}
                      />
                      <span
                        className="text-sm font-medium"
                        style={{
                          color: tenant.colors.text,
                          fontFamily: tenant.typography.bodyFont
                        }}
                      >
                        {cert}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Awards */}
            {awards && awards.length > 0 && (
              <div
                className="p-6 rounded-2xl"
                style={{
                  backgroundColor: tenant.colors.surface,
                  border: `1px solid ${tenant.colors.secondary}20`
                }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <Trophy
                    size={24}
                    style={{ color: tenant.colors.primary }}
                  />
                  <h3
                    className="text-lg font-semibold"
                    style={{
                      color: tenant.colors.text,
                      fontFamily: tenant.typography.headingFont
                    }}
                  >
                    Awards & Recognition
                  </h3>
                </div>
                <div className="space-y-3">
                  {awards.map((award, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 p-3 rounded-lg"
                      style={{
                        backgroundColor: tenant.colors.primary + '08',
                        border: `1px solid ${tenant.colors.primary}20`
                      }}
                    >
                      <div
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: tenant.colors.primary }}
                      />
                      <span
                        className="text-sm font-medium"
                        style={{
                          color: tenant.colors.text,
                          fontFamily: tenant.typography.bodyFont
                        }}
                      >
                        {award}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        )}
      </div>
    </section>
  );
}


