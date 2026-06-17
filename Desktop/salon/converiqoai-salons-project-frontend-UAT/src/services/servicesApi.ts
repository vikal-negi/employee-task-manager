import { api } from './api';

// Types
export interface ServiceCategory {
  id: number;
  name: string;
  description: string;
  parent_id: number | null;
  parent_name?: string;
  status: 'active' | 'inactive';
  level: number;
  children?: ServiceCategory[];
  created_at: string;
  updated_at: string;
}

export interface Service {
  id: number;
  service_id: string;
  name: string;
  description: string;
  category_id: number;
  category_name: string;
  appointment_service_id?: string | null;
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

export interface PricingRule {
  id: number;
  rule_id: string;
  name: string;
  description: string;
  service_ids: number[];
  service_names?: string[];
  category_ids: number[];
  category_names?: string[];
  customer_type: 'all' | 'new' | 'returning' | 'vip';
  day_of_week: ('monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday')[] | null;
  time_range_start?: string;
  time_range_end?: string;
  date_range_start?: string;
  date_range_end?: string;
  discount_type: 'percentage' | 'fixed_amount';
  discount_value: number;
  priority: number;
  status: 'active' | 'inactive';
  created_at: string;
  updated_at: string;
}

// API Endpoints
export const servicesApi = {
  // Service Categories
  getServiceCategories: async (): Promise<{ data: ServiceCategory[] }> => {
    const response = await api.get('/api/v1/service-categories/');
    return response.data;
  },

  createServiceCategory: async (data: Omit<ServiceCategory, 'id' | 'created_at' | 'updated_at'>): Promise<ServiceCategory> => {
    const response = await api.post('/api/v1/service-categories/', data);
    return response.data;
  },

  updateServiceCategory: async (id: number, data: Partial<ServiceCategory>): Promise<ServiceCategory> => {
    const response = await api.put(`/api/v1/service-categories/${id}/`, data);
    return response.data;
  },

  deleteServiceCategory: async (id: number): Promise<void> => {
    await api.delete(`/api/v1/service-categories/${id}/`);
  },

  // Services
  getServices: async (): Promise<{ data: Service[] }> => {
    const response = await api.get('/api/v1/services/');
    return response.data;
  },

  createService: async (data: Omit<Service, 'id' | 'created_at' | 'updated_at'>): Promise<Service> => {
    const response = await api.post('/api/v1/services/', data);
    return response.data;
  },

  updateService: async (id: number, data: Partial<Service>): Promise<Service> => {
    const response = await api.put(`/api/v1/services/${id}/`, data);
    return response.data;
  },

  deleteService: async (id: number): Promise<void> => {
    await api.delete(`/api/v1/services/${id}/`);
  },

  // Pricing Rules
  getPricingRules: async (): Promise<{ data: PricingRule[] }> => {
    const response = await api.get('/api/v1/pricing-rules/');
    return response.data;
  },

  createPricingRule: async (data: Omit<PricingRule, 'id' | 'created_at' | 'updated_at'>): Promise<PricingRule> => {
    const response = await api.post('/api/v1/pricing-rules/', data);
    return response.data;
  },

  updatePricingRule: async (id: number, data: Partial<PricingRule>): Promise<PricingRule> => {
    const response = await api.put(`/api/v1/pricing-rules/${id}/`, data);
    return response.data;
  },

  deletePricingRule: async (id: number): Promise<void> => {
    await api.delete(`/api/v1/pricing-rules/${id}/`);
  },

  simulatePricing: async (serviceId: number, currentDateTime?: string): Promise<{
    original_price: number;
    discount_amount: number;
    final_price: number;
    applied_rule: string;
  }> => {
    const response = await api.post('/api/v1/pricing-rules/simulate/', {
      service_id: serviceId,
      current_datetime: currentDateTime || new Date().toISOString()
    });
    return response.data;
  }
};

export default servicesApi;


