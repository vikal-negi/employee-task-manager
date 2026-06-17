"use client";

import { createContext, useContext, ReactNode } from "react";

export interface TenantColorPalette {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  surface: string;
  text: string;
  textSecondary: string;
}

export interface TenantTypography {
  headingFont: string;
  bodyFont: string;
  fontSize: {
    h1: string;
    h2: string;
    h3: string;
    body: string;
    small: string;
  };
}

export interface TenantModule {
  id: string;
  name: string;
  enabled: boolean;
  icon?: string;
  description?: string;
}

export interface TenantServiceCategory {
  id: string;
  name: string;
  enabled: boolean;
  services: Array<{
    id: string;
    name: string;
    enabled: boolean;
    description?: string;
    price?: string;
    duration?: string;
  }>;
}

export interface TenantStylistProfile {
  id: string;
  name: string;
  specialty: string;
  experience: string;
  availability: string;
  photo?: string;
}

export interface TenantTrustIndicators {
  yearsExperience?: number;
  clientCount?: number;
  rating?: number;
  reviewCount?: number;
  certifications?: string[];
  awards?: string[];
}

export interface TenantHeroConfig {
  headline: string;
  subheadline: string;
  backgroundImage?: string;
  primaryCTA: {
    text: string;
    href: string;
  };
  secondaryCTA: {
    text: string;
    href: string;
  };
  [key: string]: unknown; // Index signature for flexibility
}

export interface TenantNavigationItem {
  id: string;
  label: string;
  href: string;
  enabled: boolean;
  children?: TenantNavigationItem[];
}

export interface TenantConfig {
  // Basic Info
  business_id: string;
  name: string;
  tagline: string;
  logo?: string;
  domain: string;

  // Branding
  colors: TenantColorPalette;
  typography: TenantTypography;

  // Features & Modules
  modules: TenantModule[];
  serviceCategories: TenantServiceCategory[];
  stylists?: TenantStylistProfile[];

  // Navigation
  navigation: TenantNavigationItem[];

  // Content
  hero: TenantHeroConfig;
  trustIndicators?: TenantTrustIndicators;

  // Settings
  landing_page_enabled: boolean;
  ai_consult_enabled: boolean;
  booking_enabled: boolean;
  membership_enabled: boolean;
}

export interface TenantContextType {
  tenant: TenantConfig;
}

