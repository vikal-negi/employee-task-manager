"use client";

import React, { useState, useEffect, useCallback } from "react";
import PageHeader from "@/components/common/PageHeader";
import { Table, TableBody, TableCell, TableHeader, TableRow } from "@/components/ui/table";
import Button from "@/components/ui/button/Button";
import { Modal } from "@/components/ui/modal";
import { FaPlus, FaEdit, FaTrash, FaSearch, FaChevronDown, FaChevronUp } from "react-icons/fa";
import Alert from "@/components/ui/alert/Alert";
import Loader from "@/components/Loader";
import InputField from "@/components/form/input/InputField";
import Select from "@/components/form/Select";
import AuthService from "@/services/AuthService";

interface Service {
  id: string;
  service_id: string;
  name: string;
  description: string;
  category_id: string;
  category_name: string;
  appointment_service_id?: string;
  duration_minutes: number;
  price: number;
  cost_price?: number;
  commission_percentage?: number;
  status: 'active' | 'inactive';
  is_featured: boolean;
  max_advance_booking_days: number;
  preparation_time_minutes: number;
  cleanup_time_minutes: number;
  created_at: string;
  updated_at: string;
}

interface ServiceCategory {
  id: string;
  name: string;
  status: 'active' | 'inactive';
}

interface AppointmentService {
  id: string;
  name: string;
  active?: boolean;
}

async function parseJsonResponse<T>(response: Response): Promise<T | null> {
  const contentType = response.headers.get('content-type') || '';

  if (!contentType.includes('application/json')) {
    const responseText = await response.text().catch(() => '');
    console.warn('Expected JSON response but received:', {
      status: response.status,
      contentType,
      bodyPreview: responseText.slice(0, 200)
    });
    return null;
  }

  return response.json() as Promise<T>;
}

function AccordionSection({
  id,
  title,
  isExpanded,
  onToggle,
  children
}: {
  id: string;
  title: string;
  isExpanded: boolean;
  onToggle: (section: string) => void;
  children: React.ReactNode;
}) {
  return (
    <div className="border border-brand-100 dark:border-gray-700 rounded-[20px] mb-4 overflow-hidden shadow-sm shadow-brand-500/5">
      <button
        type="button"
        onClick={() => onToggle(id)}
        className="w-full flex items-center justify-between p-5 text-left bg-brand-50/30 dark:bg-gray-800/50 hover:bg-brand-50 dark:hover:bg-gray-800 transition-colors"
      >
        <span className="font-bold text-xs uppercase tracking-widest text-brand-600 dark:text-brand-300">{title}</span>
        {isExpanded ? (
          <FaChevronUp className="w-3.5 h-3.5 text-brand-500" />
        ) : (
          <FaChevronDown className="w-3.5 h-3.5 text-brand-500" />
        )}
      </button>
      {isExpanded && (
        <div className="p-6 space-y-6 bg-white dark:bg-gray-950">
          {children}
        </div>
      )}
    </div>
  );
}

