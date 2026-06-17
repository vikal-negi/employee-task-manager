export type LandingCTA = {
  label: string;
  href: string;
};

export type LandingSectionConfig = {
  id: string;
  tag?: string;
  headline: string;
  subheadline: string;
  description?: string;
  image: string;
  alignment: 'left' | 'center';
  overlayOpacity: number;
  ctas: {
    primary: LandingCTA;
    secondary?: LandingCTA;
  };
};

export type LandingHeaderSettings = {
  salonName: string;
  logoSrc: string;
  logoAlt: string;
  showSignIn: boolean;
  tagline: string;
  iconButtons: Array<{
    icon: 'Sparkles' | 'Calendar' | 'Star';
    label: string;
    href: string;
  }>;
};

export type LandingHeroSettings = {
  autoplay: boolean;
  duration: number;
};

export type LandingFindSalonSettings = {
  title: string;
  subtitle: string;
  placeholder: string;
  brands: string[];
};

export type LandingFooterSettings = {
  backgroundColor: string;
  paddingY: string;
};

export type LandingSettings = {
  header: LandingHeaderSettings;
  hero: LandingHeroSettings;
  sections: LandingSectionConfig[];
  findSalon: LandingFindSalonSettings;
  footer: LandingFooterSettings;
};

const glamourSections: LandingSectionConfig[] = [
  {
    id: 'membership-club',
    tag: 'LOYALTY',
    headline: 'Glamour Luxe Membership Club',
    subheadline: 'Priority bookings · Exclusive pricing · Invite-only events',
    description:
      'Our Luxe members get concierge booking, seasonal lookbooks, complimentary spa rituals, and access to invite-only styling labs. Perfect for guests who live at the salon.',
    image: '/images/marketing/membership.jpeg',
    alignment: 'left',
    overlayOpacity: 0.45,
    ctas: {
      primary: { label: 'Join the Club', href: '/membership' },
      secondary: { label: 'View Benefits', href: '#services' },
    },
  },
  {
    id: 'tech-enabled',
    headline: 'AI-Assisted Consultations',
    subheadline: 'Smart recommendations · Real-time diagnostics · Hyper-personal care',
    description:
      'We pair master stylists with AI-powered diagnostics to recommend rituals, colors, and aftercare scientifically tailored to your hair + skin profile.',
    image: '/images/marketing/ai-consult.jpeg',
    alignment: 'left',
    overlayOpacity: 0.45,
    ctas: {
      primary: { label: 'Try Digital Consult', href: '/consult' },
      secondary: { label: 'Download Guide', href: '/guides/ai-consult' },
    },
  },
  {
    id: 'spa-relaxation',
    headline: 'Relax. Rejuvenate. Refresh.',
    subheadline: 'Luxury body spa & aromatherapy rituals for men and women',
    description:
      'Escape the everyday with our luxury spa treatments. Indulge in aromatherapy rituals, body massages, and wellness therapies designed to relax, rejuvenate, and refresh.',
    image: '/images/marketing/Relaxation (Men + Women).jpeg',
    alignment: 'left',
    overlayOpacity: 0.5,
    ctas: {
      primary: { label: 'Book Spa Session', href: '/spa' },
      secondary: { label: 'View Packages', href: '#services' },
    },
  },
  {
    id: 'facial-treatments',
    headline: 'Glow-Boosting Skin & Beard Treatments',
    subheadline: 'Unisex facials designed for instant radiance & deep nourishment',
    description:
      'Reveal your best skin with our premium facial treatments. From deep cleansing to anti-aging, our unisex facials deliver instant radiance and long-lasting nourishment.',
    image: '/images/marketing/facial-treatment.jpeg',
    alignment: 'left',
    overlayOpacity: 0.5,
    ctas: {
      primary: { label: 'See Facial Services', href: '/facials' },
      secondary: { label: 'Book Consultation', href: '/booking' },
    },
  },
  {
    id: 'bridal-groom',
    headline: 'Bridal & Groom Makeovers',
    subheadline: 'Unisex wedding looks crafted by certified makeup & grooming artists',
    description:
      'Your special day deserves perfection. Our certified artists create stunning bridal and groom looks with premium products and expert techniques. Book your wedding package today.',
    image: '/images/marketing/bride-groom-.jpeg',
    alignment: 'left',
    overlayOpacity: 0.5,
    ctas: {
      primary: { label: 'Explore Bridal Packages', href: '/bridal' },
      secondary: { label: 'View Gallery', href: '#services' },
    },
  },
  {
    id: 'keratin-smooth',
    headline: 'Frizz-Free, Smooth & Shiny Hair',
    subheadline: 'Advanced Keratin & Smoothening treatments for men & women',
    description:
      'Experience the ultimate in hair smoothing with our advanced keratin treatments. Achieve frizz-free, silky-smooth hair that lasts for months. Perfect for all hair types.',
    image: '/images/marketing/keratin(1).jpeg',
    alignment: 'left',
    overlayOpacity: 0.5,
    ctas: {
      primary: { label: 'Book Keratin', href: '/booking' },
      secondary: { label: 'Learn More', href: '#services' },
    },
  },
  {
    id: 'hair-color',
    headline: 'Discover Your Signature Hair Color',
    subheadline: 'Premium global shades · Unisex color experts · Damage-safe results',
    description:
      'Transform your look with our expert colorists who use premium global shades to create your perfect signature color. Safe, damage-free results for men and women.',
    image: '/images/marketing/Blonde.jpeg',
    alignment: 'left',
    overlayOpacity: 0.5,
    ctas: {
      primary: { label: 'Book Appointment', href: '/booking' },
      secondary: { label: 'Explore Services', href: '#services' },
    },
  },
  {
    id: 'grooming',
    headline: 'Premium Unisex Grooming Experience',
    subheadline: 'Haircuts · Beard sculpting · Styling · Modern finishing',
    description:
      'Experience premium grooming services tailored for modern men and women. From precision haircuts to beard sculpting and contemporary styling, we deliver excellence in every detail.',
    image: '/images/marketing/download.jpeg',
    alignment: 'left',
    overlayOpacity: 0.5,
    ctas: {
      primary: { label: 'Book Grooming', href: '/grooming' },
      secondary: { label: 'View Services', href: '#services' },
    },
  },
];

export const landingSettings: LandingSettings = {
  header: {
    salonName: 'GLAMOUR UNISEX SALON',
    logoSrc: '/images/logo/s_logo.png',
    logoAlt: 'Glamour Unisex Salon Logo',
    showSignIn: true,
    tagline: 'Premium Hair & Beauty Experience',
    iconButtons: [
      { icon: 'Sparkles', label: 'VIP Services', href: '#services' },
      { icon: 'Calendar', label: 'Book Now', href: '/booking' },
      { icon: 'Star', label: 'Membership', href: '/membership' },
    ],
  },
  hero: {
    autoplay: true,
    duration: 5500,
  },
  sections: glamourSections,
  findSalon: {
    title: 'CONTACT US',
    subtitle: 'Get in touch with us for bookings, consultations, or any inquiries. We are here to help you.',
    placeholder: 'Enter pincode or city name',
    brands: [
      '/images/brand/brand-01.svg',
      '/images/brand/brand-02.svg',
      '/images/brand/brand-03.svg',
      '/images/brand/brand-04.svg',
      '/images/brand/brand-05.svg',
      '/images/brand/brand-06.svg',
    ],
  },
  footer: {
    backgroundColor: '#000000',
    paddingY: '3.5rem',
  },
};
