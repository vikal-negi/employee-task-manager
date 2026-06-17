"use client";

import React, { useState, useEffect, useCallback } from "react";
import PageHeader from "@/components/common/PageHeader";
import { Table, TableBody, TableCell, TableHeader, TableRow } from "@/components/ui/table";
import Button from "@/components/ui/button/Button";
import { Modal } from "@/components/ui/modal";
import { FaPlus, FaEdit, FaTrash, FaSearch, FaPlay, FaExclamationTriangle } from "react-icons/fa";
import Alert from "@/components/ui/alert/Alert";
import Loader from "@/components/Loader";
import InputField from "@/components/form/input/InputField";
import Select from "@/components/form/Select";
import AuthService from "@/services/AuthService";

interface PricingRule {
  id: string;
  rule_id: string;
  name: string;
  description: string;
  service_ids: string[]; // Empty array means all services
  service_names?: string[];
  category_ids: string[]; // Empty array means all categories
  category_names?: string[];
  customer_type: 'all' | 'new' | 'returning' | 'vip';
  day_of_week: ('monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday')[] | null; // null means all days
  time_range_start?: string; // HH:MM format
  time_range_end?: string; // HH:MM format
  date_range_start?: string; // YYYY-MM-DD
  date_range_end?: string; // YYYY-MM-DD
  discount_type: 'percentage' | 'fixed_amount';
  discount_value: number;
  priority: number;
  status: 'active' | 'inactive';
  created_at: string;
  updated_at: string;
}

interface Service {
  id: string;
  name: string;
  category_name: string;
}

interface ServiceCategory {
  id: string;
  name: string;
}

