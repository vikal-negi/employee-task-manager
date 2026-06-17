'use client';

import { useState, useEffect } from 'react';
import { useTenant } from '@/context/TenantContext';
import {
  Save,
  Eye,
  Image as ImageIcon,
  Palette,
  Type,
  Globe,
  Settings,
  Edit,
  Award
} from 'lucide-react';
import type {
  TenantConfig
} from '@/context/TenantContext';

interface APIResponse<T> {
  success: boolean;
  data: T;
  message: string;
}

interface LandingPageSettings {
  id?: string;
  tenant_id: string;
  is_active: boolean;
  version: number;
  // Full tenant config will be stored here
  config: TenantConfig;
  created_at: string;
  updated_at: string;
}

export default function LandingPageSettings() {
  const { tenant } = useTenant();
  const [settings, setSettings] = useState<LandingPageSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState('basic');
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // Fetch current tenant's landing page settings
  const fetchSettings = async () => {
    if (!tenant?.business_id) return;

    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      const response = await fetch(`/api/v1/tenant-landing-settings/${tenant.business_id}`, {
        headers: token ? { 'Authorization': `Bearer ${token}` } : {},
      });

      if (response.ok) {
        const result: APIResponse<LandingPageSettings> = await response.json();
        if (result.success) {
          setSettings(result.data);
        }
      } else if (response.status === 404) {
        // Settings don&apos;t exist yet, create default
        const defaultSettings: LandingPageSettings = {
          tenant_id: tenant.business_id,
          is_active: true,
          version: 1,
          config: {
            ...tenant,
            business_id: tenant.business_id,
            name: tenant.name,
            tagline: tenant.tagline,
            logo: tenant.logo,
            domain: tenant.domain,
          },
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        };
        setSettings(defaultSettings);
      } else {
        throw new Error('Failed to fetch settings');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load settings');
      console.error('Error fetching landing page settings:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSettings();
  }, [tenant?.business_id]);

  const updateConfig = (configUpdates: Partial<TenantConfig>) => {
    if (!settings) return;
    setSettings({
      ...settings,
      config: { ...settings.config, ...configUpdates }
    });
  };

  const handleSave = async () => {
    if (!settings) return;

    try {
      setSaving(true);
      setError(null);
      setSuccess(null);

      const token = localStorage.getItem('token');
      const method = settings.id ? 'PUT' : 'POST';
      const url = settings.id
        ? `/api/v1/tenant-landing-settings/${settings.tenant_id}`
        : '/api/v1/tenant-landing-settings/';

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          ...(token && { 'Authorization': `Bearer ${token}` }),
        },
        body: JSON.stringify({
          tenant_id: settings.tenant_id,
          is_active: settings.is_active,
          config: settings.config,
        }),
      });

      if (!response.ok) throw new Error('Failed to save settings');

      const result: APIResponse<LandingPageSettings> = await response.json();
      if (result.success) {
        setSuccess('Landing page settings saved successfully!');
        // Update the settings with the returned data (including ID if newly created)
        setSettings(result.data);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save settings');
    } finally {
      setSaving(false);
    }
  };

  const previewPage = () => {
    window.open('/', '_blank');
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!settings) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">No Settings Found</h2>
          <p className="text-gray-600">Unable to load landing page settings.</p>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: 'basic', label: 'Basic Info', icon: Settings },
    { id: 'branding', label: 'Branding', icon: Palette },
    { id: 'content', label: 'Content', icon: Type },
    { id: 'services', label: 'Services', icon: Globe },
    { id: 'sections', label: 'Page Sections', icon: Edit },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto p-6">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2 flex items-center gap-3">
              <Settings className="h-8 w-8 text-blue-600" />
              Landing Page Manager
            </h1>
            <p className="text-gray-600">
              Complete landing page management: branding, content, and configuration for <strong>{settings.config.name}</strong>
            </p>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={previewPage}
              className="flex items-center gap-2 bg-gray-600 text-white px-4 py-2 rounded-md hover:bg-gray-700 transition-colors"
            >
              <Eye className="h-4 w-4" />
              Preview Page
            </button>
            <button
              onClick={handleSave}
              disabled={saving}
              className="flex items-center gap-2 bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 disabled:opacity-50 transition-colors font-medium"
            >
              <Save className="h-4 w-4" />
              {saving ? 'Saving...' : 'Save Settings'}
            </button>
          </div>
        </div>

        {/* Status Messages */}
        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
            {error}
          </div>
        )}

        {success && (
          <div className="mb-6 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded">
            {success}
          </div>
        )}

        {/* Tab Navigation */}
        <div className="mb-6">
          <nav className="flex space-x-1 bg-white p-1 rounded-lg shadow-sm border">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    activeTab === tab.id
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Tab Content */}
        <div className="bg-white rounded-lg shadow-sm border p-6">
          {/* Unified Manager Notice */}
          <div className="mb-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <Settings className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
              <div>
                <h3 className="text-sm font-semibold text-blue-900">Unified Landing Page Manager</h3>
                <p className="text-sm text-blue-700 mt-1">
                  This comprehensive tool combines branding configuration, content management, and tenant settings
                  in one place. Configure everything your landing page needs in the tabs below.
                </p>
              </div>
            </div>
          </div>
          {activeTab === 'basic' && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Basic Information</h2>
              <p className="text-gray-600 mb-6">Set your salon&apos;s fundamental information and branding elements.</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Salon Name
                  </label>
                  <input
                    type="text"
                    value={settings.config.name}
                    onChange={(e) => updateConfig({ name: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter salon name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tagline
                  </label>
                  <input
                    type="text"
                    value={settings.config.tagline}
                    onChange={(e) => updateConfig({ tagline: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter tagline"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Logo URL
                  </label>
                  <div className="flex gap-4">
                    <input
                      type="text"
                      value={settings.config.logo || ''}
                      onChange={(e) => updateConfig({ logo: e.target.value })}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="https://example.com/logo.png"
                    />
                    {settings.config.logo && (
                      <div className="relative w-16 h-16 border border-gray-300 rounded-md overflow-hidden bg-gray-100 flex-shrink-0">
                        <img
                          src={settings.config.logo}
                          alt="Logo Preview"
                          className="w-full h-full object-contain"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                            e.currentTarget.nextElementSibling!.classList.remove('hidden');
                          }}
                        />
                        <div className="hidden absolute inset-0 flex items-center justify-center text-gray-400">
                          <ImageIcon className="h-8 w-8" />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'branding' && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Branding & Colors</h2>
              <p className="text-gray-600 mb-6">Customize your brand colors, typography, and visual identity that will be applied across your entire landing page.</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Primary Color
                  </label>
                  <div className="flex gap-3">
                    <input
                      type="color"
                      value={settings.config.colors.primary}
                      onChange={(e) => updateConfig({
                        colors: { ...settings.config.colors, primary: e.target.value }
                      })}
                      className="w-12 h-10 border border-gray-300 rounded cursor-pointer"
                    />
                    <input
                      type="text"
                      value={settings.config.colors.primary}
                      onChange={(e) => updateConfig({
                        colors: { ...settings.config.colors, primary: e.target.value }
                      })}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono text-sm"
                      placeholder="#B0854C"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Secondary Color
                  </label>
                  <div className="flex gap-3">
                    <input
                      type="color"
                      value={settings.config.colors.secondary}
                      onChange={(e) => updateConfig({
                        colors: { ...settings.config.colors, secondary: e.target.value }
                      })}
                      className="w-12 h-10 border border-gray-300 rounded cursor-pointer"
                    />
                    <input
                      type="text"
                      value={settings.config.colors.secondary}
                      onChange={(e) => updateConfig({
                        colors: { ...settings.config.colors, secondary: e.target.value }
                      })}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono text-sm"
                      placeholder="#2D2D2D"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Accent Color
                  </label>
                  <div className="flex gap-3">
                    <input
                      type="color"
                      value={settings.config.colors.accent}
                      onChange={(e) => updateConfig({
                        colors: { ...settings.config.colors, accent: e.target.value }
                      })}
                      className="w-12 h-10 border border-gray-300 rounded cursor-pointer"
                    />
                    <input
                      type="text"
                      value={settings.config.colors.accent}
                      onChange={(e) => updateConfig({
                        colors: { ...settings.config.colors, accent: e.target.value }
                      })}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono text-sm"
                      placeholder="#F2F2F2"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'content' && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Hero Content</h2>
              <p className="text-gray-600 mb-6">Configure the main hero section that visitors see first - headlines, descriptions, and background imagery.</p>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Hero Headline
                  </label>
                  <input
                    type="text"
                    value={settings.config.hero.headline}
                    onChange={(e) => updateConfig({
                      hero: { ...settings.config.hero, headline: e.target.value }
                    })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter hero headline"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Hero Subheadline
                  </label>
                  <textarea
                    value={settings.config.hero.subheadline}
                    onChange={(e) => updateConfig({
                      hero: { ...settings.config.hero, subheadline: e.target.value }
                    })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-vertical"
                    rows={3}
                    placeholder="Enter hero subheadline"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Hero Background Image URL
                  </label>
                  <div className="flex gap-4">
                    <input
                      type="text"
                      value={settings.config.hero.backgroundImage || ''}
                      onChange={(e) => updateConfig({
                        hero: { ...settings.config.hero, backgroundImage: e.target.value }
                      })}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="https://example.com/hero-image.jpg"
                    />
                    {settings.config.hero.backgroundImage && (
                      <div className="relative w-24 h-16 border border-gray-300 rounded-md overflow-hidden bg-gray-100 flex-shrink-0">
                        <img
                          src={settings.config.hero.backgroundImage}
                          alt="Hero Preview"
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                            e.currentTarget.nextElementSibling!.classList.remove('hidden');
                          }}
                        />
                        <div className="hidden absolute inset-0 flex items-center justify-center text-gray-400">
                          <ImageIcon className="h-6 w-6" />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'services' && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Service Categories</h2>
              <p className="text-gray-600 mb-6">Enable and configure which services appear on your landing page. This controls both the mega menu navigation and the services preview section.</p>

              <div className="space-y-4">
                {settings.config.serviceCategories.map((category, index) => (
                  <div key={category.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={category.enabled}
                          onChange={(e) => {
                            const updatedCategories = [...settings.config.serviceCategories];
                            updatedCategories[index] = { ...category, enabled: e.target.checked };
                            updateConfig({ serviceCategories: updatedCategories });
                          }}
                          className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                        />
                        <h3 className="font-medium text-gray-900">{category.name}</h3>
                      </div>
                      <span className="text-sm text-gray-500">
                        {category.services.filter(s => s.enabled).length} services enabled
                      </span>
                    </div>

                    {category.enabled && (
                      <div className="ml-7 space-y-3">
                        {category.services.map((service, serviceIndex) => (
                          <div key={service.id} className="flex items-center gap-3">
                            <input
                              type="checkbox"
                              checked={service.enabled}
                              onChange={(e) => {
                                const updatedCategories = [...settings.config.serviceCategories];
                                const updatedServices = [...category.services];
                                updatedServices[serviceIndex] = { ...service, enabled: e.target.checked };
                                updatedCategories[index] = { ...category, services: updatedServices };
                                updateConfig({ serviceCategories: updatedCategories });
                              }}
                              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                            />
                            <span className="text-sm text-gray-700">{service.name}</span>
                            {service.price && (
                              <span className="text-sm font-medium text-green-600">{service.price}</span>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'sections' && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Page Sections Editor</h2>
              <p className="text-gray-600 mb-6">
                Edit the actual content that appears on your landing page sections, including hero text, trust indicators, and service previews.
              </p>

              {/* Hero Section Editor */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <Eye className="h-5 w-5 text-blue-600" />
                  Hero Section
                </h3>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Headline
                    </label>
                    <textarea
                      value={settings.config.hero.headline}
                      onChange={(e) => updateConfig({
                        hero: { ...settings.config.hero, headline: e.target.value }
                      })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      rows={2}
                      placeholder="Enter hero headline"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Subheadline
                    </label>
                    <textarea
                      value={settings.config.hero.subheadline}
                      onChange={(e) => updateConfig({
                        hero: { ...settings.config.hero, subheadline: e.target.value }
                      })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      rows={3}
                      placeholder="Enter hero subheadline"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Background Image URL
                    </label>
                    <div className="flex gap-4">
                      <input
                        type="text"
                        value={settings.config.hero.backgroundImage || ''}
                        onChange={(e) => updateConfig({
                          hero: { ...settings.config.hero, backgroundImage: e.target.value }
                        })}
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="https://example.com/hero-image.jpg"
                      />
                      {settings.config.hero.backgroundImage && (
                        <div className="relative w-20 h-16 border border-gray-300 rounded-md overflow-hidden bg-gray-100 flex-shrink-0">
                          <img
                            src={settings.config.hero.backgroundImage}
                            alt="Hero Preview"
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              e.currentTarget.style.display = 'none';
                              e.currentTarget.nextElementSibling!.classList.remove('hidden');
                            }}
                          />
                          <div className="hidden absolute inset-0 flex items-center justify-center text-gray-400">
                            <ImageIcon className="h-6 w-6" />
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Services Preview Section */}
              <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <Globe className="h-5 w-5 text-green-600" />
                  Services Section
                </h3>

                <div className="space-y-4">
                  <div className="text-sm text-gray-600">
                    Services are automatically generated from your enabled service categories above.
                    The section will display {settings.config.serviceCategories.filter(c => c.enabled).length} service categories
                    with {settings.config.serviceCategories.filter(c => c.enabled).reduce((total, cat) => total + cat.services.filter(s => s.enabled).length, 0)} total services.
                  </div>

                  <div className="bg-white rounded-lg p-4 border border-gray-200">
                    <h4 className="font-medium text-gray-900 mb-2">Preview:</h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                      {settings.config.serviceCategories.filter(c => c.enabled).slice(0, 3).map((category) => (
                        <div key={category.id} className="bg-gray-50 rounded-lg p-3">
                          <div className="font-medium text-gray-900">{category.name}</div>
                          <div className="text-gray-600">{category.services.filter(s => s.enabled).length} services</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Trust Indicators Section */}
              <div className="bg-purple-50 border border-purple-200 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <Award className="h-5 w-5 text-purple-600" />
                  Trust Indicators
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Years of Experience
                    </label>
                    <input
                      type="number"
                      value={settings.config.trustIndicators?.yearsExperience || ''}
                      onChange={(e) => updateConfig({
                        trustIndicators: {
                          ...settings.config.trustIndicators,
                          yearsExperience: parseInt(e.target.value) || undefined
                        }
                      })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="15"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Happy Clients
                    </label>
                    <input
                      type="number"
                      value={settings.config.trustIndicators?.clientCount || ''}
                      onChange={(e) => updateConfig({
                        trustIndicators: {
                          ...settings.config.trustIndicators,
                          clientCount: parseInt(e.target.value) || undefined
                        }
                      })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="50000"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Rating (out of 5)
                    </label>
                    <input
                      type="number"
                      step="0.1"
                      min="0"
                      max="5"
                      value={settings.config.trustIndicators?.rating || ''}
                      onChange={(e) => updateConfig({
                        trustIndicators: {
                          ...settings.config.trustIndicators,
                          rating: parseFloat(e.target.value) || undefined
                        }
                      })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="4.9"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Review Count
                    </label>
                    <input
                      type="number"
                      value={settings.config.trustIndicators?.reviewCount || ''}
                      onChange={(e) => updateConfig({
                        trustIndicators: {
                          ...settings.config.trustIndicators,
                          reviewCount: parseInt(e.target.value) || undefined
                        }
                      })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="2500"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
