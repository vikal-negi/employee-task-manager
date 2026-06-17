import React, { useState, useEffect } from "react";
import { HelpCircle } from "lucide-react";
import Modal from "../components/Modal";
import { Tooltip } from "../components/UserManagementHelpers";
import { Role } from "../types/user-management.types";
import {
    validateFullName,
    validateEmailField,
    validateMobileNumber,
    validateEmployeeId
} from "../utils/validation";

interface CreateUserModalProps {
    isOpen: boolean;
    onClose: () => void;
    onCreateUser: (userData: any) => Promise<void>;
    isLoading: boolean;
    availableRoles: Role[];
}

const initialFormState = {
    fullName: '',
    email: '',
    mobile: '',
    loginFlag: 'employee',
    emp_id: '',
    roleIds: [] as string[],
};

const initialErrors = {
    fullName: '',
    email: '',
    mobile: '',
    roleIds: '',
    loginFlag: '',
    emp_id: '',
};

export default function CreateUserModal({
    isOpen,
    onClose,
    onCreateUser,
    isLoading,
    availableRoles
}: CreateUserModalProps) {
    const [form, setForm] = useState(initialFormState);
    const [errors, setErrors] = useState(initialErrors);
    const [touched, setTouched] = useState<Record<string, boolean>>({});

    // Reset form when modal opens/closes
    useEffect(() => {
        if (!isOpen) {
            setForm(initialFormState);
            setErrors(initialErrors);
            setTouched({});
        }
    }, [isOpen]);

    const handleRoleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        const isChecked = e.target.checked;

        setForm(prev => {
            const newRoleIds = isChecked
                ? [...prev.roleIds, value]
                : prev.roleIds.filter(id => id !== value);

            if (touched.roleIds) {
                setErrors(err => ({
                    ...err,
                    roleIds: newRoleIds.length === 0 ? 'Select at least one role' : ''
                }));
            }
            return { ...prev, roleIds: newRoleIds };
        });
    };

    const handleBlur = (field: string, value: unknown) => {
        setTouched(prev => ({ ...prev, [field]: true }));
        let error = '';

        if (field === 'fullName') error = validateFullName(value as string);
        else if (field === 'email') error = validateEmailField(value as string);
        else if (field === 'mobile') error = validateMobileNumber(value as string);
        else if (field === 'emp_id') error = validateEmployeeId(value as string, form.loginFlag);
        else if (field === 'roleIds') error = (value as string[]).length === 0 ? 'Select at least one role' : '';

        setErrors(prev => ({ ...prev, [field]: error }));
    };

    const handleChange = (field: string, value: string) => {
        setForm(prev => ({ ...prev, [field]: value }));
        if (touched[field]) {
            // Re-validate if touched
            let error = '';
            if (field === 'fullName') error = validateFullName(value);
            else if (field === 'email') error = validateEmailField(value);
            else if (field === 'mobile') error = validateMobileNumber(value);
            else if (field === 'emp_id') error = validateEmployeeId(value, form.loginFlag);

            setErrors(prev => ({ ...prev, [field]: error }));
        }
    };

    const isFormValid = () => {
        // Helper to check if a string is an actual error message
        const isError = (msg: string) => {
            if (!msg) return false;
            const lower = msg.toLowerCase();
            return !lower.includes('valid');
        };

        // Required fields must be non-empty
        const hasRequired = !!(form.fullName.trim() && form.email.trim() && form.roleIds.length > 0);

        // Employee ID required only if loginFlag is 'employee'
        const hasEmpId = form.loginFlag !== 'employee' || !!form.emp_id.trim();

        // No field should have an active error message
        const hasNoErrors = !isError(errors.fullName) &&
            !isError(errors.email) &&
            !isError(errors.mobile) &&
            !isError(errors.emp_id) &&
            !isError(errors.roleIds);

        return hasRequired && hasEmpId && hasNoErrors;
    };

    const isValid = isFormValid();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (isLoading) return;
        await onCreateUser(form);
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Create New User">
            <form onSubmit={handleSubmit} className="space-y-2.5 text-[12px] sm:text-[14px]">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-4">
                    <div>
                        <label className="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-0.5 sm:mb-1">
                            Full Name<span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            value={form.fullName}
                            onChange={e => handleChange('fullName', e.target.value)}
                            onBlur={() => handleBlur('fullName', form.fullName)}
                            required
                            className={`w-full px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-[#D4AF37] bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 ${errors.fullName === 'Valid name.' ? 'border-green-500 dark:border-green-400' : errors.fullName ? 'border-red-500 dark:border-red-400' : 'border-gray-200 dark:border-gray-600'}`}
                        />
                        <div className={`text-[11px] sm:text-xs ${errors.fullName === 'Valid name.' ? 'text-[#D4AF37] dark:text-[#F5E6BE]' : 'text-red-600 dark:text-red-400'}`}>
                            {errors.fullName}
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-0.5 sm:mb-1">
                            Email Address<span className="text-red-500">*</span>
                        </label>
                        <input
                            type="email"
                            value={form.email}
                            onChange={e => handleChange('email', e.target.value)}
                            onBlur={() => handleBlur('email', form.email)}
                            required
                            className={`w-full px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-[#D4AF37] bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 ${errors.email === 'Email address is valid.' ? 'border-green-500 dark:border-green-400' : errors.email ? 'border-red-500 dark:border-red-400' : 'border-gray-200 dark:border-gray-600'}`}
                        />
                        <div className={`text-[11px] sm:text-xs ${errors.email === 'Email address is valid.' ? 'text-[#D4AF37] dark:text-[#F5E6BE]' : 'text-red-600 dark:text-red-400'}`}>
                            {errors.email}
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-4">
                    <div>
                        <label className="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-0.5 sm:mb-1">
                            Mobile Number
                        </label>
                        <input
                            type="text"
                            value={form.mobile}
                            onChange={e => handleChange('mobile', e.target.value)}
                            onBlur={() => handleBlur('mobile', form.mobile)}
                            required
                        />
                        <div className={`text-[11px] sm:text-xs ${errors.mobile === 'Valid mobile number.' ? 'text-[#D4AF37] dark:text-[#F5E6BE]' : 'text-red-600 dark:text-red-400'}`}>
                            {errors.mobile}
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
                    <div>
                        <label className="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-0.5 sm:mb-1">
                            Login Type<span className="text-red-500">*</span>
                        </label>
                        <select
                            value={form.loginFlag}
                            onChange={(e) => {
                                setForm({ ...form, loginFlag: e.target.value, emp_id: '' });
                            }}
                            className="w-full px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                        >
                            <option value="employee">Employee</option>
                            <option value="users">Users</option>
                        </select>
                    </div>

                    {form.loginFlag === 'employee' && (
                        <div>
                            <label className="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-0.5 sm:mb-1">
                                Employee ID<span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                value={form.emp_id}
                                onChange={e => handleChange('emp_id', e.target.value)}
                                onBlur={() => handleBlur('emp_id', form.emp_id)}
                                placeholder="e.g., EMP001, DEV-123"
                                className={`w-full px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-[#D4AF37] bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 ${errors.emp_id === 'Valid employee ID.' ? 'border-green-500 dark:border-green-400' : errors.emp_id ? 'border-red-500 dark:border-red-400' : 'border-gray-200 dark:border-gray-600'}`}
                            />
                            <div className={`text-[11px] sm:text-xs ${errors.emp_id === 'Valid employee ID.' ? 'text-[#D4AF37] dark:text-[#F5E6BE]' : 'text-red-600 dark:text-red-400'}`}>
                                {errors.emp_id}
                            </div>
                        </div>
                    )}
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Roles<span className="text-red-500">*</span>
                    </label>
                    <div className="mt-1.5 grid grid-cols-2 gap-2 sm:grid-cols-2" onBlur={() => handleBlur('roleIds', form.roleIds)}>
                        {availableRoles.map(role => (
                            <label key={role.id} className="flex items-center text-[12px] sm:text-[14px]">
                                <input
                                    type="checkbox"
                                    value={role.id}
                                    checked={form.roleIds.includes(role.id)}
                                    onChange={handleRoleChange}
                                    className="h-4 w-4 text-[#D4AF37] focus:ring-[#D4AF37] border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-800"
                                />
                                <span className="ml-2 block text-gray-900 dark:text-white truncate">{role.name}</span>
                            </label>
                        ))}
                    </div>
                    {errors.roleIds && <div className="text-xs text-red-600 dark:text-red-400 mt-1">{errors.roleIds}</div>}
                </div>

                <div className="flex flex-row sm:flex-row justify-between gap-2.5 sm:gap-3 pt-3 sm:pt-4 flex-nowrap">
                    <button
                        type="button"
                        onClick={onClose}
                        className="flex-1 sm:w-auto px-3 py-2 sm:px-4 sm:py-2 text-sm sm:text-base rounded-lg border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
                    >
                        Close
                    </button>
                    <button
                        type="submit"
                        disabled={isLoading || !isValid}
                        className={`flex-1 sm:w-auto px-3 py-2 sm:px-4 sm:py-2 text-sm sm:text-base rounded-lg text-white ${isLoading || !isValid
                            ? 'bg-gray-400 cursor-not-allowed'
                            : 'bg-[#D4AF37] hover:bg-[#BF9B63] dark:bg-[#D4AF37] dark:hover:bg-[#D4AF37]'
                            }`}
                    >
                        {isLoading ? 'Creating...' : 'Create User'}
                    </button>
                </div>
            </form>
        </Modal>
    );
}
