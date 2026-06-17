import { useState, useEffect } from 'react';
import { useTenant, TenantServiceCategory } from '@/context/TenantContext';

export interface LandingCTA {
  label: string;
  href: string;
}

export interface LandingSectionConfig {
  id: string;
  tag?: string;
  headline: string;
  subheadline: string;
  description?: string;
  image: string;
  alignment: 'left' | 'center';
  overlay_opacity: number;
  ctas: LandingCTA[];
  is_active: boolean;
  order: number;
}

export interface LandingHeaderSettings {
  salon_name: string;
  logo_src: string;
  logo_alt: string;
  show_sign_in: boolean;
  tagline: string;
  icon_buttons: Array<{
    icon: 'Sparkles' | 'Calendar' | 'Star';
    label: string;
    href: string;
  }>;
}

export interface LandingHeroSettings {
  autoplay: boolean;
  duration: number;
}

export interface LandingFindSalonSettings {
  title: string;
  subtitle: string;
  placeholder: string;
  brands: string[];
}

export interface LandingFooterSettings {
  background_color: string;
  padding_y: string;
}

export interface LandingPageData {
  id: string;
  tenant_id: string;
  is_active: boolean;
  is_default: boolean;
  header: LandingHeaderSettings;
  hero: LandingHeroSettings;
  sections: LandingSectionConfig[];
  find_salon: LandingFindSalonSettings;
  footer: LandingFooterSettings;
  version: number;
  created_at: string;
  updated_at: string;
}

export interface LandingPageSettings {
  header: LandingHeaderSettings;
  hero: LandingHeroSettings;
  sections: LandingSectionConfig[];
  findSalon: LandingFindSalonSettings;
  footer: LandingFooterSettings;
}

interface UseLandingPageReturn {
  data: LandingPageData | null;
  settings: LandingPageSettings | null;
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

export function useLandingPage(): UseLandingPageReturn {
  const { tenant } = useTenant();
  const [data, setData] = useState<LandingPageData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchLandingPage = async () => {
    if (!tenant?.business_id) {
      setLoading(false);
      setError('No tenant business ID available');
      return;
    }

    try {
      setLoading(true);
      setError(null);

      // Try to fetch tenant-specific settings first
      const response = await fetch(`/api/v1/tenant-landing-settings/public/${tenant.business_id}`);

      if (!response.ok) {
        throw new Error(`Failed to fetch landing page: ${response.status}`);
      }

      const result = await response.json();

      if (result.success && result.data) {
        // Convert tenant config to landing page format
        const tenantConfig = result.data.config;
        const landingPageData: LandingPageData = {
          id: result.data.id || `tenant_${tenant.business_id}`,
          tenant_id: tenant.business_id,
          is_active: result.data.is_active,
          is_default: false,
          header: {
            salon_name: tenantConfig.name,
            logo_src: tenantConfig.logo || '',
            logo_alt: `${tenantConfig.name} Logo`,
            show_sign_in: true,
            tagline: tenantConfig.tagline,
            icon_buttons: [], // Will be populated from navigation if needed
          },
          hero: {
            autoplay: true,
            duration: 5500,
          },
          sections: tenantConfig.serviceCategories
            .filter((cat: TenantServiceCategory) => cat.enabled)
            .slice(0, 3) // Limit to 3 sections for now
            .map((category: TenantServiceCategory, index: number) => ({
              id: category.id,
              tag: 'SERVICE',
              headline: category.name,
              subheadline: `Professional ${category.name.toLowerCase()} services`,
              description: `Explore our premium ${category.name.toLowerCase()} offerings`,
              image: `/images/marketing/${category.id}.jpg`,
              alignment: index % 2 === 0 ? 'left' : 'center',
              overlay_opacity: 0.45,
              ctas: [
                {
                  label: 'View Services',
                  href: `/services/${category.id}`
                }
              ],
              is_active: true,
              order: index,
            })),
          find_salon: {
            title: 'CONTACT US',
            subtitle: 'Get in touch with us for bookings and consultations',
            placeholder: 'Enter pincode or city name',
            brands: [], // Can be populated from tenant config
          },
          footer: {
            background_color: tenantConfig.colors.secondary,
            padding_y: '3.5rem',
          },
          version: result.data.version,
          created_at: result.data.created_at,
          updated_at: result.data.updated_at,
        };

        setData(landingPageData);
      } else {
        throw new Error(result.message || 'Failed to load landing page data');
      }
    } catch (err) {
      console.error('Error fetching landing page:', err);
      setError(err instanceof Error ? err.message : 'Unknown error occurred');
      setData(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLandingPage();
  }, [tenant?.business_id]);

  const settings: LandingPageSettings | null = data ? {
    header: data.header,
    hero: data.hero,
    sections: data.sections.filter(section => section.is_active).sort((a, b) => a.order - b.order),
    findSalon: data.find_salon,
    footer: data.footer,
  } : null;

  return {
    data,
    settings,
    loading,
    error,
    refetch: fetchLandingPage,
  };
}
