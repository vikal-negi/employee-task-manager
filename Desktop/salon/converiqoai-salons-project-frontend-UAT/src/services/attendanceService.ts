// API service for attendance management
import { getAuthHeaders } from '@/utils/api';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || '';

export interface LocationData {
  lat?: number;
  lng?: number;
  address?: string;
  is_remote?: boolean;
}

export interface ClockInRequest {
  employeeCode: string;
  location?: LocationData;
  remarks?: string;
}

export interface ClockOutRequest {
  employeeCode: string;
  location?: LocationData;
  remarks?: string;
}

export interface SaveNoteRequest {
  employee_id: string;
  note: string;
}

export interface AttendanceRecord {
  id: string;
  date: string;
  clock_in?: string;
  clock_out?: string;
  total_hours: number;
  overtime_hours: number;
  location: {
    latitude?: number;
    longitude?: number;
    address?: string;
  };
  is_remote: boolean;
  status: 'present' | 'absent' | 'late' | 'weekend' | 'holiday';
  late_by?: string;
  remarks?: string;
  notes?: string;
}

export interface EmployeeInfo {
  code: string;
  name: string;
  department: string;
  designation: string;
  email?: string;
  phone?: string;
}

export interface TodayStatusResponse {
  success: boolean;
  employee_info: EmployeeInfo;
  attendance?: AttendanceRecord;
}

export interface WeeklyPerformanceItem {
  day: string;
  date: string;
  status: 'present' | 'absent' | 'late' | 'weekend' | 'holiday';
}

export interface MonthlyAttendanceItem {
  date: number;
  full_date: string;
  status: 'present' | 'absent' | 'late' | 'weekend' | 'holiday';
  clock_in?: string;
  clock_out?: string;
  hours?: number;
  late_by?: string;
}

export interface AttendanceStats {
  totalWorkingDays: number;
  presentDays: number;
  lateDays: number;
  absentDays: number;
  halfDays: number;
  attendanceRate: number;
  totalHours: number;
  totalOvertime: number;
  averageHoursPerDay: number;
}

export interface AttendanceHistoryRecord {
  id: string;
  date: string;
  clock_in?: string;
  clock_out?: string;
  total_hours: number;
  overtime_hours: number;
  status: string;
  late_by?: string;
  location: {
    latitude?: number;
    longitude?: number;
    address?: string;
  };
  is_remote: boolean;
  remarks?: string;
  notes?: string;
}

class AttendanceService {
  private baseUrl: string;

  constructor() {
    this.baseUrl = `${API_BASE_URL}/api/v1/ess-portal/attendance`;
  }

