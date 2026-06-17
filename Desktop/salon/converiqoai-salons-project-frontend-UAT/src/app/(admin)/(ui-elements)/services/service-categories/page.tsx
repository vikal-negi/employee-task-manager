"use client";

import React, { useState, useEffect, useCallback } from "react";
import PageHeader from "@/components/common/PageHeader";
import { Table, TableBody, TableCell, TableHeader, TableRow } from "@/components/ui/table";
import Button from "@/components/ui/button/Button";
import { Modal } from "@/components/ui/modal";
import { FaPlus, FaEdit, FaTrash, FaChevronRight, FaChevronDown, FaFolder, FaFolderOpen } from "react-icons/fa";
import Alert from "@/components/ui/alert/Alert";
import Loader from "@/components/Loader";
import InputField from "@/components/form/input/InputField";
import Select from "@/components/form/Select";
import AuthService from "@/services/AuthService";

interface ServiceCategory {
  id: string;
  name: string;
  description: string;
  parent_id: string | null;
  parent_name?: string;
  status: 'active' | 'inactive';
  level: number;
  children?: ServiceCategory[];
  created_at: string;
  updated_at: string;
}

const ROOT_CATEGORY_VALUE = "__root__";

export default function ServiceCategoriesPage() {
  const BASE_URL = (process.env.NEXT_PUBLIC_BACKEND_URL || '').replace(/\/+$/, '');

  const getAuthToken = useCallback(() => {
    const authToken = AuthService.getInstance().getToken();
    if (authToken) return authToken;
    if (typeof window === 'undefined') return null;
    return (
      localStorage.getItem('jwtToken') ||
      localStorage.getItem('access_token') ||
      localStorage.getItem('accessToken') ||
      localStorage.getItem('token')
    );
  }, []);

  const executeAuthenticatedRequest = useCallback(async (
    input: string,
    init: RequestInit = {}
  ) => {
    const buildHeaders = () => {
      const token = getAuthToken();
      return {
        ...(init.headers || {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {})
      };
    };

    let response = await fetch(input, {
      ...init,
      headers: buildHeaders(),
    });

    if (response.status !== 401) {
      return response;
    }

    try {
      await AuthService.getInstance().getSessionManager().refreshToken();
      response = await fetch(input, {
        ...init,
        headers: buildHeaders(),
      });
    } catch (refreshError) {
      console.warn('Token refresh failed before retrying service category request:', refreshError);
    }

    return response;
  }, [getAuthToken]);

  // State
  const [categories, setCategories] = useState<ServiceCategory[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(new Set());
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [categoryToDelete, setCategoryToDelete] = useState<ServiceCategory | null>(null);

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    parent_id: '',
    status: 'active' as 'active' | 'inactive'
  });

  // Refs for form inputs
  const nameInputRef = React.useRef<HTMLInputElement>(null);
  const descriptionTextareaRef = React.useRef<HTMLTextAreaElement>(null);


  // Alert state
  const [alert, setAlert] = useState<{
    show: boolean;
    variant: 'success' | 'error';
    title: string;
    message: string;
  }>({ show: false, variant: 'success', title: '', message: '' });

  // Fetch categories
  const fetchCategories = useCallback(async () => {
    try {
      setIsLoading(true);
      const token = getAuthToken();

      if (!token) {
        setAlert({
          show: true,
          variant: 'error',
          title: 'Authentication Required',
          message: 'Please log in to view service categories.'
        });
        return;
      }

      const response = await executeAuthenticatedRequest(`${BASE_URL}/api/v1/service-categories/`, {
        method: 'GET',
        headers: {
          'accept': 'application/json',
        }
      });

      if (response.ok) {
        const data = await response.json();
        // Build hierarchical structure
        const buildHierarchy = (items: ServiceCategory[]): ServiceCategory[] => {
          const itemMap = new Map<string, ServiceCategory>();
          const roots: ServiceCategory[] = [];

          // Create map of all items
          items.forEach(item => {
            itemMap.set(item.id, { ...item, children: [] });
          });

          // Build hierarchy
          items.forEach(item => {
            const mappedItem = itemMap.get(item.id)!;
            if (item.parent_id) {
              const parent = itemMap.get(item.parent_id);
              if (parent) {
                parent.children!.push(mappedItem);
              }
            } else {
              roots.push(mappedItem);
            }
          });

          return roots;
        };

        const hierarchicalCategories = buildHierarchy(data.data || []);
        setCategories(hierarchicalCategories);
      } else if (response.status === 401) {
        setAlert({
          show: true,
          variant: 'error',
          title: 'Authentication Failed',
          message: 'Your session has expired. Please log in again.'
        });
      } else {
        throw new Error('Failed to fetch categories');
      }
    } catch (error) {
      console.error('Failed to fetch categories:', error);
      setAlert({
        show: true,
        variant: 'error',
        title: 'Failed to Load',
        message: 'Unable to load service categories. Please try again.'
      });
    } finally {
      setIsLoading(false);
    }
  }, [BASE_URL, executeAuthenticatedRequest, getAuthToken]);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  // Toggle category expansion
  const toggleCategoryExpansion = (categoryId: string) => {
    setExpandedCategories(prev => {
      const newSet = new Set(prev);
      if (newSet.has(categoryId)) {
        newSet.delete(categoryId);
      } else {
        newSet.add(categoryId);
      }
      return newSet;
    });
  };

  // Render category row with indentation
  const renderCategoryRow = (category: ServiceCategory, level: number = 0): React.ReactElement => {
    const isExpanded = expandedCategories.has(category.id);
    const hasChildren = category.children && category.children.length > 0;
    const indentation = level * 24; // 24px per level

    const rowContent = (
      <TableRow key={category.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
        <TableCell className="px-5 py-4">
          <div className="flex items-center gap-3" style={{ paddingLeft: `${indentation}px` }}>
            {hasChildren ? (
              <button
                onClick={() => toggleCategoryExpansion(category.id)}
                className="p-1 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors"
              >
                {isExpanded ? <FaChevronDown className="w-3 h-3" /> : <FaChevronRight className="w-3 h-3" />}
              </button>
            ) : (
              <div className="w-5" /> // Spacer for alignment
            )}
            {hasChildren ? (
              isExpanded ? <FaFolderOpen className="text-brand-500 w-4 h-4" /> : <FaFolder className="text-brand-500 w-4 h-4" />
            ) : (
              <div className="w-4 h-4 bg-brand-200 dark:bg-brand-900/40 rounded-full" />
            )}
            <span className="font-medium text-gray-900 dark:text-white">
              {category.name}
            </span>
          </div>
        </TableCell>
        <TableCell className="px-5 py-4 text-gray-500 text-start text-theme-sm dark:text-gray-400">
          {category.description}
        </TableCell>
        <TableCell className="px-5 py-4 text-gray-500 text-start text-theme-sm dark:text-gray-400">
          {category.parent_name || 'Root'}
        </TableCell>
        <TableCell className="px-5 py-4 text-start">
          <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest ${category.status === 'active'
            ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-800/30'
            : 'bg-rose-50 text-rose-600 dark:bg-rose-900/20 dark:text-rose-400 border border-rose-100 dark:border-rose-800/30'
            }`}>
            {category.status === 'active' ? 'Active' : 'Inactive'}
          </span>
        </TableCell>
        <TableCell className="px-5 py-4 text-start">
          <div className="flex items-center gap-2">
            <Button
              size="sm"
              variant="outline"
              className="border-brand-200 text-brand-600 hover:bg-brand-50 hover:border-brand-500 dark:border-gray-700 dark:text-brand-400 rounded-full"
              onClick={() => {
                setSelectedCategory(category);
                setFormData({
                  name: category.name,
                  description: category.description,
                  parent_id: category.parent_id?.toString() || ROOT_CATEGORY_VALUE,
                  status: category.status
                });
                setShowEditModal(true);
              }}
            >
              <FaEdit className="w-3 h-3" />
            </Button>
            <Button
              size="sm"
              variant="outline"
              className="border-rose-100 text-rose-500 hover:bg-rose-50 hover:border-rose-400 dark:border-gray-700 dark:text-rose-400 rounded-full"
              onClick={() => {
                setCategoryToDelete(category);
                setShowDeleteModal(true);
              }}
            >
              <FaTrash className="w-3 h-3" />
            </Button>
          </div>
        </TableCell>
      </TableRow>
    );

    // Return array of rows (current row + children if expanded)
    const rows = [rowContent];

    if (isExpanded && category.children && category.children.length > 0) {
      category.children.forEach(child => {
        rows.push(renderCategoryRow(child, level + 1));
      });
    }

    return <React.Fragment key={`category-${category.id}`}>{rows}</React.Fragment>;
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    console.log('Form submission:', selectedCategory ? 'UPDATE' : 'CREATE');
    console.log('Selected category:', selectedCategory);

    try {
      const token = getAuthToken();
      console.log('Token available:', !!token);

      if (!token) {
        setAlert({
          show: true,
          variant: 'error',
          title: 'Authentication Required',
          message: 'Please log in to save categories.'
        });
        return;
      }

      if (!formData.name) {
        setAlert({
          show: true,
          variant: 'error',
          title: 'Validation Error',
          message: 'Category name is required.'
        });
        return;
      }

      const payload = {
        name: formData.name,
        description: descriptionTextareaRef.current?.value || '',
        parent_id: !formData.parent_id || formData.parent_id === ROOT_CATEGORY_VALUE ? null : formData.parent_id,
        status: formData.status
      };

      console.log('Payload:', payload);

      const url = selectedCategory
        ? `${BASE_URL}/api/v1/service-categories/${selectedCategory.id}`
        : `${BASE_URL}/api/v1/service-categories/`;

      const method = selectedCategory ? 'PUT' : 'POST';
      console.log('Method:', method);
      console.log('URL:', url);

      const response = await executeAuthenticatedRequest(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'accept': 'application/json',
        },
        body: JSON.stringify(payload)
      });

      console.log('Response status:', response.status);
      console.log('Response ok:', response.ok);

      if (response.ok) {
        await fetchCategories();
        setShowAddModal(false);
        setShowEditModal(false);
        setSelectedCategory(null);
        setFormData({ name: '', description: '', parent_id: '', status: 'active' });

        setAlert({
          show: true,
          variant: 'success',
          title: 'Success',
          message: `Category ${selectedCategory ? 'updated' : 'created'} successfully.`
        });
        setTimeout(() => setAlert(a => ({ ...a, show: false })), 3000);
      } else if (response.status === 401) {
        setAlert({
          show: true,
          variant: 'error',
          title: 'Authentication Failed',
          message: 'Your session has expired. Please log in again.'
        });
      } else {
        const errorText = await response.text();
        console.log('Error response:', errorText);
        let detailMessage = errorText;
        try {
          const errorData = JSON.parse(errorText);
          if (errorData.detail) {
            detailMessage = typeof errorData.detail === 'string'
              ? errorData.detail
              : JSON.stringify(errorData.detail);
          }
        } catch (e) {
          // ignore parsing error
        }
        throw new Error(detailMessage || 'Failed to save category');
      }
    } catch (error) {
      console.error('Form submission error:', error);
      setAlert({
        show: true,
        variant: 'error',
        title: 'Error',
        message: error instanceof Error ? error.message : 'Failed to save category. Please try again.'
      });
      setTimeout(() => setAlert(a => ({ ...a, show: false })), 3000);
    }
  };

  // Handle delete
  const handleDelete = async () => {
    if (!categoryToDelete) return;

    console.log('Deleting category:', categoryToDelete.id);

    try {
      const token = getAuthToken();
      console.log('Token available:', !!token);

      if (!token) {
        setAlert({
          show: true,
          variant: 'error',
          title: 'Authentication Required',
          message: 'Please log in to delete categories.'
        });
        return;
      }

      const url = `${BASE_URL}/api/v1/service-categories/${categoryToDelete.id}`;
      console.log('DELETE URL:', url);

      const response = await executeAuthenticatedRequest(url, {
        method: 'DELETE',
        headers: {
          'accept': 'application/json',
        }
      });

      console.log('DELETE Response status:', response.status);
      console.log('DELETE Response ok:', response.ok);

      if (response.ok) {
        await fetchCategories();
        setShowDeleteModal(false);
        setCategoryToDelete(null);

        setAlert({
          show: true,
          variant: 'success',
          title: 'Deleted',
          message: 'Category deleted successfully.'
        });
        setTimeout(() => setAlert(a => ({ ...a, show: false })), 3000);
      } else if (response.status === 401) {
        setAlert({
          show: true,
          variant: 'error',
          title: 'Authentication Failed',
          message: 'Your session has expired. Please log in again.'
        });
      } else {
        const errorText = await response.text();
        console.log('DELETE Error response:', errorText);
        throw new Error(`Failed to delete category: ${errorText}`);
      }
    } catch (error) {
      console.error('DELETE Error:', error);
      setAlert({
        show: true,
        variant: 'error',
        title: 'Error',
        message: error instanceof Error ? error.message : 'Failed to delete category. Please try again.'
      });
      setTimeout(() => setAlert(a => ({ ...a, show: false })), 3000);
    }
  };

  // Get available parent categories (exclude current category and its children)
  const getAvailableParents = (excludeId?: string): ServiceCategory[] => {
    const flattenCategories = (cats: ServiceCategory[]): ServiceCategory[] => {
      return cats.flatMap(cat => [cat, ...flattenCategories(cat.children || [])]);
    };

    const allCategories = flattenCategories(categories);
    return allCategories.filter(cat => cat.id !== excludeId);
  };

  return (
    <div className="pb-20">
      <PageHeader
        title="Service Categories"
        description="Manage your service category hierarchy for organizing salon services."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: "Service Categories" }]}
        tips={[
          "Categories are organized hierarchically - create parent categories first",
          "Use the expand/collapse buttons to navigate the category tree",
          "Child categories inherit settings from their parent categories",
          "Inactive categories won't be available for new services"
        ]}
      />

      {/* Action Bar */}
      <div className="mb-8 rounded-[24px] border border-brand-100 px-8 py-8 flex flex-col gap-4 bg-white dark:bg-gray-800 shadow-sm shadow-brand-500/5">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-4 sm:flex-row sm:gap-4 flex-1">
            <Button
              variant="primary"
              className="flex items-center justify-center gap-3 w-full sm:w-auto px-8 py-3.5 bg-brand-500 hover:bg-brand-600 text-white font-bold rounded-full shadow-lg shadow-brand-500/20 active:scale-95 transition-all"
              onClick={() => {
                setSelectedCategory(null);
                setFormData({ name: '', description: '', parent_id: '', status: 'active' });
                setShowAddModal(true);
              }}
            >
              <FaPlus className="w-3.5 h-3.5" />
              <span>Add New Category</span>
            </Button>
          </div>
        </div>
      </div>

      {/* Categories Table */}
      <div className="mt-4">
        {isLoading ? (
          <div className="text-center mt-10">
            <Loader />
          </div>
        ) : (
          <div className="overflow-x-auto rounded-[28px] border border-brand-100 bg-white dark:bg-gray-900 shadow-sm">
            <div className="min-w-[800px]">
              <Table className="border-collapse bg-white dark:bg-gray-900">
                <TableHeader>
                  <TableRow className="bg-brand-50/50 dark:bg-gray-800/50">
                    <TableCell isHeader className="px-5 py-4 font-bold text-brand-600 dark:text-brand-400 text-start text-[10px] uppercase tracking-[0.2em]">Category Name</TableCell>
                    <TableCell isHeader className="px-5 py-4 font-bold text-brand-600 dark:text-brand-400 text-start text-[10px] uppercase tracking-[0.2em]">Description</TableCell>
                    <TableCell isHeader className="px-5 py-4 font-bold text-brand-600 dark:text-brand-400 text-start text-[10px] uppercase tracking-[0.2em]">Parent Category</TableCell>
                    <TableCell isHeader className="px-5 py-4 font-bold text-brand-600 dark:text-brand-400 text-start text-[10px] uppercase tracking-[0.2em]">Status</TableCell>
                    <TableCell isHeader className="px-5 py-4 font-bold text-brand-600 dark:text-brand-400 text-start text-[10px] uppercase tracking-[0.2em]">Actions</TableCell>
                  </TableRow>
                </TableHeader>
                <TableBody className="divide-y divide-gray-100 dark:divide-white/[0.05]">
                  {categories.length === 0 ? (
                    <TableRow>
                      <TableCell className="py-16 text-center text-[1.1rem]" colSpan={5}>
                        <div className="flex flex-col items-center justify-center">
                          <FaFolder className="text-gray-400 mb-4" size={48} />
                          <span className="mt-2 text-xl font-semibold text-gray-500 dark:text-gray-400">
                            No service categories found.
                          </span>
                          <span className="text-sm text-gray-400 mt-1">
                            Create your first category to get started.
                          </span>
                        </div>
                      </TableCell>
                    </TableRow>
                  ) : (
                    categories.map(category => renderCategoryRow(category))
                  )}
                </TableBody>
              </Table>
            </div>
          </div>
        )}
      </div>

      {/* Add/Edit Modal */}
      <Modal
        isOpen={showAddModal || showEditModal}
        onClose={() => {
          setShowAddModal(false);
          setShowEditModal(false);
          setSelectedCategory(null);
          setFormData({ name: '', description: '', parent_id: '', status: 'active' });
        }}
      >
        <div className="p-8 max-w-full w-[95vw] sm:w-[550px] bg-white dark:bg-gray-950 rounded-[32px]">
          <h3 className="text-2xl font-bold font-heading mb-8 text-gray-900 dark:text-white text-center">
            {showAddModal ? 'New Service Category' : 'Edit Category'}
          </h3>

          <form key={`form-${showAddModal}-${showEditModal}`} onSubmit={handleSubmit} className="space-y-8">
            <div className="space-y-6">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-brand-500 mb-2.5">
                  Category Name
                </label>
                <InputField
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="e.g., Hair Design, Aesthetic Spa"
                  className="rounded-2xl border-brand-100 focus:ring-brand-500/20"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-brand-500 mb-2.5">
                  Description
                </label>
                <textarea
                  ref={descriptionTextareaRef}
                  defaultValue={formData.description}
                  placeholder="Curate your category narrative..."
                  className="w-full px-4 py-3 border border-brand-100 rounded-[20px] focus:outline-none focus:ring-2 focus:ring-brand-500/20 dark:bg-gray-800 dark:border-gray-700 dark:text-white font-medium resize-none"
                  rows={3}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-brand-500 mb-2.5">
                    Parent Category
                  </label>
                  <Select
                    value={formData.parent_id}
                    onChange={(value: string) => setFormData(prev => ({ ...prev, parent_id: value }))}
                    className="rounded-2xl border-brand-100"
                    options={[
                      { value: ROOT_CATEGORY_VALUE, label: '🏠 Root Level' },
                      ...getAvailableParents(selectedCategory?.id).map(cat => ({
                        value: cat.id.toString(),
                        label: `${'  '.repeat(cat.level)}📁 ${cat.name}`
                      }))
                    ]}
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-brand-500 mb-2.5">
                    Status
                  </label>
                  <Select
                    value={formData.status}
                    onChange={(value: string) => setFormData(prev => ({ ...prev, status: value as 'active' | 'inactive' }))}
                    className="rounded-2xl border-brand-100"
                    options={[
                      { value: 'active', label: '🟢 Active' },
                      { value: 'inactive', label: '🔴 Inactive' }
                    ]}
                  />
                </div>
              </div>

              <div className="bg-brand-50/50 dark:bg-brand-900/10 p-5 rounded-[24px] border border-brand-100/50">
                <h4 className="text-xs font-bold text-brand-800 dark:text-brand-300 uppercase tracking-widest mb-3 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-500"></span>
                  Strategy Note
                </h4>
                <ul className="text-xs text-brand-700/80 dark:text-brand-400/80 space-y-2 font-medium">
                  <li>• Use editorial naming conventions for a premium look</li>
                  <li>• Nested categories create a more refined customer journey</li>
                  <li>• Inactive categories remain archived for future seasons</li>
                </ul>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row justify-end gap-3 pt-4">
              <Button
                type="button"
                variant="outline"
                className="w-full sm:w-auto px-8 py-3 rounded-full border-brand-200 text-brand-600 hover:bg-brand-50 font-bold"
                onClick={() => {
                  setShowAddModal(false);
                  setShowEditModal(false);
                  setSelectedCategory(null);
                  setFormData({ name: '', description: '', parent_id: '', status: 'active' });
                }}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                variant="primary"
                className="w-full sm:w-auto px-10 py-3 rounded-full bg-brand-500 hover:bg-brand-600 font-bold shadow-lg shadow-brand-500/20 active:scale-95"
              >
                {showAddModal ? 'Create Category' : 'Save Changes'}
              </Button>
            </div>
          </form>
        </div>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal isOpen={showDeleteModal} onClose={() => setShowDeleteModal(false)}>
        <div className="p-10 max-w-full w-[95vw] sm:w-[450px] bg-white dark:bg-gray-950 rounded-[32px] text-center">
          <div className="w-20 h-20 bg-rose-50 dark:bg-rose-950/30 rounded-full flex items-center justify-center mx-auto mb-6">
            <FaTrash className="w-8 h-8 text-rose-500" />
          </div>
          <h3 className="text-2xl font-bold font-heading mb-4 text-gray-900 dark:text-white">Delete Category</h3>
          <p className="text-gray-500 dark:text-gray-400 mb-8 leading-relaxed">
            Are you sure you want to delete <span className="text-gray-900 dark:text-white font-bold">&ldquo;{categoryToDelete?.name}&rdquo;</span>? This will archive all associated data permanently.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3">
            <Button
              variant="outline"
              className="w-full sm:w-auto px-8 py-3 rounded-full border-brand-200 text-brand-600 font-bold"
              onClick={() => setShowDeleteModal(false)}
            >
              Cancel
            </Button>
            <Button
              variant="outline"
              className="w-full sm:w-auto px-8 py-3 rounded-full bg-rose-500 hover:bg-rose-600 text-white border-transparent font-bold shadow-lg shadow-rose-500/20 active:scale-95"
              onClick={handleDelete}
            >
              Archived
            </Button>
          </div>
        </div>
      </Modal>

      {/* Alert */}
      {alert.show && (
        <Alert
          variant={alert.variant}
          title={alert.title}
          message={alert.message}
          showCloseButton={true}
          onClose={() => setAlert(a => ({ ...a, show: false }))}
        />
      )}
    </div>
  );
}
