import React, { useState, useEffect } from "react";
import { Settings } from "lucide-react";
import Modal from "../components/Modal";
import { User, Role } from "../types/user-management.types";
import { getPermissionDisplayName } from "../components/UserManagementHelpers";
import {
    validateFullName,
    validateEmailField,
    validateMobileNumber,
    validateEmployeeId
} from "../utils/validation";

interface EditUserModalProps {
    isOpen: boolean;
    onClose: () => void;
    user: User | null;
    onUpdateUser: (userId: string, data: any) => Promise<void>;
    isLoading: boolean;
    availableRoles: Role[];
}

export default function EditUserModal({
    isOpen,
    onClose,
    user,
    onUpdateUser,
    isLoading,
    availableRoles
}: EditUserModalProps) {
    const [form, setForm] = useState({
        fullName: "",
        email: "",
        mobile: "",
        loginFlag: "employee",
        emp_id: "",
        roleIds: [] as string[],
    });

    const [errors, setErrors] = useState({
        fullName: "",
        email: "",
        mobile: "",
        roleIds: "",
        emp_id: "",
    });

    useEffect(() => {
        if (user && isOpen) {
            // Ensure roleIds is always an array
            const roleIds = Array.isArray(user.roleIds) ? user.roleIds : [];
            setForm({
                fullName: user.fullName || "",
                email: user.email || "",
                mobile: user.mobile || "",
                loginFlag: user.loginFlag || "employee",
                emp_id: user.emp_id || "",
                roleIds: roleIds,
            });
            setErrors({
                fullName: "",
                email: "",
                mobile: "",
                roleIds: "",
                emp_id: "",
            });
        }
    }, [user, isOpen]);

    const handleRoleChange = (e: React.ChangeEvent<HTMLInputElement>, roleId: string) => {
        const isChecked = e.target.checked;
        setForm(prev => {
            const newRoleIds = isChecked
                ? [...prev.roleIds, roleId]
                : prev.roleIds.filter(id => id !== roleId);

            return { ...prev, roleIds: newRoleIds };
        });
    };

    const validate = () => {
        const newErrors = {
            fullName: validateFullName(form.fullName),
            email: validateEmailField(form.email),
            mobile: validateMobileNumber(form.mobile),
            emp_id: form.loginFlag === 'employee' ? validateEmployeeId(form.emp_id, form.loginFlag) : '',
            roleIds: form.roleIds.length === 0 ? 'Select at least one role' : ''
        };

        // Note: The validation functions return "Valid ..." messages on success. 
        // We need to check if they contain error messages or valid statuses.
        // However, looking at utils, they return "Valid name." etc on success.
        // So we assume any return value starting with "Valid" is success, otherwise error.

        // Actually, let's just stick to the text displayed in the input helpers for now,
        // but typically we want empty string for no error.
        // The previous implementation used the return text as the error/helper text.

        // Let's refine for boolean check:
        const isFullNameValid = newErrors.fullName === 'Valid name.';
        const isEmailValid = newErrors.email === 'Email address is valid.';
        const isMobileValid = newErrors.mobile === 'Valid mobile number.';
        const isEmpIdValid = form.loginFlag !== 'employee' || newErrors.emp_id === 'Valid employee ID.';
        const isRolesValid = !newErrors.roleIds;

        setErrors(newErrors);

        return isFullNameValid && isEmailValid && isMobileValid && isEmpIdValid && isRolesValid;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (isLoading) return;
        if (validate()) {
            if (!user || !user.id) return;
            await onUpdateUser(user.id, form);
        }
    };

    // Helper to add unique role ID (unused because we map over availableRoles)
    // function addUniqueRoleId(arr: string[], id: string) { return arr.includes(id) ? arr : [...arr, id]; }

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Edit User">
            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Full Name</label>
                        <input
                            type="text"
                            value={form.fullName}
                            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                            required
                            className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                        />
                        {errors.fullName && errors.fullName !== 'Valid name.' && (
                            <div className="text-xs text-red-600 mt-1">{errors.fullName}</div>
                        )}
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email</label>
                        <input
                            type="email"
                            value={form.email}
                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                            required
                            className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                        />
                        {errors.email && errors.email !== 'Email address is valid.' && (
                            <div className="text-xs text-red-600 mt-1">{errors.email}</div>
                        )}
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Mobile</label>
                        <input
                            type="text"
                            value={form.mobile}
                            onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                            required
                            className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                        />
                        {errors.mobile && errors.mobile !== 'Valid mobile number.' && (
                            <div className="text-xs text-red-600 mt-1">{errors.mobile}</div>
                        )}
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Login Type</label>
                        <select
                            value={form.loginFlag}
                            onChange={(e) => setForm({ ...form, loginFlag: e.target.value })}
                            className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                        >
                            <option value="employee">Employee</option>
                            <option value="users">Users</option>
                        </select>
                    </div>
                </div>

                {form.loginFlag === 'employee' && (
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Employee ID<span className="text-red-500">*</span></label>
                        <input
                            type="text"
                            value={form.emp_id}
                            onChange={(e) => setForm({ ...form, emp_id: e.target.value })}
                            placeholder="e.g., EMP001, DEV-123"
                            className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                        />
                        {errors.emp_id && errors.emp_id !== 'Valid employee ID.' && (
                            <div className="text-xs text-red-600 mt-1">{errors.emp_id}</div>
                        )}
                    </div>
                )}

                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Roles</label>
                    <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {availableRoles.map((role) => (
                            <div key={role.id} className="flex items-center">
                                <input
                                    type="checkbox"
                                    id={`edit-role-${role.id}`}
                                    checked={form.roleIds.includes(role.id)}
                                    onChange={(e) => handleRoleChange(e, role.id)}
                                    className="h-4 w-4 text-[#D4AF37] focus:ring-[#D4AF37] border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700"
                                />
                                <label htmlFor={`edit-role-${role.id}`} className="ml-2 block text-sm text-gray-900 dark:text-white">
                                    {role.name}
                                </label>
                            </div>
                        ))}
                    </div>
                    {errors.roleIds && <div className="text-xs text-red-600 mt-1">{errors.roleIds}</div>}
                </div>

                {/* Effective Permissions Section */}
                {user && (
                    <div className="mt-6">
                        <h4 className="text-base font-semibold text-gray-800 dark:text-white mb-2 flex items-center gap-2">
                            <Settings className="w-4 h-4 text-[#D4AF37]" />
                            Effective Permissions
                        </h4>
                        <div className="flex flex-wrap gap-2">
                            {(() => {
                                // Aggregate permissions from all assigned roles (using current form state for roles)
                                const userRoles = availableRoles.filter(r => form.roleIds.includes(r.id));
                                const permIds = Array.from(new Set(userRoles.flatMap(r => r.permissions)));

                                if (permIds.length === 0) {
                                    return <span className="text-sm text-gray-500 italic">No permissions assigned via roles</span>;
                                }
                                return permIds.map(pid => {
                                    return (
                                        <span
                                            key={pid}
                                            className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 border border-blue-100 dark:border-blue-800"
                                            title={pid}
                                        >
                                            {getPermissionDisplayName(pid)}
                                        </span>
                                    );
                                });
                            })()}
                        </div>
                    </div>
                )}

                <div className="flex justify-end gap-3 pt-4">
                    <button
                        type="button"
                        onClick={onClose}
                        className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        disabled={isLoading}
                        className={`px-4 py-2 text-sm font-medium text-white rounded-lg ${isLoading
                                ? 'bg-gray-400 cursor-not-allowed'
                                : 'bg-[#D4AF37] hover:bg-[#BF9B63]'
                            }`}
                    >
                        {isLoading ? 'Saving...' : 'Save Changes'}
                    </button>
                </div>
            </form>
        </Modal>
    );
}