  private async makeRequest<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`;
    console.log('Making API request to:', url);
    
    // Get authentication headers
    const authHeaders = getAuthHeaders();
    
    const config = {
      ...options,
      headers: {
        ...authHeaders, // Include Authorization header if token exists
        'Content-Type': 'application/json',
        ...options.headers, // Allow options to override headers if needed
      },
    };

    try {
      const response = await fetch(url, config);
      // console.log('API response status:', response.status);
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ detail: 'Unknown error' }));
        
        // Extract error message - check multiple possible fields
        const errorMessage = 
          errorData.detail || 
          errorData.message || 
          errorData.error || 
          `HTTP error! status: ${response.status}`;
        
        throw new Error(errorMessage);
      }

      return await response.json();
    } catch (error) {
      // Use console.log instead of console.error to reduce noise when APIs are unavailable
      console.log(`API request failed for ${endpoint}:`, error);
      throw error;
    }
  }

  async healthCheck(): Promise<{ status: string; message: string; database: string; timestamp: string }> {
    return this.makeRequest('/health');
  }

  async clockIn(request: ClockInRequest): Promise<{
    message: string;
    attendance_id: string;
    clock_in_time: string;
    date: string;
    status: string;
    late_by?: string;
  }> {
    return this.makeRequest('/clock-in', {
      method: 'POST',
      body: JSON.stringify(request),
    });
  }

  async clockOut(request: ClockOutRequest): Promise<{
    message: string;
    clock_out_time: string;
    total_hours: number;
    overtime_hours: number;
    date: string;
  }> {
    return this.makeRequest('/clock-out', {
      method: 'PUT',
      body: JSON.stringify(request),
    });
  }

  async getTodayStatus(employeeId: string): Promise<TodayStatusResponse> {
    return this.makeRequest(`/today-status/${employeeId}`);
  }

  async getMonthlyAttendance(
    employeeId: string, 
    month?: number, 
    year?: number
  ): Promise<{ success: boolean; month: number; year: number; monthly_data: MonthlyAttendanceItem[] }> {
    const params = new URLSearchParams();
    if (month) params.append('month', month.toString());
    if (year) params.append('year', year.toString());
    
    const query = params.toString() ? `?${params}` : '';
    return this.makeRequest(`/monthly-attendance/${employeeId}${query}`);
  }

  async getAttendanceStats(
    employeeId: string, 
    month?: number, 
    year?: number
  ): Promise<{ success: boolean; month: number; year: number; stats: AttendanceStats }> {
    const params = new URLSearchParams();
    if (month) params.append('month', month.toString());
    if (year) params.append('year', year.toString());
    
    const query = params.toString() ? `?${params}` : '';
    return this.makeRequest(`/attendance-stats/${employeeId}${query}`);
  }

  async getAttendanceHistory(
    employeeId: string,
    page: number = 1,
    limit: number = 10
  ): Promise<{
    records: AttendanceHistoryRecord[];
    pagination: {
      page: number;
      limit: number;
      total_records: number;
      total_pages: number;
    };
  }> {
    console.log('getAttendanceHistory called with:', { employeeId, page, limit });
    const params = new URLSearchParams({
      page: page.toString(),
      limit: limit.toString(),
    });
    
    const result = await this.makeRequest<{
      records: AttendanceHistoryRecord[];
      pagination: {
        page: number;
        limit: number;
        total_records: number;
        total_pages: number;
      };
    }>(`/attendance-history/${employeeId}?${params}`);
    // console.log('getAttendanceHistory result:', result);
    return result;
  }

  // Weekly performance is now calculated from monthly data
  async getWeeklyPerformance(employeeId: string): Promise<{ weekly_performance: WeeklyPerformanceItem[] }> {
    // Get current week's data from monthly attendance
    const today = new Date();
    const currentMonth = today.getMonth() + 1;
    const currentYear = today.getFullYear();
    
    try {
      const monthlyData = await this.getMonthlyAttendance(employeeId, currentMonth, currentYear);
      
      // Get current week's data
      const currentWeek = this.getCurrentWeekData(monthlyData.monthly_data);
      
      return { weekly_performance: currentWeek };
    } catch (error) {
      console.log('Error getting weekly performance:', error);
      // Return empty data if API fails
      return { weekly_performance: [] };
    }
  }

  private getCurrentWeekData(monthlyData: MonthlyAttendanceItem[]): WeeklyPerformanceItem[] {
    const today = new Date();
    const currentDay = today.getDay(); // 0 = Sunday, 1 = Monday, etc.
    const startOfWeek = new Date(today);
    startOfWeek.setDate(today.getDate() - currentDay);
    
    const weekData: WeeklyPerformanceItem[] = [];
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    
    for (let i = 0; i < 7; i++) {
      const dayDate = new Date(startOfWeek);
      dayDate.setDate(startOfWeek.getDate() + i);
      
      const dayData = monthlyData.find(item => {
        const itemDate = new Date(item.full_date);
        return itemDate.getDate() === dayDate.getDate() && 
               itemDate.getMonth() === dayDate.getMonth() &&
               itemDate.getFullYear() === dayDate.getFullYear();
      });
      
      weekData.push({
        day: dayNames[i],
        date: dayDate.toISOString().split('T')[0],
        status: dayData?.status || 'absent'
      });
    }
    
    return weekData;
  }
}

// Export singleton instance
export const attendanceService = new AttendanceService();
export default attendanceService;