export default function PricingRulesPage() {
  const BASE_URL = (process.env.NEXT_PUBLIC_BACKEND_URL || '').replace(/\/+$/, '');

  // State
  const [rules, setRules] = useState<PricingRule[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [categories, setCategories] = useState<ServiceCategory[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedRule, setSelectedRule] = useState<PricingRule | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showSimulationModal, setShowSimulationModal] = useState(false);
  const [ruleToDelete, setRuleToDelete] = useState<PricingRule | null>(null);

  // Filter and search state
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive'>('all');

  // Form state
  const [formData, setFormData] = useState({
    rule_id: '',
    name: '',
    description: '',
    service_ids: [] as string[],
    category_ids: [] as string[],
    customer_type: 'all' as 'all' | 'new' | 'returning' | 'vip',
    day_of_week: [] as ('monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday')[],
    time_range_start: '',
    time_range_end: '',
    date_range_start: '',
    date_range_end: '',
    discount_type: 'percentage' as 'percentage' | 'fixed_amount',
    discount_value: '',
    priority: '',
    status: 'active' as 'active' | 'inactive'
  });

  // Simulation state
  const [simulationServiceId, setSimulationServiceId] = useState('');
  const [simulationResult, setSimulationResult] = useState<{
    original_price: number;
    discount_amount: number;
    final_price: number;
    applied_rule: string;
  } | null>(null);

  // Alert state
  const [alert, setAlert] = useState<{
    show: boolean;
    variant: 'success' | 'error';
    title: string;
    message: string;
  }>({ show: false, variant: 'success', title: '', message: '' });

  // Fetch data
  const fetchRules = useCallback(async () => {
    try {
      setIsLoading(true);
      const token = AuthService.getInstance().getToken();
      console.log('Fetching pricing rules, token available:', !!token);

      if (!token) {
        setAlert({
          show: true,
          variant: 'error',
          title: 'Authentication Required',
          message: 'Please log in to view pricing rules.'
        });
        return;
      }

      const response = await fetch(`${BASE_URL}/api/v1/pricing-rules/`, {
        method: 'GET',
        headers: {
          'accept': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });

      console.log('Pricing rules fetch response status:', response.status);

      if (response.ok) {
        const data = await response.json();
        console.log('Pricing rules data:', data);
        setRules(data.data || []);
      } else if (response.status === 401) {
        setAlert({
          show: true,
          variant: 'error',
          title: 'Authentication Failed',
          message: 'Your session has expired. Please log in again.'
        });
      } else {
        throw new Error('Failed to fetch pricing rules');
      }
    } catch (error) {
      console.error('Failed to fetch pricing rules:', error);
      setAlert({
        show: true,
        variant: 'error',
        title: 'Failed to Load',
        message: 'Unable to load pricing rules. Please try again.'
      });
    } finally {
      setIsLoading(false);
    }
  }, [BASE_URL]);

  const fetchServices = useCallback(async () => {
    try {
      const token = AuthService.getInstance().getToken();

      if (!token) {
        console.log('No token available for fetching services');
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
        const data = await response.json();
        console.log('Services data:', data);
        setServices(data.data || []);
      } else if (response.status === 401) {
        console.log('Authentication failed for services');
      } else {
        console.log('Failed to fetch services, status:', response.status);
      }
    } catch (error) {
      console.error('Failed to fetch services:', error);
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
        const data = await response.json();
        console.log('Categories data:', data);
        setCategories(data.data || []);
      } else if (response.status === 401) {
        console.log('Authentication failed for categories');
      } else {
        console.log('Failed to fetch categories, status:', response.status);
      }
    } catch (error) {
      console.error('Failed to fetch categories:', error);
    }
  }, [BASE_URL]);

  useEffect(() => {
    fetchRules();
    fetchServices();
    fetchCategories();
  }, [fetchRules, fetchServices, fetchCategories]);

  // Filter rules
  const filteredRules = rules.filter(rule => {
    const matchesSearch = searchQuery === '' ||
      rule.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rule.rule_id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rule.description.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = statusFilter === 'all' || rule.status === statusFilter;

    return matchesSearch && matchesStatus;
  }).sort((a, b) => a.priority - b.priority);

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    console.log('Pricing rule form submission:', selectedRule ? 'UPDATE' : 'CREATE');

    try {
      const token = AuthService.getInstance().getToken();

      if (!token) {
        setAlert({
          show: true,
          variant: 'error',
          title: 'Authentication Required',
          message: 'Please log in to save pricing rules.'
        });
        return;
      }

      const payload = {
        rule_id: formData.rule_id,
        name: formData.name,
        description: formData.description,
        service_ids: formData.service_ids, // Already strings
        category_ids: formData.category_ids, // Already strings
        customer_type: formData.customer_type,
        day_of_week: formData.day_of_week.length > 0 ? formData.day_of_week : null,
        time_range_start: formData.time_range_start || null,
        time_range_end: formData.time_range_end || null,
        date_range_start: formData.date_range_start || null,
        date_range_end: formData.date_range_end || null,
        discount_type: formData.discount_type,
        discount_value: parseFloat(formData.discount_value),
        priority: parseInt(formData.priority),
        status: formData.status
      };

      console.log('Pricing rule payload:', payload);

      const url = selectedRule
        ? `${BASE_URL}/api/v1/pricing-rules/${selectedRule.id}`
        : `${BASE_URL}/api/v1/pricing-rules/`;

      const method = selectedRule ? 'PUT' : 'POST';
      console.log('Pricing rule method:', method, 'URL:', url);

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'accept': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(payload)
      });

      console.log('Pricing rule submit response status:', response.status);

      if (response.ok) {
        await fetchRules();
        setShowAddModal(false);
        setShowEditModal(false);
        setSelectedRule(null);
        resetForm();

        setAlert({
          show: true,
          variant: 'success',
          title: 'Success',
          message: `Pricing rule ${selectedRule ? 'updated' : 'created'} successfully.`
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
        console.log('Pricing rule submit error response:', errorText);
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.detail || `Failed to save pricing rule: ${errorText}`);
      }
    } catch (error) {
      console.error('Pricing rule submit error:', error);
      setAlert({
        show: true,
        variant: 'error',
        title: 'Error',
        message: error instanceof Error ? error.message : 'Failed to save pricing rule. Please try again.'
      });
      setTimeout(() => setAlert(a => ({ ...a, show: false })), 3000);
    }
  };

  // Reset form
  const resetForm = () => {
    setFormData({
      rule_id: '',
      name: '',
      description: '',
      service_ids: [],
      category_ids: [],
      customer_type: 'all',
      day_of_week: [],
      time_range_start: '',
      time_range_end: '',
      date_range_start: '',
      date_range_end: '',
      discount_type: 'percentage',
      discount_value: '',
      priority: '',
      status: 'active'
    });
  };

  // Handle delete
  const handleDelete = async () => {
    if (!ruleToDelete) return;

    console.log('Deleting pricing rule:', ruleToDelete.id);

    try {
      const token = AuthService.getInstance().getToken();

      if (!token) {
        setAlert({
          show: true,
          variant: 'error',
          title: 'Authentication Required',
          message: 'Please log in to delete pricing rules.'
        });
        return;
      }

      const response = await fetch(`${BASE_URL}/api/v1/pricing-rules/${ruleToDelete.id}`, {
        method: 'DELETE',
        headers: {
          'accept': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });

      console.log('Pricing rule delete response status:', response.status);

      if (response.ok) {
        await fetchRules();
        setShowDeleteModal(false);
        setRuleToDelete(null);

        setAlert({
          show: true,
          variant: 'success',
          title: 'Deleted',
          message: 'Pricing rule deleted successfully.'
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
        console.log('Pricing rule delete error response:', errorText);
        throw new Error(`Failed to delete pricing rule: ${errorText}`);
      }
    } catch (error) {
      console.error('Pricing rule delete error:', error);
      setAlert({
        show: true,
        variant: 'error',
        title: 'Error',
        message: error instanceof Error ? error.message : 'Failed to delete pricing rule. Please try again.'
      });
      setTimeout(() => setAlert(a => ({ ...a, show: false })), 3000);
    }
  };

  // Simulate pricing
  const handleSimulatePricing = async () => {
    if (!simulationServiceId) return;

    console.log('Simulating pricing for service:', simulationServiceId);

    try {
      const token = AuthService.getInstance().getToken();

      if (!token) {
        console.log('No token available for pricing simulation');
        setSimulationResult(null);
        return;
      }

      const response = await fetch(`${BASE_URL}/api/v1/pricing-rules/simulate/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'accept': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          service_id: simulationServiceId, // Already a string, no parseInt needed
          // Add current date/time context
          current_datetime: new Date().toISOString()
        })
      });

      console.log('Pricing simulation response status:', response.status);

      if (response.ok) {
        const result = await response.json();
        console.log('Pricing simulation result:', result);
        setSimulationResult(result);
      } else if (response.status === 401) {
        console.log('Authentication failed for pricing simulation');
        setSimulationResult(null);
      } else {
        const errorText = await response.text();
        console.log('Pricing simulation error:', errorText);
        setSimulationResult(null);
      }
    } catch (error) {
      console.error('Failed to simulate pricing:', error);
      setSimulationResult(null);
    }
  };

  // Format rule conditions for display
  const formatRuleConditions = (rule: PricingRule) => {
    const conditions = [];

    if (rule.customer_type !== 'all') {
      conditions.push(`Customer: ${rule.customer_type}`);
    }

    if (rule.day_of_week && rule.day_of_week.length > 0) {
      conditions.push(`Days: ${rule.day_of_week.join(', ')}`);
    }

    if (rule.time_range_start && rule.time_range_end) {
      conditions.push(`Time: ${rule.time_range_start}-${rule.time_range_end}`);
    }

    if (rule.date_range_start && rule.date_range_end) {
      conditions.push(`Dates: ${rule.date_range_start} to ${rule.date_range_end}`);
    }

    if (rule.service_names && rule.service_names.length > 0) {
      conditions.push(`Services: ${rule.service_names.join(', ')}`);
    }

    if (rule.category_names && rule.category_names.length > 0) {
      conditions.push(`Categories: ${rule.category_names.join(', ')}`);
    }

    return conditions.length > 0 ? conditions.join(' | ') : 'All services/customers';
  };

  // Multi-select component for services and categories
  const MultiSelect = ({
    options,
    selectedValues,
    onChange,
    placeholder
  }: {
    options: { value: string; label: string }[];
    selectedValues: string[];
    onChange: (values: string[]) => void;
    placeholder: string;
  }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <div className="relative">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md bg-white dark:bg-gray-700 dark:border-gray-600 text-left flex justify-between items-center"
        >
          <span className="text-sm">
            {selectedValues.length === 0
              ? placeholder
              : `${selectedValues.length} selected`
            }
          </span>
          <span className="text-gray-400">▼</span>
        </button>

        {isOpen && (
          <div className="absolute z-10 w-full mt-1 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-lg max-h-48 overflow-y-auto">
            {options.map(option => (
              <label key={option.value} className="flex items-center px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedValues.includes(option.value)}
                  onChange={(e) => {
                    if (e.target.checked) {
                      onChange([...selectedValues, option.value]);
                    } else {
                      onChange(selectedValues.filter(v => v !== option.value));
                    }
                  }}
                  className="mr-2"
                />
                <span className="text-sm">{option.label}</span>
              </label>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="pb-20">
      <PageHeader
        title="Pricing Rules"
        description="Create and manage dynamic pricing rules for your salon services."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: "Pricing Rules" }]}
        tips={[
          "Rules are applied in priority order (lower number = higher priority)",
          "Multiple conditions can be combined for complex pricing scenarios",
          "Use simulation to test how rules affect pricing before activating",
          "Inactive rules are ignored during price calculation"
        ]}
      />

      {/* Action Bar */}
      <div className="mb-6 rounded-lg border border-stroke px-6 py-6 flex flex-col gap-4 bg-[#F2F4F7] dark:bg-[#131d2b]">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-4 sm:flex-row sm:gap-4 flex-1">
            {/* Search */}
            <div className="flex flex-row flex-1 min-w-[220px] sm:basis-[40%] max-w-[400px] items-center">
              <div className="relative w-full">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                  <FaSearch />
                </span>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value)}
                  placeholder="Search rules..."
                  className="pl-10 pr-3 py-2 bg-white border border-gray-300 rounded-[5px] font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-500 text-sm dark:bg-gray-700 dark:border-gray-600 dark:text-white w-full transition-all duration-200 hover:bg-indigo-50 active:bg-indigo-100"
                />
              </div>
            </div>

            {/* Status Filter */}
            <Select
              defaultValue={statusFilter}
              onChange={(value: string) => setStatusFilter(value as 'all' | 'active' | 'inactive')}
              options={[
                { value: 'all', label: 'All Status' },
                { value: 'active', label: 'Active' },
                { value: 'inactive', label: 'Inactive' }
              ]}
              className="w-32"
            />
          </div>

          {/* Actions */}
          <div className="flex flex-row flex-wrap gap-2 sm:gap-3 justify-start md:justify-end">
            <Button
              variant="outline"
              className="flex items-center gap-2 w-auto"
              onClick={() => setShowSimulationModal(true)}
            >
              <FaPlay className="w-4 h-4" />
              <span className="hidden sm:inline">Simulate</span>
            </Button>
            <Button
              variant="primary"
              className="flex items-center gap-2 w-auto"
              onClick={() => {
                setSelectedRule(null);
                resetForm();
                setShowAddModal(true);
              }}
            >
              <FaPlus />
              <span className="hidden sm:inline">Add Rule</span>
            </Button>
          </div>
        </div>
      </div>

      {/* Rules Table */}
      <div className="mt-4">
        {isLoading ? (
          <div className="text-center mt-10">
            <Loader />
          </div>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white dark:bg-gray-900">
            <div className="min-w-[1200px]">
              <Table className="border-collapse bg-white dark:bg-gray-900">
                <TableHeader>
                  <TableRow className="bg-gray-100 dark:bg-gray-800">
                    <TableCell isHeader className="px-5 py-3 font-medium text-gray-500 dark:text-gray-300 text-start text-theme-xs">Priority</TableCell>
                    <TableCell isHeader className="px-5 py-3 font-medium text-gray-500 dark:text-gray-300 text-start text-theme-xs">Rule ID</TableCell>
                    <TableCell isHeader className="px-5 py-3 font-medium text-gray-500 dark:text-gray-300 text-start text-theme-xs">Name</TableCell>
                    <TableCell isHeader className="px-5 py-3 font-medium text-gray-500 dark:text-gray-300 text-start text-theme-xs">Conditions</TableCell>
                    <TableCell isHeader className="px-5 py-3 font-medium text-gray-500 dark:text-gray-300 text-start text-theme-xs">Discount</TableCell>
                    <TableCell isHeader className="px-5 py-3 font-medium text-gray-500 dark:text-gray-300 text-start text-theme-xs">Status</TableCell>
                    <TableCell isHeader className="px-5 py-3 font-medium text-gray-500 dark:text-gray-300 text-start text-theme-xs">Actions</TableCell>
                  </TableRow>
                </TableHeader>
                <TableBody className="divide-y divide-gray-100 dark:divide-white/[0.05]">
                  {filteredRules.length === 0 ? (
                    <TableRow>
                      <TableCell className="py-16 text-center text-[1.1rem]" colSpan={7}>
                        <div className="flex flex-col items-center justify-center">
                          <FaExclamationTriangle className="text-gray-400 mb-4" size={48} />
                          <span className="mt-2 text-xl font-semibold text-gray-500 dark:text-gray-400">
                            No pricing rules found.
                          </span>
                          <span className="text-sm text-gray-400 mt-1">
                            {rules.length === 0 ? 'Create your first pricing rule to get started.' : 'Try adjusting your search or filters.'}
                          </span>
                        </div>
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredRules.map((rule) => (
                      <TableRow key={rule.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                        <TableCell className="px-5 py-4 text-center">
                          <span className="inline-flex items-center justify-center w-8 h-8 bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400 rounded-full text-sm font-bold">
                            {rule.priority}
                          </span>
                        </TableCell>
                        <TableCell className="px-5 py-4 text-gray-500 text-start text-theme-sm dark:text-gray-400 font-mono">
                          {rule.rule_id}
                        </TableCell>
                        <TableCell className="px-5 py-4 text-start">
                          <div>
                            <span className="font-medium text-gray-800 text-theme-sm dark:text-white/90">
                              {rule.name}
                            </span>
                            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 line-clamp-2">
                              {rule.description}
                            </p>
                          </div>
                        </TableCell>
                        <TableCell className="px-5 py-4 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                          <div className="text-xs">
                            {formatRuleConditions(rule)}
                          </div>
                        </TableCell>
                        <TableCell className="px-5 py-4 text-start">
                          <span className="font-medium text-green-600 dark:text-green-400">
                            {rule.discount_type === 'percentage'
                              ? `${rule.discount_value}% off`
                              : `₹${rule.discount_value.toFixed(2)} off`
                            }
                          </span>
                        </TableCell>
                        <TableCell className="px-5 py-4 text-start">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${rule.status === 'active'
                            ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
                            : 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
                            }`}>
                            {rule.status === 'active' ? 'Active' : 'Inactive'}
                          </span>
                        </TableCell>
                        <TableCell className="px-5 py-4 text-start">
                          <div className="flex items-center gap-2">
                            <Button
                              size="sm"
                              variant="outline"
                              className="border-blue-500 text-blue-500 hover:bg-blue-50 hover:border-blue-600"
                              onClick={() => {
                                setSelectedRule(rule);
                                setFormData({
                                  rule_id: rule.rule_id,
                                  name: rule.name,
                                  description: rule.description,
                                  service_ids: rule.service_ids.map(id => id.toString()),
                                  category_ids: rule.category_ids.map(id => id.toString()),
                                  customer_type: rule.customer_type,
                                  day_of_week: rule.day_of_week || [],
                                  time_range_start: rule.time_range_start || '',
                                  time_range_end: rule.time_range_end || '',
                                  date_range_start: rule.date_range_start || '',
                                  date_range_end: rule.date_range_end || '',
                                  discount_type: rule.discount_type,
                                  discount_value: rule.discount_value.toString(),
                                  priority: rule.priority.toString(),
                                  status: rule.status
                                });
                                setShowEditModal(true);
                              }}
                            >
                              <FaEdit className="w-3 h-3" />
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              className="border-red-500 text-red-500 hover:bg-red-50 hover:border-red-600"
                              onClick={() => {
                                setRuleToDelete(rule);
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
          setSelectedRule(null);
          resetForm();
        }}
        className="max-w-4xl"
      >
        <div className="p-6 max-w-full w-[90vw] max-h-[90vh] overflow-y-auto">
          <h3 className="text-xl font-semibold font-heading mb-6 text-gray-900 dark:text-white">
            {showAddModal ? 'Add Pricing Rule' : 'Edit Pricing Rule'}
          </h3>

          <form key={`form-${showAddModal}-${showEditModal}`} onSubmit={handleSubmit} className="space-y-6">
            {/* Basic Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Rule ID *
                </label>
                <InputField
                  type="text"
                  defaultValue={formData.rule_id}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData(prev => ({ ...prev, rule_id: e.target.value }))}
                  placeholder="e.g., RULE001"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Rule Name *
                </label>
                <InputField
                  type="text"
                  value={formData.name}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="Enter rule name"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Description
              </label>
              <textarea
                value={formData.description}
                onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                placeholder="Enter rule description"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                rows={3}
              />
            </div>

            {/* Target Services/Categories */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Target Services
                </label>
                <MultiSelect
                  options={services.map(service => ({
                    value: service.id.toString(),
                    label: `${service.name} (${service.category_name})`
                  }))}
                  selectedValues={formData.service_ids.map(id => id.toString())}
                  onChange={(values) => setFormData(prev => ({
                    ...prev,
                    service_ids: values
                  }))}
                  placeholder="All services (leave empty)"
                />
                <p className="text-xs text-gray-500 mt-1">Leave empty to apply to all services</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Target Categories
                </label>
                <MultiSelect
                  options={categories.map(cat => ({
                    value: cat.id.toString(),
                    label: cat.name
                  }))}
                  selectedValues={formData.category_ids.map(id => id.toString())}
                  onChange={(values) => setFormData(prev => ({
                    ...prev,
                    category_ids: values
                  }))}
                  placeholder="All categories (leave empty)"
                />
                <p className="text-xs text-gray-500 mt-1">Leave empty to apply to all categories</p>
              </div>
            </div>

            {/* Conditions */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Customer Type
                </label>
                <Select
                  value={formData.customer_type}
                  onChange={(value: string) => setFormData(prev => ({
                    ...prev,
                    customer_type: value as 'all' | 'new' | 'returning' | 'vip'
                  }))}
                  options={[
                    { value: 'all', label: 'All Customers' },
                    { value: 'new', label: 'New Customers' },
                    { value: 'returning', label: 'Returning Customers' },
                    { value: 'vip', label: 'VIP Customers' }
                  ]}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Days of Week
                </label>
                <MultiSelect
                  options={[
                    { value: 'monday', label: 'Monday' },
                    { value: 'tuesday', label: 'Tuesday' },
                    { value: 'wednesday', label: 'Wednesday' },
                    { value: 'thursday', label: 'Thursday' },
                    { value: 'friday', label: 'Friday' },
                    { value: 'saturday', label: 'Saturday' },
                    { value: 'sunday', label: 'Sunday' }
                  ]}
                  selectedValues={formData.day_of_week}
                  onChange={(values) => setFormData(prev => ({
                    ...prev,
                    day_of_week: values as ('monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday')[]
                  }))}
                  placeholder="All days (leave empty)"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Priority *
                </label>
                <InputField
                  type="number"
                  value={formData.priority}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData(prev => ({ ...prev, priority: e.target.value }))}
                  placeholder="1"
                  min="1"
                />
                <p className="text-xs text-gray-500 mt-1">Lower number = higher priority</p>
              </div>
            </div>

            {/* Time/Date Ranges */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Time Range Start
                </label>
                <InputField
                  type="time"
                  value={formData.time_range_start}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData(prev => ({ ...prev, time_range_start: e.target.value }))}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Time Range End
                </label>
                <InputField
                  type="time"
                  value={formData.time_range_end}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData(prev => ({ ...prev, time_range_end: e.target.value }))}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Date Range Start
                </label>
                <InputField
                  type="date"
                  value={formData.date_range_start}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData(prev => ({ ...prev, date_range_start: e.target.value }))}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Date Range End
                </label>
                <InputField
                  type="date"
                  value={formData.date_range_end}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData(prev => ({ ...prev, date_range_end: e.target.value }))}
                />
              </div>
            </div>

            {/* Discount */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Discount Type *
                </label>
                <Select
                  value={formData.discount_type}
                  onChange={(value: string) => setFormData(prev => ({
                    ...prev,
                    discount_type: value as 'percentage' | 'fixed_amount'
                  }))}
                  options={[
                    { value: 'percentage', label: 'Percentage (%)' },
                    { value: 'fixed_amount', label: 'Fixed Amount (₹)' }
                  ]}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Discount Value *
                </label>
                <InputField
                  type="number"
                  value={formData.discount_value}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData(prev => ({ ...prev, discount_value: e.target.value }))}
                  placeholder={formData.discount_type === 'percentage' ? "10" : "5.00"}
                  step={formData.discount_type === 'percentage' ? 1 : 0.01}
                  min="0"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Status
                </label>
                <Select
                  value={formData.status}
                  onChange={(value: string) => setFormData(prev => ({
                    ...prev,
                    status: value as 'active' | 'inactive'
                  }))}
                  options={[
                    { value: 'active', label: 'Active' },
                    { value: 'inactive', label: 'Inactive' }
                  ]}
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t">
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setShowAddModal(false);
                  setShowEditModal(false);
                  setSelectedRule(null);
                  resetForm();
                }}
              >
                Cancel
              </Button>
              <Button type="submit" variant="primary">
                {showAddModal ? 'Add Rule' : 'Update Rule'}
              </Button>
            </div>
          </form>
        </div>
      </Modal>

      {/* Simulation Modal */}
      <Modal
        isOpen={showSimulationModal}
        onClose={() => {
          setShowSimulationModal(false);
          setSimulationServiceId('');
          setSimulationResult(null);
        }}
      >
        <div className="p-6 max-w-full w-[90vw] sm:w-[500px]">
          <h3 className="text-xl font-semibold font-heading mb-6 text-gray-900 dark:text-white">
            Pricing Simulation
          </h3>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Select Service
              </label>
              <Select
                defaultValue={simulationServiceId}
                onChange={(value: string) => setSimulationServiceId(value)}
                options={services.map(service => ({
                  value: service.id.toString(),
                  label: service.name
                }))}
              />
            </div>

            <Button
              variant="primary"
              onClick={handleSimulatePricing}
              disabled={!simulationServiceId}
              className="w-full"
            >
              <FaPlay className="w-4 h-4 mr-2" />
              Run Simulation
            </Button>

            {simulationResult && (
              <div className="mt-6 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <h4 className="font-medium text-gray-900 dark:text-white mb-3">Simulation Result</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Original Price:</span>
                    <span className="font-medium">₹{simulationResult.original_price.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Discount:</span>
                    <span className="font-medium text-green-600">-₹{simulationResult.discount_amount.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between border-t pt-2">
                    <span className="text-gray-900 dark:text-white font-medium">Final Price:</span>
                    <span className="font-bold text-blue-600">₹{simulationResult.final_price.toFixed(2)}</span>
                  </div>
                  <div className="text-xs text-gray-500 mt-2">
                    Applied rule: {simulationResult.applied_rule}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal isOpen={showDeleteModal} onClose={() => setShowDeleteModal(false)}>
        <div className="p-6 max-w-full w-[90vw] sm:w-[400px]">
          <h3 className="text-xl font-semibold font-heading mb-4 text-gray-900 dark:text-white">Delete Pricing Rule</h3>
          <p className="text-gray-700 dark:text-gray-300 mb-4">
            Are you sure you want to delete &ldquo;{ruleToDelete?.name}&rdquo;?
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
