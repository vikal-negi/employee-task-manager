'use client';

import { useMemo } from 'react';
import { useTenant } from '@/context/TenantContext';

type FastPathItem = {
  title: string;
  detail: string;
  duration?: string;
  price?: string;
};

type FastPathSection = {
  id: string;
  title: string;
  description: string;
  items: FastPathItem[];
};

export function FastPathContent() {
  const { tenant } = useTenant();

  const sections = useMemo<FastPathSection[]>(
    () => [
      {
        id: 'services',
        title: 'Services',
        description: 'Hair, skin, and wellness services with duration & starting price upfront.',
        items: tenant.serviceCategories
          .flatMap((category) =>
            category.services
              .filter((service) => service.enabled)
              .map((service) => ({
                title: service.name,
                detail: service.description || 'Signature salon experience',
                duration: service.duration || '45+ min',
                price: service.price || 'From ₹1,200',
              })),
          )
          .slice(0, 6),
      },
      {
        id: 'pricing',
        title: 'Pricing',
        description: 'Transparent packages, memberships, and experiential pricing tiers.',
        items: [
          {
            title: 'Pricing Structure',
            detail: 'Tiered pricing with same-day express and couture rituals.',
            price: 'From ₹1,200',
          },
          {
            title: 'Packages',
            detail: 'Curated packages for bridal parties, grooming chains, and seasonal care.',
            price: 'Starts ₹6,500',
          },
          {
            title: 'Membership Benefits',
            detail: 'Priority bookings, salon credits, and VIP lounge access.',
            price: 'From ₹5,000/bi-monthly',
          },
        ],
      },
      {
        id: 'stylists',
        title: 'Stylists',
        description: 'Meet the stylists shaping luxury cuts, color, and groomed precision.',
        items: [
          ...(tenant.stylists || []).map((stylist) => ({
            title: stylist.name,
            detail: `${stylist.specialty} • ${stylist.experience}`,
            duration: stylist.availability,
            price: 'Bookable via concierge',
          })),
          {
            title: 'Patch Test Policy',
            detail: 'Color and chemical services automatically include patch testing.',
          },
        ],
      },
      {
        id: 'policies',
        title: 'Policies',
        description: 'Appointment, cancellation and walk-in commitments you can trust.',
        items: [
          { title: 'Appointment Policy', detail: 'Confirm 24h prior or keep windows flexible.' },
          { title: 'Cancellation Policy', detail: 'Reschedule up to 12h before service.', duration: '12h notice' },
          { title: 'Refund Rules', detail: 'Service credits issued for late cancelations.' },
          { title: 'Walk-in Policy', detail: 'Limited walk-ins — call ahead for the best time slot.' },
        ],
      },
      {
        id: 'safety',
        title: 'Safety & Hygiene',
        description: 'Gold-standard sanitation, branded products and compliance you can see.',
        items: [
          { title: 'Hygiene & Sanitisation', detail: 'UV sterilized benches, nightly deep cleans.' },
          { title: 'Product Brands Used', detail: 'Kerastase, Oribe, Dermalogica, Aesop.' },
          { title: 'Safety Guidelines', detail: 'Contacts sanitized between guests, PPE for services.' },
          { title: 'Compliance Standards', detail: 'Licensed cosmetologists and periodic audits.' },
        ],
      },
      {
        id: 'support',
        title: 'Support',
        description: 'Feedback, escalation, accessibility and concierge help for every guest.',
        items: [
          { title: 'Feedback Process', detail: 'Share thoughts via chatbot or guest feedback form.' },
          { title: 'Escalation & Resolution', detail: 'Front desk concierge resolves timing, billing, or quality concerns.' },
          { title: 'Customer Conduct', detail: 'Decorum and mutual respect ensure a tranquil experience.' },
          { title: 'Accessibility', detail: 'Ramps, private suites, and sensory-friendly touches available.' },
        ],
      },
    ],
    [tenant],
  );

  return (
    <section className="px-4 py-16">
      <div className="max-w-7xl mx-auto space-y-10">
        <div className="text-center space-y-3">
          <p className="text-sm uppercase tracking-[0.4em] text-gray-500">Fast Path</p>
          <h2 className="text-3xl font-semibold font-heading">Everything guests ask for, organized.</h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            Move users from intent to booking in moments with grouped guidance on services,
            pricing, policies, hygiene, stylists, and support.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {sections.map((section) => (
            <article
              key={section.id}
              id={section.id}
              className="glamour-card h-full space-y-4 p-6"
            >
              <div>
                <h3 className="text-xl font-semibold font-heading">{section.title}</h3>
                <p className="text-sm text-gray-500">{section.description}</p>
              </div>
              <div className="space-y-3">
                {section.items.map((item) => (
                  <div key={item.title} className="glamour-panel px-4 py-3">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold">{item.title}</span>
                      <span className="text-xs text-gray-500">
                        {item.duration ?? item.price ?? ''}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mt-1">
                      {item.detail}
                      {item.price && !item.duration && (
                        <span className="block text-xs text-gray-400 mt-0.5">From {item.price}</span>
                      )}
                    </p>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