export default function ServiceMasterPage() {
  const BASE_URL = (process.env.NEXT_PUBLIC_BACKEND_URL || '').replace(/\/+$/, '');

  // State
  const [services, setServices] = useState<Service[]>([]);
  const [categories, setCategories] = useState<ServiceCategory[]>([]);
  const [appointmentServices, setAppointmentServices] = useState<AppointmentService[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [serviceToDelete, setServiceToDelete] = useState<Service | null>(null);

  // Filter and search state
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive'>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');

  // Form accordion state
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set(['basic']));

  // Form state
  const [formData, setFormData] = useState({
    service_id: '',
    name: '',
    description: '',
    category_id: '',
    appointment_service_id: '',
    duration_minutes: '60', // Default 1 hour
    price: '',
    cost_price: '',
    commission_percentage: '15', // Default 15%
    status: 'active' as 'active' | 'inactive',
    is_featured: false,
    max_advance_booking_days: '30', // Default 30 days
    preparation_time_minutes: '15', // Default 15 minutes
    cleanup_time_minutes: '10' // Default 10 minutes
  });


  // Alert state
  const [alert, setAlert] = useState<{
    show: boolean;
    variant: 'success' | 'error';
    title: string;
    message: string;
  }>({ show: false, variant: 'success', title: '', message: '' });

  // Fetch data
  const fetchServices = useCallback(async () => {
    try {
      setIsLoading(true);
      const token = AuthService.getInstance().getToken();
      console.log('Fetching services, token available:', !!token);

      if (!token) {
        setAlert({
          show: true,
          variant: 'error',
          title: 'Authentication Required',
          message: 'Please log in to view services.'
        });
        return;
      }

      const response = await fetch(`${BASE_URL}/api/v1/services/`, {
        method: 'GET',
        headers: {
          'accept': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });

      console.log('Services fetch response status:', response.status);

      if (response.ok) {
        const data = await parseJsonResponse<{ data?: Service[] }>(response);
        console.log('Services data:', data);
        setServices(data?.data || []);
      } else if (response.status === 401) {
        setAlert({
          show: true,
          variant: 'error',
          title: 'Authentication Failed',
          message: 'Your session has expired. Please log in again.'
        });
      } else {
        throw new Error('Failed to fetch services');
      }
    } catch (error) {
      console.error('Failed to fetch services:', error);
      setAlert({
        show: true,
        variant: 'error',
        title: 'Failed to Load',
        message: 'Unable to load services. Please try again.'
      });
    } finally {
      setIsLoading(false);
    }
  }, [BASE_URL]);

  const fetchCategories = useCallback(async () => {
    try {
      const token = AuthService.getInstance().getToken();

      if (!token) {
        console.log('No token available for fetching categories');
        return;
      }

      const response = await fetch(`${BASE_URL}/api/v1/service-categories/`, {
        method: 'GET',
        headers: {
          'accept': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });

      console.log('Categories fetch response status:', response.status);

      if (response.ok) {
        const data = await parseJsonResponse<{ data?: ServiceCategory[] }>(response);
        console.log('Categories data:', data);
        setCategories(data?.data || []);
      } else if (response.status === 401) {
        console.log('Authentication failed for categories');
      } else {
        console.log('Failed to fetch categories, status:', response.status);
      }
    } catch (error) {
      console.error('Failed to fetch categories:', error);
    }
  }, [BASE_URL]);

  const fetchAppointmentServices = useCallback(async () => {
    try {
      const token = AuthService.getInstance().getToken();

      if (!token) {
        return;
      }

      const response = await fetch(`${BASE_URL}/appointment/admin/services`, {
        method: 'GET',
        headers: {
          'accept': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await parseJsonResponse<AppointmentService[] | { data?: AppointmentService[] }>(response);
        const items = Array.isArray(data) ? data : (data?.data || []);
        setAppointmentServices(items.filter((item: AppointmentService) => item && item.active !== false));
      } else {
        setAppointmentServices([]);
      }
    } catch (error) {
      console.warn('Failed to fetch appointment services:', error);
      setAppointmentServices([]);
    }
  }, [BASE_URL]);

  useEffect(() => {
    fetchServices();
    fetchCategories();
    fetchAppointmentServices();
  }, [fetchServices, fetchCategories, fetchAppointmentServices]);

  // Toggle accordion section
  const toggleSection = (section: string) => {
    setExpandedSections(prev => {
      const newSet = new Set(prev);
      if (newSet.has(section)) {
        newSet.delete(section);
      } else {
        newSet.add(section);
      }
      return newSet;
    });
  };

  // Filter services
  const filteredServices = services.filter(service => {
    const matchesSearch = searchQuery === '' ||
      service.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.service_id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.description.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = statusFilter === 'all' || service.status === statusFilter;
    const matchesCategory = categoryFilter === 'all' || service.category_id.toString() === categoryFilter;

    return matchesSearch && matchesStatus && matchesCategory;
  });

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    console.log('Service form submission:', selectedService ? 'UPDATE' : 'CREATE');

    try {
      const token = AuthService.getInstance().getToken();

      if (!token) {
        setAlert({
          show: true,
          variant: 'error',
          title: 'Authentication Required',
          message: 'Please log in to save services.'
        });
        return;
      }

      if (!formData.category_id) {
        setAlert({
          show: true,
          variant: 'error',
          title: 'Validation Error',
          message: 'Please select a service category.'
        });
        return;
      }

      if (!formData.name || !formData.service_id) {
        setAlert({
          show: true,
          variant: 'error',
          title: 'Validation Error',
          message: 'Service ID and Name are required.'
        });
        return;
      }

      const payload = {
        service_id: formData.service_id,
        name: formData.name,
        description: formData.description,
        category_id: formData.category_id, // ObjectId string
        appointment_service_id: formData.appointment_service_id || null,
        duration_minutes: parseInt(formData.duration_minutes || '0'),
        price: parseFloat(formData.price || '0'),
        cost_price: formData.cost_price ? parseFloat(formData.cost_price) : null,
        commission_percentage: formData.commission_percentage ? parseFloat(formData.commission_percentage) : null,
        status: formData.status,
        is_featured: formData.is_featured,
        max_advance_booking_days: parseInt(formData.max_advance_booking_days || '0'),
        preparation_time_minutes: parseInt(formData.preparation_time_minutes || '0'),
        cleanup_time_minutes: parseInt(formData.cleanup_time_minutes || '0')
      };

      console.log('Service payload:', payload);

      const url = selectedService
        ? `${BASE_URL}/api/v1/services/${selectedService.id}`
        : `${BASE_URL}/api/v1/services/`;

      const method = selectedService ? 'PUT' : 'POST';
      console.log('Service method:', method, 'URL:', url);

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'accept': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(payload)
      });

      console.log('Service submit response status:', response.status);

      if (response.ok) {
        await fetchServices();
        setShowAddModal(false);
        setShowEditModal(false);
        setSelectedService(null);
        resetForm();

        setAlert({
          show: true,
          variant: 'success',
          title: 'Success',
          message: `Service ${selectedService ? 'updated' : 'created'} successfully.`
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
        console.log('Service submit error response:', errorText);
        const errorData = await parseJsonResponse<{ detail?: string }>(response) || {};
        throw new Error(errorData.detail || `Failed to save service: ${errorText}`);
      }
    } catch (error) {
      console.error('Service submit error:', error);
      setAlert({
        show: true,
        variant: 'error',
        title: 'Error',
        message: error instanceof Error ? error.message : 'Failed to save service. Please try again.'
      });
      setTimeout(() => setAlert(a => ({ ...a, show: false })), 3000);
    }
  };

  // Reset form
  // Generate unique service ID
  const generateServiceId = () => {
    const timestamp = Date.now().toString().slice(-4);
    const random = Math.floor(Math.random() * 100).toString().padStart(2, '0');
    return `SVC${timestamp}${random}`;
  };

  const resetForm = () => {
    const newServiceId = generateServiceId();
    setFormData({
      service_id: newServiceId,
      name: '',
      description: '',
      category_id: '',
      appointment_service_id: '',
      duration_minutes: '60', // Default 1 hour
      price: '',
      cost_price: '',
      commission_percentage: '15', // Default 15%
      status: 'active',
      is_featured: false,
      max_advance_booking_days: '30', // Default 30 days
      preparation_time_minutes: '15', // Default 15 minutes
      cleanup_time_minutes: '10' // Default 10 minutes
    });
    setExpandedSections(new Set(['basic', 'pricing']));
  };

  // Handle delete
  const handleDelete = async () => {
    if (!serviceToDelete) return;

    console.log('Deleting service:', serviceToDelete.id);

    try {
      const token = AuthService.getInstance().getToken();

      if (!token) {
        setAlert({
          show: true,
          variant: 'error',
          title: 'Authentication Required',
          message: 'Please log in to delete services.'
        });
        return;
      }

      const response = await fetch(`${BASE_URL}/api/v1/services/${serviceToDelete.id}`, {
        method: 'DELETE',
        headers: {
          'accept': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });

      console.log('Service delete response status:', response.status);

      if (response.ok) {
        await fetchServices();
        setShowDeleteModal(false);
        setServiceToDelete(null);

        setAlert({
          show: true,
          variant: 'success',
          title: 'Deleted',
          message: 'Service deleted successfully.'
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
        console.log('Service delete error response:', errorText);
        throw new Error(`Failed to delete service: ${errorText}`);
      }
    } catch (error) {
      console.error('Service delete error:', error);
      setAlert({
        show: true,
        variant: 'error',
        title: 'Error',
        message: error instanceof Error ? error.message : 'Failed to delete service. Please try again.'
      });
      setTimeout(() => setAlert(a => ({ ...a, show: false })), 3000);
    }
  };

  return (
    <div className="pb-20">
      <PageHeader
        title="Service Master"
        description="Manage your salon services with detailed configuration and pricing."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: "Service Master" }]}
        tips={[
          "Use the accordion sections to organize service details",
          "Set appropriate duration and pricing for accurate scheduling",
          "Featured services appear prominently in customer-facing displays",
          "Configure preparation and cleanup times for efficient scheduling"
        ]}
      />

      {/* Action Bar */}
      <div className="mb-8 rounded-[24px] border border-brand-100 px-8 py-8 flex flex-col gap-4 bg-white dark:bg-gray-800 shadow-sm shadow-brand-500/5">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-4 sm:flex-row sm:gap-4 flex-1">
            {/* Search */}
            <div className="flex flex-row flex-1 min-w-[220px] sm:basis-[40%] max-w-[400px] items-center">
              <div className="relative w-full">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-400 pointer-events-none">
                  <FaSearch className="w-3.5 h-3.5" />
                </span>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search services..."
                  className="pl-12 pr-4 py-3 bg-brand-50/30 border border-brand-100 rounded-full font-medium focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 text-sm dark:bg-gray-700 dark:border-gray-600 dark:text-white w-full transition-all duration-300"
                />
              </div>
            </div>

            {/* Filters */}
            <div className="flex flex-row gap-3">
              <Select
                defaultValue={statusFilter}
                onChange={(value: string) => setStatusFilter(value as 'all' | 'active' | 'inactive')}
                options={[
                  { value: 'all', label: 'All Status' },
                  { value: 'active', label: 'Active' },
                  { value: 'inactive', label: 'Inactive' }
                ]}
                className="w-36 rounded-full border-brand-100"
              />
              <Select
                defaultValue={categoryFilter}
                onChange={(value: string) => setCategoryFilter(value)}
                options={[
                  { value: 'all', label: 'All Categories' },
                  ...categories.map(cat => ({
                    value: cat.id.toString(),
                    label: cat.name
                  }))
                ]}
                className="w-44 rounded-full border-brand-100"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-row flex-wrap gap-2 sm:gap-3 justify-start md:justify-end">
            <Button
              variant="primary"
              className="flex items-center justify-center gap-3 w-full sm:w-auto px-8 py-3.5 bg-brand-500 hover:bg-brand-600 text-white font-bold rounded-full shadow-lg shadow-brand-500/20 active:scale-95 transition-all"
              onClick={() => {
                setSelectedService(null);
                resetForm();
                setShowAddModal(true);
              }}
            >
              <FaPlus className="w-3.5 h-3.5" />
              <span>New Service</span>
            </Button>
          </div>
        </div>
      </div>

      {/* Services Table */}
      <div className="mt-4">
        {isLoading ? (
          <div className="text-center mt-10">
            <Loader />
          </div>
        ) : (
          <div className="overflow-x-auto rounded-[32px] border border-brand-100 bg-white dark:bg-gray-900 shadow-sm">
            <div className="min-w-[1200px]">
              <Table className="border-collapse bg-white dark:bg-gray-900">
                <TableHeader>
                  <TableRow className="bg-brand-50/50 dark:bg-gray-800/50">
                    <TableCell isHeader className="px-5 py-4 font-bold text-brand-600 dark:text-brand-400 text-start text-[10px] uppercase tracking-[0.2em]">Service ID</TableCell>
                    <TableCell isHeader className="px-5 py-4 font-bold text-brand-600 dark:text-brand-400 text-start text-[10px] uppercase tracking-[0.2em]">Name</TableCell>
                    <TableCell isHeader className="px-5 py-4 font-bold text-brand-600 dark:text-brand-400 text-start text-[10px] uppercase tracking-[0.2em]">Category</TableCell>
                    <TableCell isHeader className="px-5 py-4 font-bold text-brand-600 dark:text-brand-400 text-start text-[10px] uppercase tracking-[0.2em]">Booking Dept</TableCell>
                    <TableCell isHeader className="px-5 py-4 font-bold text-brand-600 dark:text-brand-400 text-start text-[10px] uppercase tracking-[0.2em]">Duration</TableCell>
                    <TableCell isHeader className="px-5 py-4 font-bold text-brand-600 dark:text-brand-400 text-start text-[10px] uppercase tracking-[0.2em]">Price</TableCell>
                    <TableCell isHeader className="px-5 py-4 font-bold text-brand-600 dark:text-brand-400 text-start text-[10px] uppercase tracking-[0.2em]">Status</TableCell>
                    <TableCell isHeader className="px-5 py-4 font-bold text-brand-600 dark:text-brand-400 text-start text-[10px] uppercase tracking-[0.2em]">Featured</TableCell>
                    <TableCell isHeader className="px-5 py-4 font-bold text-brand-600 dark:text-brand-400 text-start text-[10px] uppercase tracking-[0.2em]">Actions</TableCell>
                  </TableRow>
                </TableHeader>
                <TableBody className="divide-y divide-gray-100 dark:divide-white/[0.05]">
                  {filteredServices.length === 0 ? (
                    <TableRow>
                      <TableCell className="py-16 text-center text-[1.1rem]" colSpan={9}>
                        <div className="flex flex-col items-center justify-center">
                          <span className="mt-2 text-xl font-semibold text-gray-500 dark:text-gray-400">
                            No services found.
                          </span>
                          <span className="text-sm text-gray-400 mt-1">
                            {services.length === 0 ? 'Create your first service to get started.' : 'Try adjusting your search or filters.'}
                          </span>
                        </div>
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredServices.map((service) => (
                      <TableRow key={service.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                        <TableCell className="px-5 py-4 text-gray-500 text-start text-theme-sm dark:text-gray-400 font-mono">
                          {service.service_id}
                        </TableCell>
                        <TableCell className="px-5 py-4 text-start">
                          <div>
                            <span className="font-medium text-gray-800 text-theme-sm dark:text-white/90">
                              {service.name}
                            </span>
                            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 line-clamp-2">
                              {service.description}
                            </p>
                          </div>
                        </TableCell>
                        <TableCell className="px-5 py-4 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                          {service.category_name}
                        </TableCell>
                        <TableCell className="px-5 py-4 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                          {appointmentServices.find(item => item.id === service.appointment_service_id)?.name || 'Not mapped'}
                        </TableCell>
                        <TableCell className="px-5 py-4 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                          {service.duration_minutes} min
                        </TableCell>
                        <TableCell className="px-5 py-4 text-gray-500 text-start text-theme-sm dark:text-gray-400 font-medium">
                          ₹{service.price.toFixed(2)}
                        </TableCell>
                        <TableCell className="px-5 py-4 text-start">
                          <span className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${service.status === 'active'
                            ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-800/30'
                            : 'bg-rose-50 text-rose-600 dark:bg-rose-900/20 dark:text-rose-400 border border-rose-100 dark:border-rose-800/30'
                            }`}>
                            {service.status === 'active' ? 'Active' : 'Inactive'}
                          </span>
                        </TableCell>
                        <TableCell className="px-5 py-4 text-start">
                          {service.is_featured && (
                            <span className="inline-flex items-center px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest bg-brand-50 text-brand-600 dark:bg-brand-900/20 dark:text-brand-400 border border-brand-100 dark:border-brand-800/30">
                              Featured
                            </span>
                          )}
                        </TableCell>
                        <TableCell className="px-5 py-4 text-start">
                          <div className="flex items-center gap-2">
                            <Button
                              size="sm"
                              variant="outline"
                              className="border-brand-200 text-brand-600 hover:bg-brand-50 hover:border-brand-500 dark:border-gray-700 dark:text-brand-400 rounded-full"
                              onClick={() => {
                                setSelectedService(service);
                                setFormData({
                                  service_id: service.service_id,
                                  name: service.name,
                                  description: service.description,
                                  category_id: service.category_id.toString(),
                                  appointment_service_id: service.appointment_service_id || '',
                                  duration_minutes: service.duration_minutes.toString(),
                                  price: service.price.toString(),
                                  cost_price: service.cost_price?.toString() || '',
                                  commission_percentage: service.commission_percentage?.toString() || '',
                                  status: service.status,
                                  is_featured: service.is_featured,
                                  max_advance_booking_days: service.max_advance_booking_days.toString(),
                                  preparation_time_minutes: service.preparation_time_minutes.toString(),
                                  cleanup_time_minutes: service.cleanup_time_minutes.toString()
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
                                setServiceToDelete(service);
                                setShowDeleteModal(true);
                              }}
                            >
                              <FaTrash className="w-3 h-3" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))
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
          setSelectedService(null);
          resetForm();
        }}
        className="max-w-2xl"
      >
        <div className="p-6 max-w-full w-[90vw] max-h-[90vh] overflow-y-auto">
          <h3 className="text-xl font-semibold font-heading mb-6 text-gray-900 dark:text-white">
            {showAddModal ? 'Add Service' : 'Edit Service'}
          </h3>

          {/* Workflow Guide */}
          <div className="bg-gradient-to-r from-brand-50 to-secondary-50 dark:from-brand-900/20 dark:to-secondary-900/20 p-5 rounded-2xl mb-8 border border-brand-100/50">
            <div className="flex flex-wrap items-center gap-4 text-xs font-bold uppercase tracking-widest text-brand-700 dark:text-brand-300">
              <span className="bg-brand-500 text-white px-2 py-0.5 rounded">Setup</span>
              <span>1. Category</span>
              <span className="text-brand-400">→</span>
              <span>2. Identity</span>
              <span className="text-brand-400">→</span>
              <span>3. Value</span>
              <span className="text-brand-400">→</span>
              <span>4. Expert Controls</span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Basic Information */}
            <AccordionSection id="basic" title="📋 1. Choose Category & Basic Info" isExpanded={expandedSections.has('basic')} onToggle={toggleSection}>
              <div className="space-y-4">
                {/* Category First - Most Important */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Category *
                  </label>
                  <Select
                    value={formData.category_id}
                    onChange={(value: string) => setFormData(prev => ({ ...prev, category_id: value }))}
                    options={categories.length > 0 ? categories.map(cat => ({
                      value: cat.id.toString(),
                      label: cat.name
                    })) : []}
                    placeholder={categories.length > 0 ? "👆 First, select a service category" : "⚠️ No categories available - create one first!"}
                  />
                  {categories.length === 0 && (
                    <p className="text-xs text-orange-600 mt-1">
                      💡 You need to create service categories first. Go to &ldquo;Service Categories&rdquo; section.
                    </p>
                  )}
                  <p className="text-xs text-gray-500 mt-1">Choose the category this service belongs to</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Booking Department
                  </label>
                  <Select
                    value={formData.appointment_service_id}
                    onChange={(value: string) => setFormData(prev => ({ ...prev, appointment_service_id: value }))}
                    options={[
                      { value: '', label: 'No booking mapping' },
                      ...appointmentServices.map(service => ({
                        value: service.id,
                        label: service.name
                      }))
                    ]}
                    placeholder="Select appointment department/calendar"
                  />
                  <p className="text-xs text-gray-500 mt-1">Required if this service should appear in chatbot booking with dashboard slots.</p>
                </div>

                {/* Then Service Details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Service ID *
                    </label>
                    <InputField
                      type="text"
                      value={formData.service_id}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData(prev => ({ ...prev, service_id: e.target.value }))}
                      placeholder="Auto-generated"
                      className="bg-gray-50 dark:bg-gray-800"
                    />
                    <p className="text-xs text-gray-500 mt-1">Auto-generated unique identifier</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Service Name *
                    </label>
                    <InputField
                      type="text"
                      value={formData.name}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                      placeholder="e.g., Hair Cut & Styling"
                    />
                    <p className="text-xs text-gray-500 mt-1">Enter a descriptive service name</p>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Description
                  </label>
                  <textarea
                    value={formData.description}
                    onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                    placeholder="Enter service description"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                    rows={3}
                  />
                </div>
              </div>

            </AccordionSection>

            {/* 💰 Pricing & Duration */}
            <AccordionSection id="pricing" title="💰 2. Set Pricing & Duration" isExpanded={expandedSections.has('pricing')} onToggle={toggleSection}>
              <div className="space-y-6">
                {/* Duration */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Duration (minutes) *
                    </label>
                    <InputField
                      type="number"
                      value={formData.duration_minutes}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData(prev => ({ ...prev, duration_minutes: e.target.value }))}
                      placeholder="60"
                      min="1"
                    />
                    <p className="text-xs text-gray-500 mt-1">How long this service takes</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Commission (%)
                    </label>
                    <InputField
                      type="number"
                      value={formData.commission_percentage}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData(prev => ({ ...prev, commission_percentage: e.target.value }))}
                      placeholder="15"
                      step={0.01}
                      min="0"
                      max="100"
                    />
                    <p className="text-xs text-gray-500 mt-1">Staff commission percentage</p>
                  </div>
                </div>

                {/* Pricing */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Selling Price (₹) *
                    </label>
                    <InputField
                      type="number"
                      value={formData.price}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData(prev => ({ ...prev, price: e.target.value }))}
                      placeholder="500"
                      step={0.01}
                      min="0"
                    />
                    <p className="text-xs text-gray-500 mt-1">Price charged to customers</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Cost Price (₹)
                    </label>
                    <InputField
                      type="number"
                      value={formData.cost_price}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData(prev => ({ ...prev, cost_price: e.target.value }))}
                      placeholder="200"
                      step={0.01}
                      min="0"
                    />
                    <p className="text-xs text-gray-500 mt-1">Your actual cost for this service</p>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Commission Percentage (%)
                </label>
                <InputField
                  type="number"
                  value={formData.commission_percentage}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData(prev => ({ ...prev, commission_percentage: e.target.value }))}
                  placeholder="15.5"
                  step={0.01}
                  min="0"
                  max="100"
                />
              </div>
            </AccordionSection>

            {/* 📅 Scheduling & Operations */}
            <AccordionSection id="scheduling" title="📅 3. Configure Scheduling" isExpanded={expandedSections.has('scheduling')} onToggle={toggleSection}>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Max Advance Booking (days)
                    </label>
                    <InputField
                      type="number"
                      value={formData.max_advance_booking_days}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData(prev => ({ ...prev, max_advance_booking_days: e.target.value }))}
                      placeholder="30"
                      min="1"
                    />
                    <p className="text-xs text-gray-500 mt-1">How many days in advance customers can book</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Preparation Time (min)
                    </label>
                    <InputField
                      type="number"
                      value={formData.preparation_time_minutes}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData(prev => ({ ...prev, preparation_time_minutes: e.target.value }))}
                      placeholder="15"
                      min="0"
                    />
                    <p className="text-xs text-gray-500 mt-1">Time needed before service starts</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Cleanup Time (min)
                    </label>
                    <InputField
                      type="number"
                      value={formData.cleanup_time_minutes}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData(prev => ({ ...prev, cleanup_time_minutes: e.target.value }))}
                      placeholder="10"
                      min="0"
                    />
                    <p className="text-xs text-gray-500 mt-1">Time needed after service completes</p>
                  </div>
                </div>
              </div>
            </AccordionSection>

            {/* ⚙️ Settings */}
            <AccordionSection id="settings" title="⚙️ 4. Final Settings" isExpanded={expandedSections.has('settings')} onToggle={toggleSection}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Status
                  </label>
                  <Select
                    value={formData.status}
                    onChange={(value: string) => setFormData(prev => ({ ...prev, status: value as 'active' | 'inactive' }))}
                    options={[
                      { value: 'active', label: 'Active' },
                      { value: 'inactive', label: 'Inactive' }
                    ]}
                  />
                </div>
                <div className="flex items-center">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={formData.is_featured}
                      onChange={(e) => setFormData(prev => ({ ...prev, is_featured: e.target.checked }))}
                      className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                    />
                    <span className="ml-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                      ⭐ Featured Service
                    </span>
                  </label>
                </div>

                <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg mt-6">
                  <h4 className="text-sm font-medium text-blue-800 dark:text-blue-200 mb-2">💡 Quick Tips:</h4>
                  <ul className="text-sm text-blue-700 dark:text-blue-300 space-y-1">
                    <li>• 👆 Start by selecting a category - this organizes your services</li>
                    <li>• Service ID is auto-generated for uniqueness</li>
                    <li>• Use descriptive names (e.g., &ldquo;Hair Cut &amp; Styling&rdquo; not just &ldquo;Cut&rdquo;)</li>
                    <li>• Duration affects how the service appears in scheduling</li>
                    <li>• Featured services appear prominently in your service listings</li>
                  </ul>
                </div>
              </div>
            </AccordionSection>

            <div className="flex justify-end gap-3 pt-4 border-t">
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setShowAddModal(false);
                  setShowEditModal(false);
                  setSelectedService(null);
                  resetForm();
                }}
              >
                Cancel
              </Button>
              <Button type="submit" variant="primary">
                {showAddModal ? 'Add Service' : 'Update Service'}
              </Button>
            </div>
          </form>
        </div>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal isOpen={showDeleteModal} onClose={() => setShowDeleteModal(false)}>
        <div className="p-6 max-w-full w-[90vw] sm:w-[400px]">
          <h3 className="text-xl font-semibold font-heading mb-4 text-gray-900 dark:text-white">Delete Service</h3>
          <p className="text-gray-700 dark:text-gray-300 mb-4">
            Are you sure you want to delete &ldquo;{serviceToDelete?.name}&rdquo;?
            <br />
            <span className="font-semibold text-red-600">This action cannot be undone.</span>
          </p>
          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={() => setShowDeleteModal(false)}>
              Cancel
            </Button>
            <Button
              variant="outline"
              className="border-red-500 text-red-500 hover:bg-red-50"
              onClick={handleDelete}
            >
              Delete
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
