"use client";
import React, { useState, useEffect, useCallback } from "react";
import { FaArrowLeft, FaSearch, FaPlus, FaEdit, FaTrash, FaEye, FaUser, FaBuilding, FaDollarSign, FaCalendar, FaClock, FaTimesCircle, FaSync, FaEnvelope, FaPhone, FaCode, FaRocket, FaBug } from "react-icons/fa";
import { Modal } from "@/components/ui/modal";
import Loader from "@/components/Loader";
import Alert from '@/components/ui/alert/Alert';
import EmployeeRecordForm from './EmployeeRecordForm';
import PhoneInput2 from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';

// Employee interface
interface Employee {
    id: string;
    emp_id: string;
    full_name: string;
    email: string;
    phone: string;
    department: string;
    position?: string;
    salary?: number;
    hire_date?: string;
    created_at: string;
    updated_at?: string;
}

// Salary interface
interface Salary {
    id: string;
    employee_id: string;
    basic_salary: number;
    allowances: number;
    deductions: number;
    net_salary: number;
    month: string;
    year: number;
    status: 'pending' | 'paid' | 'cancelled';
    payment_date?: string;
    created_at: string;
}

// Attendance interface
interface Attendance {
    id: string;
    employee_id: string;
    date: string;
    check_in: string;
    check_out?: string;
    total_hours?: number;
    status: 'present' | 'absent' | 'late' | 'half_day' | 'leave';
    notes?: string;
    created_at: string;
}

// Leave interface
interface Leave {
    id: string;
    employee_id: string;
    leave_type: 'sick' | 'vacation' | 'personal' | 'maternity' | 'paternity' | 'emergency';
    start_date: string;
    end_date: string;
    days: number;
    reason: string;
    status: 'pending' | 'approved' | 'rejected';
    approved_by?: string;
    approved_date?: string;
    created_at: string;
}

// Time Tracking interface
interface TimeTrackingEntry {
    clock_in: string;
    clock_out: string | null;
    location_in: {
        latitude: number;
        longitude: number;
    } | null;
    location_out: {
        latitude: number;
        longitude: number;
    } | null;
    is_flagged: boolean;
    flag_reason: string | null;
}

interface TimeTrackingData {
    employee: {
        email: string;
        emp_id: string;
        full_name: string;
    };
    period_start: string | null;
    period_end: string | null;
    current_status: 'online' | 'offline';
    total_hours_worked: number;
    current_working_hours: number;
    total_entries: number;
    completed_entries: number;
    flagged_entries: number;
    last_clock_in: string | null;
    last_clock_out: string | null;
    compliance_rate: number;
    entries: TimeTrackingEntry[];
}

// Project interface (connected to customer projects)
interface Project {
    id: string;
    order_number: string;
    customer_id: string;
    customer_name: string;
    project_name: string;
    project_type: 'web_development' | 'mobile_app' | 'api_development' | 'maintenance' | 'consulting' | 'custom_software';
    status: 'planning' | 'in_progress' | 'testing' | 'completed' | 'on_hold' | 'cancelled';
    priority: 'low' | 'medium' | 'high' | 'urgent';
    description: string;
    technologies: string;
    start_date: string;
    delivery_date: string;
    budget: number;
    paid_amount: number;
    progress_percentage: number;
    team_members: string;
    project_manager: string;
    employee_role: 'project_manager' | 'team_member'; // Role of current employee in this project
    created_at: string;
    updated_at: string;
}

// Union type for all record types
type RecordType = Salary | Attendance | Leave | Project;

// Form data type
type FormData = Record<string, unknown>;