const defaultTenant: TenantConfig = {
  // Basic Info
  business_id: "default",
  name: "Glamour Luxury Salon",
  tagline: "Where Luxury Meets Intelligence",
  logo: "/images/logo/s_logo.png",
  domain: "hair_salon",

  // Luxury Color Palette
  colors: {
    primary: "#B0854C", // Warm gold
    secondary: "#2D2D2D", // Charcoal
    accent: "#F2F2F2", // Ivory
    background: "#FFFFFF",
    surface: "#FAFAFA",
    text: "#1A1A1A",
    textSecondary: "#6B6B6B",
  },

  // Typography
  typography: {
    headingFont: "Playfair Display, serif",
    bodyFont: "Inter, sans-serif",
    fontSize: {
      h1: "3.5rem",
      h2: "2.5rem",
      h3: "2rem",
      body: "1rem",
      small: "0.875rem",
    },
  },

  // Modules
  modules: [
    {
      id: "vip_membership",
      name: "VIP Membership",
      enabled: true,
      description: "Exclusive benefits and priority booking",
    },
    {
      id: "booking",
      name: "Online Booking",
      enabled: true,
      description: "Seamless appointment scheduling",
    },
  ],

  // Service Categories
  serviceCategories: [
    {
      id: "hair",
      name: "Hair Services",
      enabled: true,
      services: [
        {
          id: "hair_cut",
          name: "Signature Haircut",
          enabled: true,
          description: "Precision cut tailored to your face shape and style.",
          price: "From ₹300",
          duration: "45 min",
        },
        {
          id: "hair_color",
          name: "Hair Coloring",
          enabled: true,
          description: "Global color or artistic highlights with premium dyes.",
          price: "From ₹2,500",
          duration: "2h",
        },
        {
          id: "keratin",
          name: "Keratin Treatment",
          enabled: true,
          description: "Smoothing therapy for frizz-free, manageable hair.",
          price: "From ₹5,000",
          duration: "3h",
        },
        {
          id: "hair_spa",
          name: "Luxury Hair Spa",
          enabled: true,
          description: "Deep conditioning and scalp revitalization.",
          price: "From ₹800",
          duration: "60 min",
        },
      ],
    },
    {
      id: "skin",
      name: "Skin Services",
      enabled: true,
      services: [
        {
          id: "facial",
          name: "Luxury Facials",
          enabled: true,
          description: "O3+ and Dermalogica radiance rituals.",
          price: "From ₹1,500",
          duration: "60 min",
        },
        {
          id: "cleanup",
          name: "Deep Cleansing",
          enabled: true,
          description: "Intense pore purification and skin detox.",
          price: "From ₹800",
          duration: "45 min",
        },
        {
          id: "hydrafacial",
          name: "Hydrafacial",
          enabled: true,
          description: "Advanced hydration and skin resurfacing.",
          price: "From ₹3,000",
          duration: "60 min",
        },
      ],
    },
    {
      id: "nails",
      name: "Nail Artistry",
      enabled: true,
      services: [
        {
          id: "mani_pedi",
          name: "Spa Mani-Pedi",
          enabled: true,
          description: "Complete hand and foot care with luxury scrubs.",
          price: "From ₹1,200",
          duration: "90 min",
        },
        {
          id: "gel_polish",
          name: "Gel Nail Art",
          enabled: true,
          description: "Long-lasting color with creative designs.",
          price: "From ₹800",
          duration: "45 min",
        },
      ],
    },
    {
      id: "bridal",
      name: "Specialty & Bridal",
      enabled: true,
      services: [
        {
          id: "bridal_makeup",
          name: "Bridal Packages",
          enabled: true,
          description: "Couture makeup and hair for your special day.",
          price: "From ₹8,000",
          duration: "4h",
        },
        {
          id: "party_makeup",
          name: "Party Makeover",
          enabled: true,
          description: "Glamorous looks for events and celebrations.",
          price: "From ₹2,500",
          duration: "90 min",
        },
      ],
    },
  ],
  stylists: [
    {
      id: "stylist-ava",
      name: "Ava Laurent",
      specialty: "Bridal Master & Colorist",
      experience: "12 years",
      availability: "Wed-Sat • 10am-6pm",
      photo: "/avatars/ava.png",
    },
    {
      id: "stylist-noor",
      name: "Noor Malik",
      specialty: "Precision Barber & Stylist",
      experience: "9 years",
      availability: "Mon-Fri • 11am-7pm",
      photo: "/avatars/noor.png",
    },
    {
      id: "stylist-kai",
      name: "Kai Mercer",
      specialty: "Skin & Scalp Specialist",
      experience: "10 years",
      availability: "Tue-Sun • 12pm-8pm",
      photo: "/avatars/kai.png",
    },
  ],

  // Navigation
  navigation: [
    { id: "services", label: "Services", href: "#services", enabled: true },
    { id: "bridal", label: "Bridal", href: "#bridal", enabled: true },
    { id: "membership", label: "Membership", href: "#membership", enabled: true },
    { id: "contact", label: "Contact", href: "#contact", enabled: true },
  ],

  // Hero Configuration
  hero: {
    headline: "Luxury Beauty, Guided by Intelligence",
    subheadline: "Chat with our AI Stylist for personalized recommendations or book your favorite service below.",
    backgroundImage: "/images/marketing/photo-stone-texture-pattern.jpg",
    primaryCTA: {
      text: "Book Appointment",
      href: "#services",
    },
    secondaryCTA: {
      text: "Explore Menu",
      href: "#services",
    },
  },

  // Trust Indicators
  trustIndicators: {
    yearsExperience: 15,
    clientCount: 50000,
    rating: 4.9,
    reviewCount: 2500,
    certifications: ["International Beauty Association", "Organic Beauty Standards"],
    awards: ["Best Luxury Salon 2024", "Innovation in Beauty Technology"],
  },

  // Feature Flags
  landing_page_enabled: true,
  ai_consult_enabled: true,
  booking_enabled: true,
  membership_enabled: true,
};

const TenantContext = createContext<TenantContextType>({
  tenant: defaultTenant,
});

interface TenantProviderProps {
  children: ReactNode;
  tenant?: Partial<TenantConfig>;
}

export function TenantProvider({ children, tenant }: TenantProviderProps) {
  const tenantConfig: TenantConfig = {
    ...defaultTenant,
    ...tenant,
  };

  return (
    <TenantContext.Provider value={{ tenant: tenantConfig }}>
      {children}
    </TenantContext.Provider>
  );
}

export function useTenant(): TenantContextType {
  const context = useContext(TenantContext);
  return context;
}




