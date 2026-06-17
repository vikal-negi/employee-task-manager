'use client';

import { useState, useEffect } from 'react';
import { useTenant } from '@/context/TenantContext';
import { LandingPageData, LandingSectionConfig } from '@/hooks/useLandingPage';
import { Eye, Edit, Plus, Trash2, Save, ChevronUp, ChevronDown, Image as ImageIcon } from 'lucide-react';

interface APIResponse<T> {
  success: boolean;
  data: T;
  message: string;
}

export default function LandingPageManager() {
  const { tenant } = useTenant();
  const [landingPages, setLandingPages] = useState<LandingPageData[]>([]);
  const [currentPage, setCurrentPage] = useState<LandingPageData | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<{ show: boolean; index: number }>({ show: false, index: -1 });

  // Fetch landing pages for the tenant
  const fetchLandingPages = async () => {
    if (!tenant?.business_id) return;

    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      const response = await fetch(`/api/v1/landing-page/tenant/${tenant.business_id}/list`, {
        headers: token ? {
          'Authorization': `Bearer ${token}`,
        } : {},
      });

      if (!response.ok) throw new Error('Failed to fetch landing pages');

      const result: APIResponse<LandingPageData[]> = await response.json();
      if (result.success) {
        setLandingPages(result.data);
        if (result.data.length > 0 && !currentPage) {
          setCurrentPage(result.data[0]);
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load landing pages');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLandingPages();
  }, [tenant?.business_id]);

  const handleSave = async () => {
    if (!currentPage) return;

    try {
      setSaving(true);
      setError(null);
      setSuccess(null);

      const method = currentPage.id ? 'PUT' : 'POST';
      const url = currentPage.id
        ? `/api/v1/landing-page/${currentPage.id}`
        : '/api/v1/landing-page/';

      const token = localStorage.getItem('token');
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          ...(token && { 'Authorization': `Bearer ${token}` }),
        },
        body: JSON.stringify({
          tenant_id: tenant?.business_id,
          is_active: currentPage.is_active,
          is_default: currentPage.is_default,
          header: currentPage.header,
          hero: currentPage.hero,
          sections: currentPage.sections,
          find_salon: currentPage.find_salon,
          footer: currentPage.footer,
        }),
      });

      if (!response.ok) throw new Error('Failed to save landing page');

      const result: APIResponse<LandingPageData> = await response.json();
      if (result.success) {
        setSuccess('Landing page saved successfully!');
        await fetchLandingPages(); // Refresh the list
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save landing page');
    } finally {
      setSaving(false);
    }
  };

  const handleCreateNew = () => {
    const newPage: LandingPageData = {
      id: '',
      tenant_id: tenant?.business_id || '',
      is_active: false,
      is_default: false,
      header: {
        salon_name: 'New Salon',
        logo_src: '/images/logo/s_logo.png',
        logo_alt: 'Salon Logo',
        show_sign_in: true,
        tagline: 'Premium Beauty Experience',
        icon_buttons: [
          { icon: 'Sparkles', label: 'VIP Services', href: '#services' },
          { icon: 'Calendar', label: 'Book Now', href: '/booking' },
          { icon: 'Star', label: 'Membership', href: '/membership' },
        ],
      },
      hero: {
        autoplay: true,
        duration: 5500,
      },
      sections: [
        {
          id: 'sample-section',
          tag: 'SAMPLE',
          headline: 'Sample Section',
          subheadline: 'This is a sample section description',
          description: 'Detailed description of the section',
          image: '/images/marketing/membership.jpeg',
          alignment: 'left',
          overlay_opacity: 0.45,
          ctas: [
            { label: 'Learn More', href: '#services' },
          ],
          is_active: true,
          order: 0,
        },
      ],
      find_salon: {
        title: 'CONTACT US',
        subtitle: 'Get in touch with us for bookings and consultations',
        placeholder: 'Enter pincode or city name',
        brands: [],
      },
      footer: {
        background_color: '#000000',
        padding_y: '3.5rem',
      },
      version: 1,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    setCurrentPage(newPage);
    setLandingPages(prev => [...prev, newPage]);
  };

  const updateSection = (index: number, updates: Partial<LandingSectionConfig>) => {
    if (!currentPage) return;

    const updatedSections = [...currentPage.sections];
    updatedSections[index] = { ...updatedSections[index], ...updates };

    setCurrentPage({
      ...currentPage,
      sections: updatedSections,
    });
  };

  const addSection = () => {
    if (!currentPage) return;

    const newSection: LandingSectionConfig = {
      id: `section-${Date.now()}`,
      tag: 'NEW',
      headline: 'New Section',
      subheadline: 'Section description',
      description: 'Detailed section description',
      image: '/images/marketing/membership.jpeg',
      alignment: 'left',
      overlay_opacity: 0.45,
      ctas: [{ label: 'Learn More', href: '#services' }],
      is_active: true,
      order: currentPage.sections.length,
    };

    setCurrentPage({
      ...currentPage,
      sections: [...currentPage.sections, newSection],
    });
  };

  const confirmRemoveSection = (index: number) => {
    setShowDeleteConfirm({ show: true, index });
  };

  const removeSection = () => {
    if (!currentPage || showDeleteConfirm.index === -1) return;

    const updatedSections = currentPage.sections.filter((_, i) => i !== showDeleteConfirm.index);
    setCurrentPage({
      ...currentPage,
      sections: updatedSections,
    });
    setShowDeleteConfirm({ show: false, index: -1 });
  };

  const moveSection = (index: number, direction: 'up' | 'down') => {
    if (!currentPage) return;

    const sections = [...currentPage.sections];
    const newIndex = direction === 'up' ? index - 1 : index + 1;

    if (newIndex < 0 || newIndex >= sections.length) return;

    // Swap sections
    [sections[index], sections[newIndex]] = [sections[newIndex], sections[index]];

    // Update order values
    sections.forEach((section, idx) => {
      section.order = idx;
    });

    setCurrentPage({
      ...currentPage,
      sections,
    });
  };

  const previewPage = () => {
    if (!currentPage) return;
    // Open in new tab for preview
    window.open('/', '_blank');
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2 flex items-center gap-3">
              <Edit className="h-8 w-8 text-blue-600" />
              Landing Page Manager
            </h1>
            <p className="text-gray-600">Manage your salon&apos;s landing page content dynamically</p>
          </div>
          {currentPage && (
            <button
              onClick={previewPage}
              className="flex items-center gap-2 bg-gray-600 text-white px-4 py-2 rounded-md hover:bg-gray-700 transition-colors"
            >
              <Eye className="h-4 w-4" />
              Preview Page
            </button>
          )}
        </div>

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

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar - Landing Pages List */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm border sticky top-6">
              <div className="p-4 border-b bg-gray-50">
                <button
                  onClick={handleCreateNew}
                  className="w-full bg-blue-600 text-white px-4 py-3 rounded-md hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 font-medium"
                >
                  <Plus className="h-4 w-4" />
                  Create New Page
                </button>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <Edit className="h-4 w-4" />
                  Your Landing Pages
                </h3>
                <div className="space-y-3">
                  {landingPages.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                      <Edit className="h-12 w-12 mx-auto mb-3 opacity-50" />
                      <p>No landing pages yet</p>
                      <p className="text-sm">Create your first one!</p>
                    </div>
                  ) : (
                    landingPages.map((page) => (
                      <button
                        key={page.id || 'new'}
                        onClick={() => setCurrentPage(page)}
                        className={`w-full text-left p-4 rounded-lg transition-all duration-200 border ${
                          currentPage?.id === page.id
                            ? 'bg-blue-50 border-blue-300 shadow-sm'
                            : 'hover:bg-gray-50 border-transparent hover:border-gray-200'
                        }`}
                      >
                        <div className="font-medium text-gray-900 truncate mb-1">
                          {page.header.salon_name}
                        </div>
                        <div className="flex items-center gap-2">
                          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                            page.is_active
                              ? 'bg-green-100 text-green-800'
                              : 'bg-gray-100 text-gray-800'
                          }`}>
                            {page.is_active ? 'Active' : 'Inactive'}
                          </span>
                          {page.is_default && (
                            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                              Default
                            </span>
                          )}
                        </div>
                      </button>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Main Content - Page Editor */}
          <div className="lg:col-span-3">
            {currentPage ? (
              <div className="bg-white rounded-lg shadow-sm border">
                <div className="p-6 border-b bg-gray-50">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Edit className="h-6 w-6 text-blue-600" />
                      <div>
                        <h2 className="text-xl font-semibold text-gray-900">
                          Edit: {currentPage.header.salon_name}
                        </h2>
                        <p className="text-sm text-gray-600">
                          Last updated: {new Date(currentPage.updated_at).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <label className="flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={currentPage.is_active}
                          onChange={(e) => setCurrentPage({
                            ...currentPage,
                            is_active: e.target.checked
                          })}
                          className="mr-2 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                        />
                        <span className="text-sm font-medium text-gray-700">Active</span>
                      </label>
                      <label className="flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={currentPage.is_default}
                          onChange={(e) => setCurrentPage({
                            ...currentPage,
                            is_default: e.target.checked
                          })}
                          className="mr-2 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                        />
                        <span className="text-sm font-medium text-gray-700">Default</span>
                      </label>
                      <button
                        onClick={handleSave}
                        disabled={saving}
                        className="flex items-center gap-2 bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
                      >
                        <Save className="h-4 w-4" />
                        {saving ? 'Saving...' : 'Save Changes'}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="p-6 space-y-8">
                  {/* Header Settings */}
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-6 flex items-center gap-2">
                      <Edit className="h-5 w-5 text-blue-600" />
                      Header Settings
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Salon Name
                        </label>
                        <input
                          type="text"
                          value={currentPage.header.salon_name}
                          onChange={(e) => setCurrentPage({
                            ...currentPage,
                            header: { ...currentPage.header, salon_name: e.target.value }
                          })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                          placeholder="Enter salon name"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Tagline
                        </label>
                        <input
                          type="text"
                          value={currentPage.header.tagline}
                          onChange={(e) => setCurrentPage({
                            ...currentPage,
                            header: { ...currentPage.header, tagline: e.target.value }
                          })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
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
                            value={currentPage.header.logo_src}
                            onChange={(e) => setCurrentPage({
                              ...currentPage,
                              header: { ...currentPage.header, logo_src: e.target.value }
                            })}
                            className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                            placeholder="https://example.com/logo.png"
                          />
                          {currentPage.header.logo_src && (
                            <div className="relative w-16 h-16 border border-gray-300 rounded-md overflow-hidden bg-white flex-shrink-0">
                              <img
                                src={currentPage.header.logo_src}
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

                  {/* Sections */}
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center gap-3">
                        <h3 className="text-lg font-semibold text-gray-900">Content Sections</h3>
                        <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">
                          {currentPage.sections.length} sections
                        </span>
                      </div>
                      <button
                        onClick={addSection}
                        className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors text-sm font-medium"
                      >
                        <Plus className="h-4 w-4" />
                        Add Section
                      </button>
                    </div>

                    <div className="space-y-6">
                      {currentPage.sections.map((section, index) => (
                        <div key={section.id} className="border border-gray-200 rounded-lg p-6 bg-gray-50/50 hover:bg-gray-50 transition-colors">
                          <div className="flex items-center justify-between mb-6">
                            <div className="flex items-center gap-4">
                              <div className="flex items-center gap-2">
                                <button
                                  onClick={() => moveSection(index, 'up')}
                                  disabled={index === 0}
                                  className="p-1 text-gray-400 hover:text-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                  <ChevronUp className="h-4 w-4" />
                                </button>
                                <button
                                  onClick={() => moveSection(index, 'down')}
                                  disabled={index === currentPage.sections.length - 1}
                                  className="p-1 text-gray-400 hover:text-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                  <ChevronDown className="h-4 w-4" />
                                </button>
                              </div>
                              <div>
                                <h4 className="font-semibold text-gray-900">
                                  Section {index + 1}: {section.headline || 'Untitled'}
                                </h4>
                                <p className="text-sm text-gray-600">
                                  {section.tag && `${section.tag} • `}Order: {section.order}
                                </p>
                              </div>
                            </div>
                            <button
                              onClick={() => confirmRemoveSection(index)}
                              className="flex items-center gap-2 text-red-600 hover:text-red-800 hover:bg-red-50 px-3 py-1 rounded-md transition-colors text-sm font-medium"
                            >
                              <Trash2 className="h-4 w-4" />
                              Remove
                            </button>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-2">
                                Tag
                              </label>
                              <input
                                type="text"
                                value={section.tag || ''}
                                onChange={(e) => updateSection(index, { tag: e.target.value })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                                placeholder="e.g., LOYALTY"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-2">
                                Headline
                              </label>
                              <input
                                type="text"
                                value={section.headline}
                                onChange={(e) => updateSection(index, { headline: e.target.value })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                                placeholder="Enter main headline"
                              />
                            </div>
                            <div className="md:col-span-2">
                              <label className="block text-sm font-medium text-gray-700 mb-2">
                                Subheadline
                              </label>
                              <input
                                type="text"
                                value={section.subheadline}
                                onChange={(e) => updateSection(index, { subheadline: e.target.value })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                                placeholder="Enter subheadline"
                              />
                            </div>
                            <div className="md:col-span-2">
                              <label className="block text-sm font-medium text-gray-700 mb-2">
                                Description
                              </label>
                              <textarea
                                value={section.description || ''}
                                onChange={(e) => updateSection(index, { description: e.target.value })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors resize-vertical"
                                rows={3}
                                placeholder="Enter detailed description"
                              />
                            </div>
                            <div className="md:col-span-2">
                              <label className="block text-sm font-medium text-gray-700 mb-2">
                                Image URL
                              </label>
                              <div className="flex gap-3">
                                <input
                                  type="text"
                                  value={section.image}
                                  onChange={(e) => updateSection(index, { image: e.target.value })}
                                  className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                                  placeholder="https://example.com/image.jpg"
                                />
                                {section.image && (
                                  <div className="relative w-16 h-16 border border-gray-300 rounded-md overflow-hidden bg-gray-100 flex-shrink-0">
                                    <img
                                      src={section.image}
                                      alt="Preview"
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
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow-sm border p-12 text-center">
                <div className="max-w-md mx-auto">
                  <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Edit className="h-12 w-12 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">No Landing Page Selected</h3>
                  <p className="text-gray-600 mb-6">
                    Choose an existing landing page from the sidebar to edit, or create a new one to get started.
                  </p>
                  <button
                    onClick={handleCreateNew}
                    className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition-colors font-medium"
                  >
                    <Plus className="h-5 w-5" />
                    Create Your First Landing Page
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Delete Confirmation Modal */}
        {showDeleteConfirm.show && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex-shrink-0 w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                  <Trash2 className="h-5 w-5 text-red-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">Delete Section</h3>
                  <p className="text-sm text-gray-600">Are you sure you want to delete this section? This action cannot be undone.</p>
                </div>
              </div>
              <div className="flex justify-end gap-3">
                <button
                  onClick={() => setShowDeleteConfirm({ show: false, index: -1 })}
                  className="px-4 py-2 text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={removeSection}
                  className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
                >
                  Delete Section
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