// Employee Details Modal Component
const EmployeeDetailsModal = ({ employee, isOpen, onClose }: { employee: Employee | null; isOpen: boolean; onClose: () => void }) => {
    if (!employee) return null;

    return (
        <Modal isOpen={isOpen} onClose={onClose}>
            <div className="relative overflow-hidden w-full max-w-7xl mx-2 sm:mx-4 max-h-[95vh] overflow-y-auto">

                <div className="relative p-4 sm:p-6 lg:p-8">
                    {/* Header */}
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between mb-6 sm:mb-8 gap-4">
                        <div className="min-w-0 flex-1">
                            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white mb-2 break-words leading-tight">
                                {employee.full_name}
                            </h2>
                            <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 break-words">
                                {employee.emp_id} • {employee.department}
                            </p>
                        </div>
                        <button
                            onClick={onClose}
                            className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 flex-shrink-0 self-start sm:self-auto"
                        >
                            <FaTimesCircle className="w-5 h-5 sm:w-6 sm:h-6" />
                        </button>
                    </div>

                    {/* Employee Details Grid */}
                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
                        {/* Left Column */}
                        <div className="space-y-4 sm:space-y-6">
                            {/* Personal Information */}
                            <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/50 rounded-2xl p-4 sm:p-6">
                                <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white mb-3 sm:mb-4">Personal Information</h3>
                                <div className="space-y-3">
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                                        <div>
                                            <span className="text-xs sm:text-sm font-medium text-gray-500 dark:text-gray-400">Employee ID</span>
                                            <p className="text-sm sm:text-base text-gray-900 dark:text-white break-words">
                                                {employee.emp_id}
                                            </p>
                                        </div>
                                        <div>
                                            <span className="text-xs sm:text-sm font-medium text-gray-500 dark:text-gray-400">Email</span>
                                            <p className="text-sm sm:text-base text-gray-900 dark:text-white break-words">
                                                {employee.email}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                                        <div>
                                            <span className="text-xs sm:text-sm font-medium text-gray-500 dark:text-gray-400">Phone</span>
                                            <p className="text-sm sm:text-base text-gray-900 dark:text-white break-words">
                                                {employee.phone}
                                            </p>
                                        </div>
                                        <div>
                                            <span className="text-xs sm:text-sm font-medium text-gray-500 dark:text-gray-400">Department</span>
                                            <p className="text-sm sm:text-base text-gray-900 dark:text-white break-words">
                                                {employee.department}
                                            </p>
                                        </div>
                                    </div>
                                    {employee.position && (
                                        <div>
                                            <span className="text-xs sm:text-sm font-medium text-gray-500 dark:text-gray-400">Position</span>
                                            <p className="text-sm sm:text-base text-gray-900 dark:text-white break-words">
                                                {employee.position}
                                            </p>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Employment Information */}
                            <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/50 rounded-2xl p-4 sm:p-6">
                                <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white mb-3 sm:mb-4">Employment Information</h3>
                                <div className="space-y-3">
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                                        <div>
                                            <span className="text-xs sm:text-sm font-medium text-gray-500 dark:text-gray-400">Hire Date</span>
                                            <p className="text-sm sm:text-base text-gray-900 dark:text-white break-words">
                                                {employee.hire_date ? new Date(employee.hire_date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) : 'N/A'}
                                            </p>
                                        </div>
                                        <div>
                                            <span className="text-xs sm:text-sm font-medium text-gray-500 dark:text-gray-400">Created</span>
                                            <p className="text-sm sm:text-base text-gray-900 dark:text-white break-words">
                                                {new Date(employee.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right Column */}
                        <div className="space-y-4 sm:space-y-6">
                            {/* Salary Information */}
                            <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/50 rounded-2xl p-4 sm:p-6">
                                <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white mb-3 sm:mb-4">Salary Information</h3>
                                <div className="space-y-3">
                                    <div className="flex justify-between items-center">
                                        <span className="text-xs sm:text-sm font-medium text-gray-500 dark:text-gray-400">Current Salary</span>
                                        <span className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white break-words">
                                            ${employee.salary ? employee.salary.toLocaleString() : 'N/A'}
                                        </span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-xs sm:text-sm font-medium text-gray-500 dark:text-gray-400">Monthly</span>
                                        <span className="text-base sm:text-lg font-semibold text-green-600 dark:text-green-400 break-words">
                                            ${employee.salary ? (employee.salary / 12).toLocaleString() : 'N/A'}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Quick Stats */}
                            <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/50 rounded-2xl p-4 sm:p-6">
                                <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white mb-3 sm:mb-4">Quick Stats</h3>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="text-center">
                                        <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mx-auto mb-2">
                                            <FaCalendar className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                                        </div>
                                        <p className="text-xs text-gray-500 dark:text-gray-400">Days Worked</p>
                                        <p className="text-lg font-semibold text-gray-900 dark:text-white">-</p>
                                    </div>
                                    <div className="text-center">
                                        <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-2">
                                            <FaClock className="w-6 h-6 text-green-600 dark:text-green-400" />
                                        </div>
                                        <p className="text-xs text-gray-500 dark:text-gray-400">Total Hours</p>
                                        <p className="text-lg font-semibold text-gray-900 dark:text-white">-</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Modal>
    );
};

// Main Employee Details Page Component
interface EmployeeDetailsPageProps {
    employeeId: string;
    employeeName: string;
    onBack: () => void;
}

export default function EmployeeDetailsPage({ employeeId, employeeName, onBack }: EmployeeDetailsPageProps) {
    const [employee, setEmployee] = useState<Employee | null>(null);
    const [salaries, setSalaries] = useState<Salary[]>([]);
    const [, setAttendance] = useState<Attendance[]>([]);
    const [leaves, setLeaves] = useState<Leave[]>([]);
    const [projects, setProjects] = useState<Project[]>([]);
    const [timeTracking, setTimeTracking] = useState<TimeTrackingData | null>(null);
    const [timeTrackingStartDate, setTimeTrackingStartDate] = useState<string>('');
    const [timeTrackingEndDate, setTimeTrackingEndDate] = useState<string>('');
    const [isLoading, setIsLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
    const [showEmployeeModal, setShowEmployeeModal] = useState(false);
    const [showDeleteConfirm, setShowDeleteConfirm] = useState<{ show: boolean; type: 'salary' | 'attendance' | 'leave' | 'project'; item: RecordType | null }>({ show: false, type: 'salary' as const, item: null });
    const [isDeleting, setIsDeleting] = useState(false);
    const [alert, setAlert] = useState<{ show: boolean; variant: 'success' | 'error'; title: string; message: string }>({ show: false, variant: 'success', title: '', message: '' });
    const [currentView, setCurrentView] = useState<'overview' | 'salary' | 'attendance' | 'leave' | 'project'>('overview');
    
    // Form state
    const [showRecordForm, setShowRecordForm] = useState(false);
    const [recordFormType, setRecordFormType] = useState<'salary' | 'attendance' | 'leave' | 'project'>('salary');
    const [editingRecord, setEditingRecord] = useState<RecordType | null>(null);
    const [isFormLoading, setIsFormLoading] = useState(false);
    
    // Pagination state
    const [, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);
    
    // Edit Profile modal state
    const [showEditProfileModal, setShowEditProfileModal] = useState(false);
    const [editProfileFormData, setEditProfileFormData] = useState({
        emp_id: '',
        full_name: '',
        email: '',
        department: '',
        phone: '',
    });
    const [editProfileErrors, setEditProfileErrors] = useState<{
        emp_id: string;
        full_name: string;
        email: string;
        department: string;
        phone: string;
    }>({
        emp_id: '',
        full_name: '',
        email: '',
        department: '',
        phone: '',
    });
    const [editProfileTouched, setEditProfileTouched] = useState<Set<string>>(new Set());
    const [mobile, setMobile] = useState("");
    const [dialCode, setDialCode] = useState<string>('91');
    const [isUpdatingProfile, setIsUpdatingProfile] = useState(false);

    // Fetch employee time tracking data
    const fetchEmployeeTimeTracking = useCallback(async (employeeEmail: string, startDate?: string, endDate?: string) => {
        try {
            const RAW_BASE_URL = process.env.NEXT_PUBLIC_API_URL;
            if (!RAW_BASE_URL) {
                throw new Error('NEXT_PUBLIC_API_URL environment variable is not set');
            }
            const BASE_URL = RAW_BASE_URL.replace(/\/+$/, '');
            
            // Build query parameters
            const params = new URLSearchParams();
            if (startDate) params.append('start_date', startDate);
            if (endDate) params.append('end_date', endDate);
            
            const queryString = params.toString();
            const url = `${BASE_URL}/api/v1/time/admin/employee-time-details/${encodeURIComponent(employeeEmail)}${queryString ? `?${queryString}` : ''}`;
            
            const response = await fetch(url, {
                    method: 'GET',
                    headers: {
                        'accept': 'application/json',
                    },
                });
                
            if (response.ok) {
                const timeTrackingData = await response.json();
                setTimeTracking(timeTrackingData);
                console.log('✅ Successfully fetched time tracking data for:', employeeEmail);
                } else {
                console.log('❌ Failed to fetch time tracking data:', response.status);
                setTimeTracking(null);
            }
        } catch (error) {
            console.error('Error fetching employee time tracking:', error);
            setTimeTracking(null);
        }
    }, []);

    // Handle time tracking date filter
    const handleTimeTrackingFilter = useCallback(async () => {
        if (employee?.email) {
            await fetchEmployeeTimeTracking(
                employee.email, 
                timeTrackingStartDate || undefined, 
                timeTrackingEndDate || undefined
            );
        }
    }, [employee?.email, timeTrackingStartDate, timeTrackingEndDate, fetchEmployeeTimeTracking]);

    // Fetch employee projects
    const fetchEmployeeProjects = useCallback(async (employeeEmail: string) => {
        try {
            const RAW_BASE_URL = process.env.NEXT_PUBLIC_API_URL;
            if (!RAW_BASE_URL) {
                throw new Error('NEXT_PUBLIC_API_URL environment variable is not set');
            }
            const BASE_URL = RAW_BASE_URL.replace(/\/+$/, '');
            
            // First, get all customers to find their projects
            const customersResponse = await fetch(`${BASE_URL}/api/v1/customers/?page=1&size=1000`, {
                method: 'GET',
                headers: {
                    'accept': 'application/json',
                },
            });

            if (!customersResponse.ok) {
                console.log('❌ Failed to fetch customers');
                setProjects([]);
                return;
            }

            const customersData = await customersResponse.json();
            const customers = customersData.data || [];
            console.log('✅ Fetched customers:', customers.length);

            let allProjects: Project[] = [];

            // For each customer, fetch their projects
            for (const customer of customers) {
                try {
                    const projectsResponse = await fetch(`${BASE_URL}/api/v1/projects/?customer_email=${encodeURIComponent(customer.email)}&size=1000`, {
                        method: 'GET',
                        headers: {
                            'accept': 'application/json',
                        },
                    });

                    if (projectsResponse.ok) {
                        const projectsData = await projectsResponse.json();
                        const customerProjects = projectsData.data || [];
                        
                        // Filter projects where this employee is involved
                        const employeeProjects = customerProjects.filter((project: Record<string, unknown>) => {
                            const isProjectManager = project.project_manager === employeeEmail;
                            const teamMembersList = project.team_members && typeof project.team_members === 'string' ? project.team_members.split(',').map((email: string) => email.trim()) : [];
                            const isTeamMember = teamMembersList.includes(employeeEmail);
                    
                    return isProjectManager || isTeamMember;
                        }).map((project: Record<string, unknown>) => ({
                            id: project.project_number || project.order_number,
                            order_number: project.project_number || project.order_number,
                            customer_id: customer.id,
                            customer_name: customer.full_name || customer.name || 'Unknown Customer',
                            project_name: project.project_name,
                            project_type: project.project_type,
                            status: project.status,
                            priority: project.priority,
                            description: project.description || '',
                            technologies: project.technologies && typeof project.technologies === 'string' ? project.technologies.split(',').map((tech: string) => tech.trim()) : [],
                            start_date: project.start_date,
                            delivery_date: project.delivery_date,
                            budget: project.budget || 0,
                            paid_amount: project.paid_amount || 0,
                            progress_percentage: project.progress_percentage || 0,
                            team_members: project.team_members && typeof project.team_members === 'string' ? project.team_members.split(',').map((member: string) => member.trim()) : [],
                            project_manager: project.project_manager,
                            employee_role: project.project_manager === employeeEmail ? 'project_manager' : 'team_member',
                            created_at: project.created_at,
                            updated_at: project.updated_at || project.created_at
                        }));
                        
                        allProjects = allProjects.concat(employeeProjects);
                    }
                } catch (error) {
                    console.log(`Error fetching projects for customer ${customer.email}:`, error);
                }
            }
            
            console.log('Employee projects found:', allProjects.length);
            setProjects(allProjects);
            
        } catch (error) {
            console.error('Error fetching employee projects:', error);
            setProjects([]);
        }
    }, []);

    // Fetch employee details
    const fetchEmployeeDetails = useCallback(async () => {
        setIsLoading(true);
        try {
            const RAW_BASE_URL = process.env.NEXT_PUBLIC_API_URL;
            if (!RAW_BASE_URL) {
                throw new Error('NEXT_PUBLIC_API_URL environment variable is not set');
            }
            const BASE_URL = RAW_BASE_URL.replace(/\/+$/, '');
            
            // Fetch employee details from the employees list endpoint
            const employeeResponse = await fetch(`${BASE_URL}/api/v1/employees/?emp_id=${employeeId}&size=1`, {
                method: 'GET',
                headers: {
                    'accept': 'application/json',
                },
            });

            if (employeeResponse.ok) {
                const employeeData = await employeeResponse.json();
                if (employeeData.data && employeeData.data.length > 0) {
                    const employee = employeeData.data[0];
                    setEmployee(employee);
                    
                    // Fetch projects and time tracking after employee data is loaded
                    if (employee.email) {
                        await fetchEmployeeProjects(employee.email);
                        await fetchEmployeeTimeTracking(employee.email);
                    }
                }
            }

            // Note: Salary, attendance, and leave endpoints don't exist in the backend
            // These are placeholder arrays for now
            setSalaries([]);
            setAttendance([]);
            setLeaves([]);
            
        } catch (error) {
            console.error('Error fetching employee details:', error);
            setAlert({ 
                show: true, 
                variant: 'error', 
                title: 'Error', 
                message: 'Failed to fetch employee details. Please try again.' 
            });
            setTimeout(() => setAlert(prev => ({ ...prev, show: false })), 3000);
        } finally {
            setIsLoading(false);
        }
    }, [employeeId, fetchEmployeeProjects, fetchEmployeeTimeTracking]);

    // Fetch data on component mount and when page changes
    useEffect(() => {
        fetchEmployeeDetails();
    }, [fetchEmployeeDetails]);

    const handleViewEmployee = (emp: Employee) => {
        setSelectedEmployee(emp);
        setShowEmployeeModal(true);
    };

    const handleDeleteItem = (type: 'salary' | 'attendance' | 'leave' | 'project', item: RecordType) => {
        setShowDeleteConfirm({ show: true, type, item });
    };

    const handleAddRecord = (type: 'salary' | 'attendance' | 'leave' | 'project') => {
        setRecordFormType(type);
        setEditingRecord(null);
        setShowRecordForm(true);
    };

    const handleEditRecord = (type: 'salary' | 'attendance' | 'leave' | 'project', record: RecordType) => {
        setRecordFormType(type);
        setEditingRecord(record);
        setShowRecordForm(true);
    };

    // Validation functions for Edit Profile
    const validateEmail = (email: string): boolean => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };

    const isValidPhoneNumber = (phone: string): boolean => {
        const digitsOnly = phone.replace(/[^\d]/g, '');
        return digitsOnly.length >= 7 && digitsOnly.length <= 15;
    };

    const validateEditProfileField = (fieldName: string, value: string): void => {
        const newErrors = { ...editProfileErrors };
        
        switch (fieldName) {
            case 'full_name':
                if (!value.trim()) {
                    newErrors.full_name = 'Full name is required';
                } else if (value.trim().length < 2) {
                    newErrors.full_name = 'Full name must be at least 2 characters';
                } else if (value.trim().length > 100) {
                    newErrors.full_name = 'Full name must be at most 100 characters';
                } else {
                    newErrors.full_name = '';
                }
                break;
            case 'email':
                if (!value.trim()) {
                    newErrors.email = 'Email is required';
                } else if (!validateEmail(value.trim())) {
                    newErrors.email = 'Please enter a valid email address';
                } else {
                    newErrors.email = '';
                }
                break;
            case 'department':
                if (!value.trim()) {
                    newErrors.department = 'Department is required';
                } else if (value.trim().length > 50) {
                    newErrors.department = 'Department must be at most 50 characters';
                } else {
                    newErrors.department = '';
                }
                break;
            case 'phone':
                const cleanMobile = '+' + mobile.replace(/[^\d]/g, '').replace(/^\+/, '');
                if (!mobile || !isValidPhoneNumber(cleanMobile)) {
                    newErrors.phone = 'Please enter a valid phone number';
                } else {
                    newErrors.phone = '';
                }
                break;
        }
        
        setEditProfileErrors(newErrors);
    };

    const validateAllEditProfileFields = (): boolean => {
        const errors = {
            emp_id: '',
            full_name: '',
            email: '',
            department: '',
            phone: '',
        };
        
        // Validate full_name
        if (!editProfileFormData.full_name.trim()) {
            errors.full_name = 'Full name is required';
        } else if (editProfileFormData.full_name.trim().length < 2) {
            errors.full_name = 'Full name must be at least 2 characters';
        } else if (editProfileFormData.full_name.trim().length > 100) {
            errors.full_name = 'Full name must be at most 100 characters';
        }
        
        // Validate email
        if (!editProfileFormData.email.trim()) {
            errors.email = 'Email is required';
        } else if (!validateEmail(editProfileFormData.email.trim())) {
            errors.email = 'Please enter a valid email address';
        }
        
        // Validate department
        if (!editProfileFormData.department.trim()) {
            errors.department = 'Department is required';
        } else if (editProfileFormData.department.trim().length > 50) {
            errors.department = 'Department must be at most 50 characters';
        }
        
        // Validate phone
        const cleanMobile = '+' + mobile.replace(/[^\d]/g, '').replace(/^\+/, '');
        if (!mobile || !isValidPhoneNumber(cleanMobile)) {
            errors.phone = 'Please enter a valid phone number';
        }
        
        // Update errors state
        setEditProfileErrors(errors);
        
        // Return true if no errors
        return !errors.full_name && !errors.email && !errors.department && !errors.phone;
    };

    const handleEditProfileChange = (field: string, value: string) => {
        setEditProfileFormData(prev => ({ ...prev, [field]: value }));
        if (editProfileTouched.has(field)) {
            validateEditProfileField(field, value);
        }
    };

    const handleEditProfileBlur = (fieldName: string) => {
        setEditProfileTouched(prev => new Set(prev).add(fieldName));
        validateEditProfileField(fieldName, editProfileFormData[fieldName as keyof typeof editProfileFormData] || '');
    };

    const handlePhoneChange = (phone: string, data?: { dialCode?: string }) => {
        setMobile(phone);
        try {
            const code = String(data?.dialCode || '').replace(/[^\d]/g, '') || dialCode;
            if (code) setDialCode(code);
        } catch {}
        
        if (editProfileTouched.has('phone')) {
            const cleanMobile = '+' + phone.replace(/[^\d]/g, '').replace(/^\+/, '');
            validateEditProfileField('phone', cleanMobile);
        }
    };

    const handleUpdateProfile = async () => {
        // Mark all fields as touched
        setEditProfileTouched(new Set(['emp_id', 'full_name', 'email', 'department', 'phone']));
        
        // Validate all fields
        if (!validateAllEditProfileFields()) {
            setAlert({
                show: true,
                variant: 'error',
                title: 'Validation Error',
                message: 'Please fix all validation errors before submitting'
            });
            setTimeout(() => setAlert(prev => ({ ...prev, show: false })), 3000);
            return;
        }

        setIsUpdatingProfile(true);

        try {
            const RAW_BASE_URL = process.env.NEXT_PUBLIC_API_URL;
            if (!RAW_BASE_URL) {
                throw new Error('NEXT_PUBLIC_API_URL environment variable is not set');
            }
            const BASE_URL = RAW_BASE_URL.replace(/\/+$/, '');
            
            const cleanMobile = '+' + mobile.replace(/[^\d]/g, '').replace(/^\+/, '');
            
            const payload = {
                emp_id: editProfileFormData.emp_id,
                full_name: editProfileFormData.full_name.trim(),
                email: editProfileFormData.email.trim().toLowerCase(),
                department: editProfileFormData.department.trim(),
                phone: cleanMobile,
                ...(employee?.created_at && { created_at: employee.created_at }),
            };

            const response = await fetch(`${BASE_URL}/api/v1/employee/update`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'accept': 'application/json',
                },
                body: JSON.stringify(payload),
            });

            if (response.ok) {
                setAlert({
                    show: true,
                    variant: 'success',
                    title: 'Success',
                    message: 'Profile updated successfully'
                });
                setTimeout(() => setAlert(prev => ({ ...prev, show: false })), 3000);
                
                // Refresh employee data
                await fetchEmployeeDetails();
                
                // Close modal
                setShowEditProfileModal(false);
            } else {
                const errorData = await response.json().catch(() => ({ message: 'Failed to update profile' }));
                throw new Error(errorData.message || errorData.error || 'Failed to update profile');
            }
        } catch (error) {
            console.error('Error updating profile:', error);
            setAlert({
                show: true,
                variant: 'error',
                title: 'Update Failed',
                message: error instanceof Error ? error.message : 'Failed to update profile. Please try again.'
            });
            setTimeout(() => setAlert(prev => ({ ...prev, show: false })), 3000);
        } finally {
            setIsUpdatingProfile(false);
        }
    };

    const isEditProfileFormValid = () => {
        const cleanMobile = '+' + mobile.replace(/[^\d]/g, '').replace(/^\+/, '');
        const digitsOnly = mobile.replace(/[^\d]/g, '');

        return (
            editProfileFormData.full_name.trim() !== '' &&
            editProfileFormData.full_name.length <= 100 &&
            validateEmail(editProfileFormData.email) &&
            editProfileFormData.department.trim() !== '' &&
            editProfileFormData.department.length <= 50 &&
            digitsOnly.length >= 7 &&
            digitsOnly.length <= 15 &&
            isValidPhoneNumber(cleanMobile) &&
            !editProfileErrors.full_name &&
            !editProfileErrors.email &&
            !editProfileErrors.department &&
            !editProfileErrors.phone
        );
    };

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const handleFormSubmit = async (_data: FormData) => {
        setIsFormLoading(true);
        try {
            const RAW_BASE_URL = process.env.NEXT_PUBLIC_API_URL;
            if (!RAW_BASE_URL) {
                throw new Error('NEXT_PUBLIC_API_URL environment variable is not set');
            }
            // const BASE_URL = RAW_BASE_URL.replace(/\/+$/, '');
            
            // const endpoint = '';
            // const method = 'POST';
            
            // Note: These endpoints don't exist in the backend
            // For now, we'll just show a message that these features are not available
                setAlert({ 
                    show: true, 
                variant: 'error', 
                title: 'Feature Not Available', 
                message: `${recordFormType.charAt(0).toUpperCase() + recordFormType.slice(1)} management is not yet implemented in the backend.` 
                });
                setTimeout(() => setAlert(prev => ({ ...prev, show: false })), 3000);
            return;
                
        } catch (error) {
            console.error('Error saving record:', error);
            setAlert({ 
                show: true, 
                variant: 'error', 
                title: 'Error', 
                message: error instanceof Error ? error.message : 'Failed to save record. Please try again.' 
            });
            setTimeout(() => setAlert(prev => ({ ...prev, show: false })), 3000);
        } finally {
            setIsFormLoading(false);
        }
    };

    const confirmDeleteItem = async () => {
        if (showDeleteConfirm.item) {
            setIsDeleting(true);
            try {
                const RAW_BASE_URL = process.env.NEXT_PUBLIC_API_URL;
                if (!RAW_BASE_URL) {
                    throw new Error('NEXT_PUBLIC_API_URL environment variable is not set');
                }
                // const BASE_URL = RAW_BASE_URL.replace(/\/+$/, '');
                
                const deleteType = showDeleteConfirm.type;
                
                if (deleteType === 'project') {
                        // Projects are managed through customer orders, so we don't delete them here
                        // Just remove from local state
                        setProjects(prev => prev.filter(p => p.id !== showDeleteConfirm.item?.id));
                        setAlert({ 
                            show: true, 
                            variant: 'success', 
                            title: 'Project Removed', 
                            message: 'Project removed from employee view' 
                        });
                        setTimeout(() => setAlert(prev => ({ ...prev, show: false })), 3000);
                        setShowDeleteConfirm({ show: false, type: 'salary', item: null });
                        return;
                } else {
                    // Other endpoints don't exist in the backend
                    setAlert({ 
                        show: true, 
                        variant: 'error', 
                        title: 'Feature Not Available', 
                        message: `${deleteType.charAt(0).toUpperCase() + deleteType.slice(1)} deletion is not yet implemented in the backend.` 
                    });
                    setTimeout(() => setAlert(prev => ({ ...prev, show: false })), 3000);
                    setShowDeleteConfirm({ show: false, type: 'salary', item: null });
                    return;
                }

            } catch (error) {
                console.error('Error deleting item:', error);
                setAlert({ 
                    show: true, 
                    variant: 'error', 
                    title: 'Delete Failed', 
                    message: error instanceof Error ? error.message : 'Failed to delete item. Please try again.' 
                });
                setTimeout(() => setAlert(prev => ({ ...prev, show: false })), 3000);
            } finally {
                setIsDeleting(false);
            }
        }
    };

    // Helper functions for styling
    const getStatusColor = (status: string) => {
        switch (status) {
            case 'paid': return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
            case 'pending': return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400';
            case 'cancelled': return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
            case 'present': return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
            case 'absent': return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
            case 'late': return 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400';
            case 'half_day': return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400';
            case 'approved': return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
            case 'rejected': return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
            default: return 'bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-400';
        }
    };

    const getLeaveTypeColor = (type: string) => {
        switch (type) {
            case 'sick': return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
            case 'vacation': return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400';
            case 'personal': return 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400';
            case 'maternity': return 'bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-400';
            case 'paternity': return 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400';
            case 'emergency': return 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400';
            default: return 'bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-400';
        }
    };

    const getProjectTypeIcon = (type: string) => {
        switch (type) {
            case 'web_development': return <FaCode className="w-4 h-4" />;
            case 'mobile_app': return <FaRocket className="w-4 h-4" />;
            case 'api_development': return <FaBuilding className="w-4 h-4" />;
            case 'maintenance': return <FaBug className="w-4 h-4" />;
            case 'consulting': return <FaUser className="w-4 h-4" />;
            case 'custom_software': return <FaCode className="w-4 h-4" />;
            default: return <FaCode className="w-4 h-4" />;
        }
    };

    return (
        <div className="h-full bg-white dark:bg-gray-900 rounded-lg shadow-2xl" style={{ height: '100vh', maxHeight: '100vh' }}>
            {/* Main Content Area */}
            <div className="flex-1 flex flex-col h-full">
                {/* Top Header Bar */}
                <div className="border-b bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
                    <div className="flex items-center justify-between px-6 py-3">
                        <div className="flex items-center gap-4">
                            <button
                                onClick={onBack}
                                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300"
                            >
                                <FaArrowLeft className="w-4 h-4" />
                            </button>
                            <div className="flex items-center gap-2">
                                <FaUser className="w-5 h-5 text-gray-400" />
                                <span className="text-lg font-semibold text-gray-900 dark:text-white">Employee Details</span>
                                <span className="px-2 py-1 text-xs rounded bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300">Private</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Page Title and View Controls */}
                <div className="px-6 py-4 bg-white dark:bg-gray-800">
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                            <FaUser className="w-8 h-8 text-gray-400" />
                            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Employee Details</h1>
                        </div>
                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => {
                                    if (employee) {
                                        setEditProfileFormData({
                                            emp_id: employee.emp_id || '',
                                            full_name: employee.full_name || '',
                                            email: employee.email || '',
                                            department: employee.department || '',
                                            phone: employee.phone || '',
                                        });
                                        setMobile(employee.phone || '');
                                        setEditProfileErrors({
                                            emp_id: '',
                                            full_name: '',
                                            email: '',
                                            department: '',
                                            phone: '',
                                        });
                                        setEditProfileTouched(new Set());
                                        setShowEditProfileModal(true);
                                    }
                                }}
                                className="px-6 py-3 bg-gray-600 hover:bg-gray-700 text-white rounded-xl text-sm font-medium flex items-center gap-2 shadow-lg hover:shadow-xl hover:shadow-gray-500/25 transition-all"
                            >
                                <FaEdit className="w-4 h-4" />
                                Edit profile
                            </button>
                            <button
                                onClick={() => handleAddRecord(currentView === 'overview' ? 'salary' : currentView)}
                                className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-medium flex items-center gap-2 shadow-lg hover:shadow-xl hover:shadow-blue-500/25 transition-all"
                            >
                                <FaPlus className="w-4 h-4" />
                                Add New
                            </button>
                        </div>
                    </div>

                    {/* View Tabs */}
                    <div className="flex items-center gap-1 mb-4">
                        <button
                            onClick={() => setCurrentView('overview')}
                            className={`px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 ${
                                currentView === 'overview' 
                                    ? 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white'
                                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                            }`}
                        >
                            <FaUser className="w-4 h-4" />
                            Overview
                        </button>
                        <button
                            onClick={() => setCurrentView('salary')}
                            className={`px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 ${
                                currentView === 'salary' 
                                    ? 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white'
                                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                            }`}
                        >
                            <FaDollarSign className="w-4 h-4" />
                            Salary
                        </button>
                        <button
                            onClick={() => setCurrentView('attendance')}
                            className={`px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 ${
                                currentView === 'attendance' 
                                    ? 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white'
                                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                            }`}
                        >
                            <FaClock className="w-4 h-4" />
                            Attendance
                        </button>
                        <button
                            onClick={() => setCurrentView('leave')}
                            className={`px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 ${
                                currentView === 'leave' 
                                    ? 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white'
                                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                            }`}
                        >
                            <FaCalendar className="w-4 h-4" />
                            Leave
                        </button>
                        <button
                            onClick={() => setCurrentView('project')}
                            className={`px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 ${
                                currentView === 'project' 
                                    ? 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white'
                                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                            }`}
                        >
                            <FaBuilding className="w-4 h-4" />
                            Projects
                        </button>
                    </div>

                    {/* Action Bar */}
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <div className="relative">
                                <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                                <input
                                    type="text"
                                    placeholder="Search records..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="pl-10 pr-4 py-2 rounded-lg text-sm border-0 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
                                />
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            <select
                                value={pageSize}
                                onChange={(e) => {
                                    setPageSize(Number(e.target.value));
                                    setCurrentPage(1);
                                }}
                                className="px-3 py-2 rounded-lg text-sm border-0 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white"
                            >
                                <option value={5}>5 per page</option>
                                <option value={10}>10 per page</option>
                                <option value={25}>25 per page</option>
                                <option value={50}>50 per page</option>
                            </select>
                            <button 
                                onClick={() => fetchEmployeeDetails()}
                                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300"
                                title="Refresh data"
                            >
                                <FaSync className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Content Area */}
                <div className="flex-1 overflow-y-auto">
                    {isLoading ? (
                        <div className="flex items-center justify-center py-16">
                            <div className="flex flex-col items-center gap-4">
                                <Loader />
                                <p className="text-gray-500 dark:text-gray-400">Loading employee details...</p>
                            </div>
                        </div>
                    ) : currentView === 'overview' ? (
                        <div className="p-6">
                            {employee ? (
                                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                                    {/* Employee Card */}
                                    <div className="lg:col-span-1">
                                        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
                                            <div className="text-center">
                                                <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-indigo-100 dark:from-blue-900/30 dark:to-indigo-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                                                    <span className="text-2xl font-semibold text-blue-600 dark:text-blue-400">
                                                        {employee.full_name.charAt(0).toUpperCase()}
                                                    </span>
                                                </div>
                                                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                                                    {employee.full_name}
                                                </h3>
                                                <p className="text-gray-600 dark:text-gray-400 mb-4">
                                                    {employee.emp_id} • {employee.department}
                                                </p>
                                                <div className="space-y-2">
                                                    <p className="text-sm text-gray-500 dark:text-gray-400">
                                                        <FaEnvelope className="w-4 h-4 inline mr-2" />
                                                        {employee.email}
                                                    </p>
                                                    <p className="text-sm text-gray-500 dark:text-gray-400">
                                                        <FaPhone className="w-4 h-4 inline mr-2" />
                                                        {employee.phone}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Stats Cards */}
                                    <div className="lg:col-span-2">
                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                                            <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
                                                <div className="flex items-center">
                                                    <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center">
                                                        <FaDollarSign className="w-6 h-6 text-green-600 dark:text-green-400" />
                                                    </div>
                                                    <div className="ml-4">
                                                        <p className="text-sm text-gray-500 dark:text-gray-400">Current Salary</p>
                                                        <p className="text-lg font-semibold text-gray-900 dark:text-white">
                                                            ${employee.salary ? employee.salary.toLocaleString() : 'N/A'}
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
                                                <div className="flex items-center">
                                                    <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                                                        <FaClock className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                                                    </div>
                                                    <div className="ml-4">
                                                        <p className="text-sm text-gray-500 dark:text-gray-400">Total Hours</p>
                                                        <p className="text-lg font-semibold text-gray-900 dark:text-white">
                                                            {timeTracking ? `${timeTracking.total_hours_worked}h` : '-'}
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
                                                <div className="flex items-center">
                                                    <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center">
                                                        <FaBuilding className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                                                    </div>
                                                    <div className="ml-4">
                                                        <p className="text-sm text-gray-500 dark:text-gray-400">Active Projects</p>
                                                        <p className="text-lg font-semibold text-gray-900 dark:text-white">
                                                            {projects.filter(p => p.status === 'in_progress' || p.status === 'planning').length}
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Recent Activity */}
                                        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
                                            <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Recent Activity</h4>
                                            <div className="space-y-3">
                                                <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                                                    <div className="flex items-center">
                                                        <FaDollarSign className="w-4 h-4 text-green-600 mr-3" />
                                                        <span className="text-sm text-gray-900 dark:text-white">Salary processed for December 2024</span>
                                                    </div>
                                                    <span className="text-xs text-gray-500 dark:text-gray-400">2 days ago</span>
                                                </div>
                                                <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                                                    <div className="flex items-center">
                                                        <FaClock className="w-4 h-4 text-blue-600 mr-3" />
                                                        <span className="text-sm text-gray-900 dark:text-white">Checked in at 9:15 AM</span>
                                                    </div>
                                                    <span className="text-xs text-gray-500 dark:text-gray-400">Today</span>
                                                </div>
                                                <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                                                    <div className="flex items-center">
                                                        <FaBuilding className="w-4 h-4 text-purple-600 mr-3" />
                                                        <span className="text-sm text-gray-900 dark:text-white">Assigned to new project</span>
                                                    </div>
                                                    <span className="text-xs text-gray-500 dark:text-gray-400">3 days ago</span>
                                                </div>
                                                <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                                                    <div className="flex items-center">
                                                        <FaCalendar className="w-4 h-4 text-orange-600 mr-3" />
                                                        <span className="text-sm text-gray-900 dark:text-white">Leave request approved</span>
                                                    </div>
                                                    <span className="text-xs text-gray-500 dark:text-gray-400">1 week ago</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="text-center py-16">
                                    <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 bg-gray-100 dark:bg-gray-700">
                                        <FaUser className="w-8 h-8 text-gray-400" />
                                    </div>
                                    <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-white">Employee not found</h3>
                                    <p className="text-gray-500 dark:text-gray-400">
                                        The employee details could not be loaded.
                                    </p>
                                </div>
                            )}
                        </div>
                    ) : currentView === 'salary' ? (
                        <div className="p-6">
                            <div className="rounded-lg border bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
                                <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
                                    <div className="grid grid-cols-12 gap-4 text-sm font-semibold">
                                        <div className="col-span-2">
                                            <span className="text-gray-600 dark:text-gray-300">Month/Year</span>
                                        </div>
                                        <div className="col-span-2">
                                            <span className="text-gray-600 dark:text-gray-300">Basic Salary</span>
                                        </div>
                                        <div className="col-span-2">
                                            <span className="text-gray-600 dark:text-gray-300">Allowances</span>
                                        </div>
                                        <div className="col-span-2">
                                            <span className="text-gray-600 dark:text-gray-300">Deductions</span>
                                        </div>
                                        <div className="col-span-2">
                                            <span className="text-gray-600 dark:text-gray-300">Net Salary</span>
                                        </div>
                                        <div className="col-span-1">
                                            <span className="text-gray-600 dark:text-gray-300">Status</span>
                                        </div>
                                        <div className="col-span-1">
                                            <span className="text-gray-600 dark:text-gray-300">Actions</span>
                                        </div>
                                    </div>
                                </div>
                                
                                <div className="divide-y divide-gray-200 dark:divide-gray-700">
                                    {salaries.length === 0 ? (
                                        <div className="px-6 py-8 text-center">
                                            <FaDollarSign className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                                            <p className="text-gray-500 dark:text-gray-400">No salary records found</p>
                                        </div>
                                    ) : (
                                        salaries.map((salary) => (
                                            <div key={salary.id} className="px-6 py-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                                                <div className="grid grid-cols-12 gap-4 items-center">
                                                    <div className="col-span-2">
                                                        <p className="font-medium text-gray-900 dark:text-white">
                                                            {salary.month} {salary.year}
                                                        </p>
                                                    </div>
                                                    <div className="col-span-2">
                                                        <p className="text-gray-900 dark:text-white">
                                                            ${salary.basic_salary.toLocaleString()}
                                                        </p>
                                                    </div>
                                                    <div className="col-span-2">
                                                        <p className="text-green-600 dark:text-green-400">
                                                            ${salary.allowances.toLocaleString()}
                                                        </p>
                                                    </div>
                                                    <div className="col-span-2">
                                                        <p className="text-red-600 dark:text-red-400">
                                                            ${salary.deductions.toLocaleString()}
                                                        </p>
                                                    </div>
                                                    <div className="col-span-2">
                                                        <p className="font-semibold text-gray-900 dark:text-white">
                                                            ${salary.net_salary.toLocaleString()}
                                                        </p>
                                                    </div>
                                                    <div className="col-span-1">
                                                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(salary.status)}`}>
                                                            {salary.status.toUpperCase()}
                                                        </span>
                                                    </div>
                                                    <div className="col-span-1">
                                                        <div className="flex items-center gap-1">
                                                            <button
                                                                onClick={() => handleViewEmployee(employee!)}
                                                                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 text-gray-600 dark:text-gray-300"
                                                            >
                                                                <FaEye className="w-4 h-4" />
                                                            </button>
                                                            <button
                                                                onClick={() => handleEditRecord('salary', salary)}
                                                                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 text-gray-600 dark:text-gray-300"
                                                            >
                                                                <FaEdit className="w-4 h-4" />
                                                            </button>
                                                            <button
                                                                onClick={() => handleDeleteItem('salary', salary)}
                                                                disabled={isDeleting}
                                                                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 text-gray-600 dark:text-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
                                                                title="Delete salary record"
                                                            >
                                                                <FaTrash className="w-4 h-4" />
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        ))
                                    )}
                                </div>
                            </div>
                        </div>
                    ) : currentView === 'attendance' ? (
                        <div className="p-6">
                            {/* Time Tracking Date Filter */}
                            <div className="mb-6 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Filter Time Tracking Data</h3>
                                <div className="flex flex-col sm:flex-row gap-4">
                                    <div className="flex-1">
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                            Start Date
                                        </label>
                                        <input
                                            type="date"
                                            value={timeTrackingStartDate}
                                            onChange={(e) => setTimeTrackingStartDate(e.target.value)}
                                            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                                        />
                                    </div>
                                    <div className="flex-1">
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                            End Date
                                        </label>
                                        <input
                                            type="date"
                                            value={timeTrackingEndDate}
                                            onChange={(e) => setTimeTrackingEndDate(e.target.value)}
                                            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                                        />
                                    </div>
                                    <div className="flex items-end">
                                        <button
                                            onClick={handleTimeTrackingFilter}
                                            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors"
                                        >
                                            Apply Filter
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Time Tracking Summary */}
                            {timeTracking && (
                                <div className="mb-6 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
                                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Time Tracking Summary</h3>
                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                        <div className="text-center">
                                            <p className="text-sm text-gray-500 dark:text-gray-400">Total Hours</p>
                                            <p className="text-lg font-semibold text-gray-900 dark:text-white">
                                                {timeTracking.total_hours_worked}h
                                            </p>
                                        </div>
                                        <div className="text-center">
                                            <p className="text-sm text-gray-500 dark:text-gray-400">Current Status</p>
                                            <p className={`text-lg font-semibold ${
                                                timeTracking.current_status === 'online' ? 'text-green-600 dark:text-green-400' : 'text-gray-600 dark:text-gray-400'
                                            }`}>
                                                {timeTracking.current_status === 'online' ? 'Online' : 'Offline'}
                                            </p>
                                        </div>
                                        <div className="text-center">
                                            <p className="text-sm text-gray-500 dark:text-gray-400">Compliance Rate</p>
                                            <p className="text-lg font-semibold text-gray-900 dark:text-white">
                                                {timeTracking.compliance_rate}%
                                            </p>
                                        </div>
                                        <div className="text-center">
                                            <p className="text-sm text-gray-500 dark:text-gray-400">Flagged Entries</p>
                                            <p className="text-lg font-semibold text-gray-900 dark:text-white">
                                                {timeTracking.flagged_entries}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            )}

                            <div className="rounded-lg border bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
                                <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
                                    <div className="grid grid-cols-12 gap-4 text-sm font-semibold">
                                        <div className="col-span-2">
                                            <span className="text-gray-600 dark:text-gray-300">Clock In</span>
                                        </div>
                                        <div className="col-span-2">
                                            <span className="text-gray-600 dark:text-gray-300">Clock Out</span>
                                        </div>
                                        <div className="col-span-2">
                                            <span className="text-gray-600 dark:text-gray-300">Duration</span>
                                        </div>
                                        <div className="col-span-2">
                                            <span className="text-gray-600 dark:text-gray-300">Location In</span>
                                        </div>
                                        <div className="col-span-2">
                                            <span className="text-gray-600 dark:text-gray-300">Location Out</span>
                                        </div>
                                        <div className="col-span-1">
                                            <span className="text-gray-600 dark:text-gray-300">Status</span>
                                        </div>
                                        <div className="col-span-1">
                                            <span className="text-gray-600 dark:text-gray-300">Flagged</span>
                                        </div>
                                    </div>
                                </div>
                                
                                <div className="divide-y divide-gray-200 dark:divide-gray-700">
                                    {!timeTracking ? (
                                        <div className="px-6 py-8 text-center">
                                            <FaClock className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                                            <p className="text-gray-500 dark:text-gray-400">Loading time tracking data...</p>
                                        </div>
                                    ) : timeTracking.entries.length === 0 ? (
                                        <div className="px-6 py-8 text-center">
                                            <FaClock className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                                            <p className="text-gray-500 dark:text-gray-400">No time tracking records found</p>
                                        </div>
                                    ) : (
                                        timeTracking.entries.map((entry, index) => {
                                            const clockInTime = new Date(entry.clock_in);
                                            const clockOutTime = entry.clock_out ? new Date(entry.clock_out) : null;
                                            const duration = clockOutTime ? 
                                                ((clockOutTime.getTime() - clockInTime.getTime()) / (1000 * 60 * 60)).toFixed(2) + 'h' : 
                                                'Active';
                                            
                                            return (
                                                <div key={index} className="px-6 py-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                                                <div className="grid grid-cols-12 gap-4 items-center">
                                                    <div className="col-span-2">
                                                            <p className="text-sm text-gray-900 dark:text-white">
                                                                {clockInTime.toLocaleString()}
                                                        </p>
                                                    </div>
                                                    <div className="col-span-2">
                                                            <p className="text-sm text-gray-900 dark:text-white">
                                                                {clockOutTime ? clockOutTime.toLocaleString() : 'Still working'}
                                                        </p>
                                                    </div>
                                                    <div className="col-span-2">
                                                            <p className="text-sm font-medium text-gray-900 dark:text-white">
                                                                {duration}
                                                        </p>
                                                    </div>
                                                    <div className="col-span-2">
                                                            <p className="text-xs text-gray-500 dark:text-gray-400">
                                                                {entry.location_in ? 
                                                                    `${entry.location_in.latitude.toFixed(4)}, ${entry.location_in.longitude.toFixed(4)}` : 
                                                                    'N/A'
                                                                }
                                                        </p>
                                                    </div>
                                                    <div className="col-span-2">
                                                            <p className="text-xs text-gray-500 dark:text-gray-400">
                                                                {entry.location_out ? 
                                                                    `${entry.location_out.latitude.toFixed(4)}, ${entry.location_out.longitude.toFixed(4)}` : 
                                                                    'N/A'
                                                                }
                                                            </p>
                                                    </div>
                                                    <div className="col-span-1">
                                                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                                                clockOutTime ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
                                                            }`}>
                                                                {clockOutTime ? 'Completed' : 'Active'}
                                                            </span>
                                                    </div>
                                                    <div className="col-span-1">
                                                            {entry.is_flagged ? (
                                                                <span className="px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400">
                                                                    Flagged
                                                                </span>
                                                            ) : (
                                                                <span className="px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
                                                                    Normal
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>
                                                    {entry.is_flagged && entry.flag_reason && (
                                                        <div className="mt-2 p-2 bg-red-50 dark:bg-red-900/20 rounded-lg">
                                                            <p className="text-xs text-red-700 dark:text-red-400">
                                                                <strong>Flag Reason:</strong> {entry.flag_reason}
                                                            </p>
                                                </div>
                                                    )}
                                            </div>
                                            );
                                        })
                                    )}
                                </div>
                            </div>
                        </div>
                    ) : currentView === 'leave' ? (
                        <div className="p-6">
                            <div className="rounded-lg border bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
                                <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
                                    <div className="grid grid-cols-12 gap-4 text-sm font-semibold">
                                        <div className="col-span-2">
                                            <span className="text-gray-600 dark:text-gray-300">Leave Type</span>
                                        </div>
                                        <div className="col-span-2">
                                            <span className="text-gray-600 dark:text-gray-300">Start Date</span>
                                        </div>
                                        <div className="col-span-2">
                                            <span className="text-gray-600 dark:text-gray-300">End Date</span>
                                        </div>
                                        <div className="col-span-1">
                                            <span className="text-gray-600 dark:text-gray-300">Days</span>
                                        </div>
                                        <div className="col-span-2">
                                            <span className="text-gray-600 dark:text-gray-300">Reason</span>
                                        </div>
                                        <div className="col-span-2">
                                            <span className="text-gray-600 dark:text-gray-300">Status</span>
                                        </div>
                                        <div className="col-span-1">
                                            <span className="text-gray-600 dark:text-gray-300">Actions</span>
                                        </div>
                                    </div>
                                </div>
                                
                                <div className="divide-y divide-gray-200 dark:divide-gray-700">
                                    {leaves.length === 0 ? (
                                        <div className="px-6 py-8 text-center">
                                            <FaCalendar className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                                            <p className="text-gray-500 dark:text-gray-400">No leave records found</p>
                                        </div>
                                    ) : (
                                        leaves.map((leave) => (
                                            <div key={leave.id} className="px-6 py-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                                                <div className="grid grid-cols-12 gap-4 items-center">
                                                    <div className="col-span-2">
                                                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getLeaveTypeColor(leave.leave_type)}`}>
                                                            {leave.leave_type.replace('_', ' ').toUpperCase()}
                                                        </span>
                                                    </div>
                                                    <div className="col-span-2">
                                                        <p className="text-gray-900 dark:text-white">
                                                            {new Date(leave.start_date).toLocaleDateString()}
                                                        </p>
                                                    </div>
                                                    <div className="col-span-2">
                                                        <p className="text-gray-900 dark:text-white">
                                                            {new Date(leave.end_date).toLocaleDateString()}
                                                        </p>
                                                    </div>
                                                    <div className="col-span-1">
                                                        <p className="font-semibold text-gray-900 dark:text-white">
                                                            {leave.days}
                                                        </p>
                                                    </div>
                                                    <div className="col-span-2">
                                                        <p className="text-xs text-gray-500 dark:text-gray-400 truncate" title={leave.reason}>
                                                            {leave.reason}
                                                        </p>
                                                    </div>
                                                    <div className="col-span-2">
                                                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(leave.status)}`}>
                                                            {leave.status.toUpperCase()}
                                                        </span>
                                                    </div>
                                                    <div className="col-span-1">
                                                        <div className="flex items-center gap-1">
                                                            <button
                                                                onClick={() => handleViewEmployee(employee!)}
                                                                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 text-gray-600 dark:text-gray-300"
                                                            >
                                                                <FaEye className="w-4 h-4" />
                                                            </button>
                                                            <button
                                                                onClick={() => handleDeleteItem('leave', leave)}
                                                                disabled={isDeleting}
                                                                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 text-gray-600 dark:text-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
                                                                title="Delete leave record"
                                                            >
                                                                <FaTrash className="w-4 h-4" />
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        ))
                                    )}
                                </div>
                            </div>
                        </div>
                    ) : currentView === 'project' ? (
                        <div className="p-6">
                            <div className="rounded-lg border bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
                                <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
                                    <div className="grid grid-cols-12 gap-4 text-sm font-semibold">
                                        <div className="col-span-3">
                                            <span className="text-gray-600 dark:text-gray-300">Project Name</span>
                                        </div>
                                        <div className="col-span-2">
                                            <span className="text-gray-600 dark:text-gray-300">Customer</span>
                                        </div>
                                        <div className="col-span-2">
                                            <span className="text-gray-600 dark:text-gray-300">Status</span>
                                        </div>
                                        <div className="col-span-2">
                                            <span className="text-gray-600 dark:text-gray-300">Role</span>
                                        </div>
                                        <div className="col-span-2">
                                            <span className="text-gray-600 dark:text-gray-300">Progress</span>
                                        </div>
                                        <div className="col-span-1">
                                            <span className="text-gray-600 dark:text-gray-300">Actions</span>
                                        </div>
                                    </div>
                                </div>
                                
                                <div className="divide-y divide-gray-200 dark:divide-gray-700">
                                    {projects.length === 0 ? (
                                        <div className="px-6 py-8 text-center">
                                            <FaBuilding className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                                            <p className="text-gray-500 dark:text-gray-400">No projects found</p>
                                            <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">
                                                This employee is not assigned to any projects yet.
                                            </p>
                                            <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                                                <p className="text-sm text-blue-700 dark:text-blue-300">
                                                    <strong>To assign projects to this employee:</strong>
                                                </p>
                                                <ol className="text-sm text-blue-600 dark:text-blue-400 mt-2 list-decimal list-inside space-y-1">
                                                    <li>Go to the Customer section</li>
                                                    <li>Open a customer&apos;s Order Details</li>
                                                    <li>Create or edit a project</li>
                                                    <li>Add this employee&apos;s email ({employee?.email}) as Project Manager or Team Member</li>
                                                </ol>
                                            </div>
                                        </div>
                                    ) : (
                                        projects.map((project) => (
                                            <div key={project.id} className="px-6 py-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                                                <div className="grid grid-cols-12 gap-4 items-center">
                                                    <div className="col-span-3">
                                                        <div className="flex items-center gap-3">
                                                            <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-gray-100 dark:bg-gray-700">
                                                                {getProjectTypeIcon(project.project_type)}
                                                            </div>
                                                            <div className="min-w-0">
                                                                <p className="font-medium truncate text-gray-900 dark:text-white">
                                                                    {project.project_name}
                                                                </p>
                                                                <p className="text-sm truncate text-gray-500 dark:text-gray-400">
                                                                    {project.order_number}
                                                                </p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="col-span-2">
                                                        <p className="text-sm text-gray-900 dark:text-white truncate" title={project.customer_name}>
                                                            {project.customer_name}
                                                        </p>
                                                    </div>
                                                    <div className="col-span-2">
                                                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(project.status)}`}>
                                                            {project.status.replace('_', ' ').toUpperCase()}
                                                        </span>
                                                    </div>
                                                    <div className="col-span-2">
                                                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                                            project.employee_role === 'project_manager' 
                                                                ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400'
                                                                : 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
                                                        }`}>
                                                            {project.employee_role === 'project_manager' ? 'Manager' : 'Member'}
                                                        </span>
                                                    </div>
                                                    <div className="col-span-2">
                                                        <div className="flex items-center gap-2">
                                                            <div className="flex-1 bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                                                                <div 
                                                                    className="bg-gradient-to-r from-blue-500 to-indigo-600 h-2 rounded-full transition-all duration-300"
                                                                    style={{ width: `${project.progress_percentage}%` }}
                                                                ></div>
                                                            </div>
                                                            <span className="text-sm font-medium text-gray-900 dark:text-white">
                                                                {project.progress_percentage}%
                                                            </span>
                                                        </div>
                                                    </div>
                                                    <div className="col-span-1">
                                                        <div className="flex items-center gap-1">
                                                            <button
                                                                onClick={() => handleViewEmployee(employee!)}
                                                                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 text-gray-600 dark:text-gray-300"
                                                                title="View project details"
                                                            >
                                                                <FaEye className="w-4 h-4" />
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        ))
                                    )}
                                </div>
                            </div>
                        </div>
                    ) : null}
                </div>
            </div>

            {/* Employee Details Modal */}
            <EmployeeDetailsModal
                employee={selectedEmployee}
                isOpen={showEmployeeModal}
                onClose={() => {
                    setShowEmployeeModal(false);
                    setSelectedEmployee(null);
                }}
            />

            {/* Delete Confirmation Modal */}
            <Modal isOpen={showDeleteConfirm.show} onClose={() => setShowDeleteConfirm({ show: false, type: 'salary', item: null })}>
                <div className="relative overflow-hidden max-w-md w-full">
                    <div className="absolute inset-0 bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50 dark:from-red-900/20 dark:via-orange-900/20 dark:to-yellow-900/20"></div>
                    <div className="relative p-8">
                        <div className="text-center mb-8">
                            <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-red-500/25">
                                <FaTrash className="w-8 h-8 text-white" />
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Delete Record</h3>
                            <p className="text-gray-600 dark:text-gray-400">
                                Are you sure you want to delete this {showDeleteConfirm.type} record?
                            </p>
                            <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                                This action cannot be undone.
                            </p>
                        </div>

                        <div className="flex justify-center gap-4">
                            <button
                                onClick={() => setShowDeleteConfirm({ show: false, type: 'salary', item: null })}
                                disabled={isDeleting}
                                className="px-6 py-3 bg-gray-500 hover:bg-gray-600 text-white rounded-lg font-medium transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={confirmDeleteItem}
                                disabled={isDeleting}
                                className="px-6 py-3 bg-red-500 hover:bg-red-600 text-white rounded-lg font-medium transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                            >
                                {isDeleting ? (
                                    <>
                                        <Loader />
                                        Deleting...
                                    </>
                                ) : (
                                    'Delete Record'
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            </Modal>

            {/* Employee Record Form */}
            <EmployeeRecordForm
                isOpen={showRecordForm}
                onClose={() => {
                    setShowRecordForm(false);
                    setEditingRecord(null);
                }}
                onSubmit={handleFormSubmit}
                recordType={recordFormType}
                employeeId={employeeId}
                employeeName={employeeName}
                isLoading={isFormLoading}
                existingRecord={editingRecord ? (editingRecord as unknown as Record<string, unknown>) : undefined}
            />

            {/* Alert */}
            {alert.show && (
                <Alert
                    variant={alert.variant}
                    title={alert.title}
                    message={alert.message}
                    showCloseButton={true}
                    onClose={() => setAlert(prev => ({ ...prev, show: false }))}
                />
            )}

            {/* Edit Profile Modal */}
            {showEditProfileModal && (
                <Modal
                    isOpen={showEditProfileModal}
                    onClose={() => setShowEditProfileModal(false)}
                    className="max-w-3xl"
                    showCloseButton={false}
                >
                    <div className="relative flex items-center justify-center px-4 bg-transparent">
                        <div className="w-full max-w-xs sm:max-w-md md:max-w-2xl lg:max-w-3xl bg-white dark:bg-gray-900 rounded-2xl shadow-2xl relative max-h-[85vh] flex flex-col overflow-hidden">
                            {/* Sticky Header */}
                            <div className="sticky top-0 z-10 bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-4 flex items-center justify-between">
                                <div>
                                    <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                                        Update Profile
                                    </h2>
                                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                                        Fields marked with <span className="text-blue-500">*</span> are required
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setShowEditProfileModal(false)}
                                    className="text-gray-400 dark:text-gray-500 bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-gray-100 rounded-lg w-10 h-10 flex items-center justify-center transition-all shadow-sm hover:shadow"
                                    aria-label="Close dialog"
                                >
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 14 14">
                                        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6" />
                                    </svg>
                                </button>
                            </div>

                            {/* Scrollable Content */}
                            <div className="flex-1 overflow-y-auto px-6 py-6">
                                <form 
                                    className="space-y-6" 
                                    noValidate 
                                    onKeyDown={(e) => {
                                        if (e.key === 'Escape') {
                                            e.preventDefault();
                                            setShowEditProfileModal(false);
                                        }
                                    }}
                                    onSubmit={(e) => {
                                        e.preventDefault();
                                        handleUpdateProfile();
                                    }}
                                >
                                    {/* Basic Information Section */}
                                    <div className="space-y-4">
                                        <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100 flex items-center gap-2 pb-2 border-b border-gray-200 dark:border-gray-700">
                                            <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                            </svg>
                                            Basic Information
                                        </h3>

                                        {/* Employee ID (Readonly) */}
                                        <div>
                                            <label htmlFor="emp_id" className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">
                                                Employee ID <span className="text-blue-500" aria-label="required">*</span>
                                            </label>
                                            <input
                                                id="emp_id"
                                                type="text"
                                                value={editProfileFormData.emp_id}
                                                disabled
                                                readOnly
                                                className="w-full h-11 px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 cursor-not-allowed"
                                            />
                                        </div>

                                        {/* First Row - Full Name and Email */}
                                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                                            <div>
                                                <label htmlFor="full_name" className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">
                                                    Full Name <span className="text-blue-500" aria-label="required">*</span>
                                                </label>
                                                <input
                                                    id="full_name"
                                                    type="text"
                                                    name="full_name"
                                                    placeholder="Enter full name"
                                                    value={editProfileFormData.full_name}
                                                    onChange={(e) => handleEditProfileChange('full_name', e.target.value)}
                                                    onBlur={() => handleEditProfileBlur('full_name')}
                                                    required
                                                    maxLength={100}
                                                    aria-required="true"
                                                    aria-invalid={!!editProfileErrors.full_name && editProfileTouched.has('full_name')}
                                                    className={`w-full h-11 px-4 py-2.5 rounded-xl border ${editProfileErrors.full_name && editProfileTouched.has('full_name') ? 'border-blue-500 dark:border-blue-400' : 'border-gray-300 dark:border-gray-600'} bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition`}
                                                />
                                                {editProfileErrors.full_name && editProfileTouched.has('full_name') && (
                                                    <p className="flex items-start gap-1 mt-2 text-xs text-blue-600 dark:text-blue-400" role="alert">
                                                        <svg className="w-4 h-4 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                                                        </svg>
                                                        {editProfileErrors.full_name}
                                                    </p>
                                                )}
                                            </div>

                                            <div>
                                                <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">
                                                    Email <span className="text-blue-500" aria-label="required">*</span>
                                                </label>
                                                <input
                                                    id="email"
                                                    type="email"
                                                    name="email"
                                                    placeholder="name@company.com"
                                                    value={editProfileFormData.email}
                                                    onChange={(e) => handleEditProfileChange('email', e.target.value)}
                                                    onBlur={() => handleEditProfileBlur('email')}
                                                    required
                                                    autoCapitalize="none"
                                                    autoCorrect="off"
                                                    aria-required="true"
                                                    aria-invalid={!!editProfileErrors.email && editProfileTouched.has('email')}
                                                    className={`w-full h-11 px-4 py-2.5 rounded-xl border ${editProfileErrors.email && editProfileTouched.has('email') ? 'border-blue-500' : 'border-gray-300 dark:border-gray-600'} bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition`}
                                                />
                                                {editProfileErrors.email && editProfileTouched.has('email') && (
                                                    <p className="flex items-start gap-1 mt-2 text-xs text-blue-600 dark:text-blue-400" role="alert">
                                                        <svg className="w-4 h-4 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                                                        </svg>
                                                        {editProfileErrors.email}
                                                    </p>
                                                )}
                                                {!editProfileErrors.email && (
                                                    <p className="mt-1.5 text-xs text-gray-500 dark:text-gray-400">
                                                        We&apos;ll never share your email with anyone else
                                                    </p>
                                                )}
                                            </div>
                                        </div>

                                        {/* Second Row - Department and Phone */}
                                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                                            <div>
                                                <label htmlFor="department" className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">
                                                    Department <span className="text-blue-500" aria-label="required">*</span>
                                                </label>
                                                <input
                                                    id="department"
                                                    type="text"
                                                    name="department"
                                                    placeholder="Enter department name"
                                                    value={editProfileFormData.department}
                                                    onChange={(e) => handleEditProfileChange('department', e.target.value)}
                                                    onBlur={() => handleEditProfileBlur('department')}
                                                    required
                                                    maxLength={50}
                                                    aria-required="true"
                                                    aria-invalid={!!editProfileErrors.department && editProfileTouched.has('department')}
                                                    className={`w-full h-11 px-4 py-2.5 rounded-xl border ${editProfileErrors.department && editProfileTouched.has('department') ? 'border-blue-500 dark:border-blue-400' : 'border-gray-300 dark:border-gray-600'} bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition`}
                                                />
                                                {editProfileErrors.department && editProfileTouched.has('department') && (
                                                    <p className="flex items-start gap-1 mt-2 text-xs text-blue-600 dark:text-blue-400" role="alert">
                                                        <svg className="w-4 h-4 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                                                        </svg>
                                                        {editProfileErrors.department}
                                                    </p>
                                                )}
                                            </div>

                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">
                                                    Phone Number <span className="text-blue-500" aria-label="required">*</span>
                                                </label>
                                                <div className="w-full relative">
                                                    <PhoneInput2
                                                        country={'in'}
                                                        value={mobile}
                                                        onChange={handlePhoneChange}
                                                        inputProps={{
                                                            name: 'phone',
                                                            required: true,
                                                            'aria-required': 'true',
                                                            'aria-invalid': editProfileErrors.phone && editProfileTouched.has('phone'),
                                                            onBlur: () => {
                                                                setEditProfileTouched(prev => new Set(prev).add('phone'));
                                                                const cleanMobile = '+' + mobile.replace(/[^\d]/g, '').replace(/^\+/, '');
                                                                validateEditProfileField('phone', cleanMobile);
                                                            },
                                                            onFocus: () => {
                                                                setEditProfileErrors(prev => ({ ...prev, phone: '' }));
                                                            },
                                                        }}
                                                        inputClass={`px-4 py-2.5 rounded-xl border ${editProfileErrors.phone && editProfileTouched.has('phone') ? 'border-blue-500' : 'border-gray-300 dark:border-gray-600'} bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition w-full`}
                                                        containerClass="w-full"
                                                        dropdownClass="bg-white dark:bg-gray-800 text-gray-900 dark:text-white border-gray-300 dark:border-gray-700 z-50"
                                                        buttonClass={`bg-white dark:bg-gray-800 ${editProfileErrors.phone && editProfileTouched.has('phone') ? 'border-blue-500' : 'border-gray-300 dark:border-gray-600'} text-gray-900 dark:text-gray-100 border-r-0 rounded-l-xl`}
                                                        buttonStyle={{
                                                            backgroundColor: 'transparent',
                                                            borderColor: 'inherit',
                                                            color: 'inherit',
                                                            borderTopLeftRadius: '12px',
                                                            borderBottomLeftRadius: '12px',
                                                            borderTopRightRadius: '0px',
                                                            borderBottomRightRadius: '0px',
                                                            height: '44px',
                                                            borderRight: 'none'
                                                        }}
                                                        inputStyle={{
                                                            backgroundColor: 'transparent',
                                                            borderColor: 'inherit',
                                                            color: 'inherit',
                                                            borderTopLeftRadius: '0px',
                                                            borderBottomLeftRadius: '0px',
                                                            borderTopRightRadius: '12px',
                                                            borderBottomRightRadius: '12px',
                                                            width: '100%',
                                                            height: '44px',
                                                            borderLeft: 'none'
                                                        }}
                                                        enableSearch
                                                        searchPlaceholder="Search country..."
                                                        preferredCountries={['in', 'us', 'gb']}
                                                        autoFormat={true}
                                                        disableSearchIcon={false}
                                                        searchNotFound="No country found"
                                                        enableAreaCodes={true}
                                                    />
                                                </div>
                                                {editProfileErrors.phone && editProfileTouched.has('phone') && (
                                                    <p className="flex items-start gap-1 mt-2 text-xs text-blue-600 dark:text-blue-400" role="alert">
                                                        <svg className="w-4 h-4 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                                                        </svg>
                                                        {editProfileErrors.phone}
                                                    </p>
                                                )}
                                                {!editProfileErrors.phone && (
                                                    <p className="mt-1.5 text-xs text-gray-500 dark:text-gray-400">
                                                        Enter mobile number with country code (e.g., +1 for US, +44 for UK, +91 for India)
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </form>
                            </div>

                            {/* Sticky Footer with Buttons */}
                            <div className="sticky bottom-0 z-10 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700 px-6 py-4 flex flex-col sm:flex-row sm:justify-end gap-3">
                                <button
                                    type="button"
                                    onClick={() => setShowEditProfileModal(false)}
                                    className="h-11 px-6 rounded-xl border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-900 hover:bg-gray-50 dark:hover:bg-gray-800 transition font-medium"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="button"
                                    onClick={handleUpdateProfile}
                                    disabled={isUpdatingProfile || !isEditProfileFormValid()}
                                    className={`h-11 px-6 rounded-xl font-semibold text-white flex items-center justify-center gap-2 transition ${isUpdatingProfile ? 'cursor-not-allowed' : ''} ${isEditProfileFormValid() && !isUpdatingProfile ? 'bg-gradient-to-r from-blue-600 to-blue-600 hover:from-blue-700 hover:to-blue-700 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5' : 'bg-blue-400 dark:bg-blue-600 opacity-70'}`}
                                    aria-busy={isUpdatingProfile}
                                >
                                    {isUpdatingProfile ? (
                                        <>
                                            <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"></path>
                                            </svg>
                                            <span>Updating…</span>
                                        </>
                                    ) : (
                                        <span>Update Profile</span>
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>
                </Modal>
            )}
        </div>
    );
}
