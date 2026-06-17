import React, { useState, useEffect } from "react";
import { Edit } from "lucide-react";
import Modal from "../components/Modal";
import { Permission, Role } from "../types/user-management.types";
import { getPermissionDisplayName } from "../components/UserManagementHelpers";

interface EditRoleModalProps {
    isOpen: boolean;
    onClose: () => void;
    role: Role | null;
    onUpdateRole: (roleId: string, roleData: { name: string; description: string; permissions: string[] }) => Promise<void>;
    isLoading: boolean;
    permissions: Permission[];
}

export default function EditRoleModal({
    isOpen,
    onClose,
    role,
    onUpdateRole,
    isLoading,
    permissions,
}: EditRoleModalProps) {
    // Form state
    const [form, setForm] = useState({
        name: "",
        description: "",
        permissions: [] as string[],
    });

    // Initialize form when role changes
    useEffect(() => {
        if (role && isOpen) {
            // Get permission names from permission IDs
            const permissionNames = role.permissions
                .map((permId) => {
                    const perm = permissions.find((p) => p.id === permId);
                    return perm ? perm.name : null;
                })
                .filter((name): name is string => name !== null);

            setForm({
                name: role.name || "",
                description: role.description || "",
                permissions: permissionNames,
            });
        }
    }, [role, isOpen, permissions]);

    // Reset form when modal closes
    useEffect(() => {
        if (!isOpen) {
            setForm({ name: "", description: "", permissions: [] });
        }
    }, [isOpen]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (isLoading || !role) return;
        await onUpdateRole(role.id, form);
    };

    const handleClose = () => {
        setForm({ name: "", description: "", permissions: [] });
        onClose();
    };

    const handlePermissionChange = (permissionName: string, checked: boolean) => {
        if (checked) {
            setForm((f) => ({ ...f, permissions: [...f.permissions, permissionName] }));
        } else {
            setForm((f) => ({
                ...f,
                permissions: f.permissions.filter((p) => p !== permissionName),
            }));
        }
    };

    return (
        <Modal isOpen={isOpen} onClose={handleClose} title="Edit Role">
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-1">Edit Role</h2>
                    <p className="text-gray-500 dark:text-gray-300 mb-4">Update role information and permissions.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Role Name */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Role Name</label>
                        <input
                            type="text"
                            value={form.name}
                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                            required
                            placeholder="e.g., IT Admin, HR Manager"
                            className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                        />
                    </div>

                    {/* Description */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Description</label>
                        <textarea
                            value={form.description}
                            onChange={(e) => setForm({ ...form, description: e.target.value })}
                            required
                            rows={3}
                            placeholder="e.g., Responsible for HR operations"
                            className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] resize-none"
                        />
                    </div>
                </div>

                {/* Permissions */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Permissions</label>
                    <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {permissions.map((permission, idx) => (
                            <div key={permission.id ?? `perm-idx-${idx}`} className="flex items-center">
                                <input
                                    type="checkbox"
                                    id={`edit-role-perm-${permission.id ?? `perm-idx-${idx}`}`}
                                    checked={(form.permissions ?? []).includes(permission.name)}
                                    onChange={(e) => handlePermissionChange(permission.name, e.target.checked)}
                                    className="h-4 w-4 text-[#D4AF37] focus:ring-[#D4AF37] border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 rounded"
                                />
                                <label
                                    htmlFor={`edit-role-perm-${permission.id ?? `perm-idx-${idx}`}`}
                                    className="ml-2 block text-sm text-gray-900 dark:text-gray-100"
                                >
                                    <span className="font-medium">{getPermissionDisplayName(permission.name)}</span>
                                    <span className="block text-xs text-gray-500 dark:text-gray-400">
                                        {permission.description || `${permission.name} permission`}
                                    </span>
                                </label>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row justify-end gap-3 pt-4">
                    <button
                        type="button"
                        onClick={handleClose}
                        className="w-full sm:w-auto px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        disabled={isLoading}
                        className={`w-full sm:w-auto px-4 py-2 rounded-lg text-white flex items-center gap-2 justify-center ${isLoading ? "bg-gray-400 cursor-not-allowed" : "bg-[#D4AF37] hover:bg-[#BF9B63]"
                            }`}
                    >
                        <Edit className="w-4 h-4" />
                        {isLoading ? "Updating..." : "Update Role"}
                    </button>
                </div>
            </form>
        </Modal>
    );
}
