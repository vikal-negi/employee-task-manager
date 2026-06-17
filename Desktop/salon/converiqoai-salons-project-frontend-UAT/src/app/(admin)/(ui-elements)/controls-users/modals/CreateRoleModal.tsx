import React, { useState, useEffect, useMemo, useCallback } from "react";
import { RefreshCw, Info } from "lucide-react";
import Modal from "../components/Modal";
import { Permission, FrontendRoute, Role } from "../types/user-management.types";
import { getPermissionDisplayName } from "../components/UserManagementHelpers";

interface CreateRoleModalProps {
    isOpen: boolean;
    onClose: () => void;
    onCreateRole: (roleData: {
        name: string;
        description: string;
        permissions: string[];
        route_paths: string[];
    }) => Promise<void>;
    isLoading: boolean;
    permissions: Permission[];
    frontendRoutes: FrontendRoute[];
    existingRoles: Role[];
}

export default function CreateRoleModal({
    isOpen,
    onClose,
    onCreateRole,
    isLoading,
    permissions,
    frontendRoutes,
    existingRoles,
}: CreateRoleModalProps) {
    // Form state
    const [form, setForm] = useState({
        name: "",
        description: "",
        permissions: [] as string[],
        route_paths: [] as string[],
    });

    // Validation states
    const [nameValidation, setNameValidation] = useState({ isValid: false, message: "" });
    const [descValidation, setDescValidation] = useState({ isValid: false, message: "" });
    const [permsValidation, setPermsValidation] = useState({ isValid: false, message: "" });

    // Derived helpers
    const existingRoleNames = useMemo(
        () => new Set(existingRoles.map((r) => (r.name || "").toLowerCase())),
        [existingRoles]
    );

    // Validation functions
    const validateRoleName = useCallback(
        (name: string) => {
            const trimmed = name.trim();
            if (!trimmed) return { isValid: false, message: "Role name is required" };
            if (trimmed.length < 3) return { isValid: false, message: "Role name must be at least 3 characters" };
            if (trimmed.length > 50) return { isValid: false, message: "Role name must not exceed 50 characters" };
            if (!/^[A-Za-z0-9 _-]+$/.test(trimmed))
                return { isValid: false, message: "Role name can only contain letters, numbers, spaces, dashes, and underscores" };
            if (existingRoleNames.has(trimmed.toLowerCase()))
                return { isValid: false, message: "Role name already exists" };
            return { isValid: true, message: "Role name is valid" };
        },
        [existingRoleNames]
    );

    const validateDescription = (description: string) => {
        const trimmed = description.trim();
        if (!trimmed) return { isValid: false, message: "Description is required" };
        if (trimmed.length < 10) return { isValid: false, message: "Description must be at least 10 characters" };
        if (trimmed.length > 200) return { isValid: false, message: "Description must not exceed 200 characters" };
        if (/<[^>]*>/g.test(trimmed)) return { isValid: false, message: "Description cannot contain HTML or script tags" };
        return { isValid: true, message: "Description is valid" };
    };

    const validatePermissions = useCallback(
        (permissionNames: string[]) => {
            if (!permissionNames || permissionNames.length === 0)
                return { isValid: false, message: "At least one permission must be selected" };
            const invalidPerms = permissionNames.filter((n) => !permissions.some((p) => p.name === n));
            if (invalidPerms.length > 0) return { isValid: false, message: `Invalid permissions: ${invalidPerms.join(", ")}` };
            return { isValid: true, message: "Permissions are valid" };
        },
        [permissions]
    );

    // Update validation states when form changes
    useEffect(() => {
        setNameValidation(validateRoleName(form.name));
    }, [form.name, validateRoleName]);

    useEffect(() => {
        setDescValidation(validateDescription(form.description));
    }, [form.description]);

    useEffect(() => {
        setPermsValidation(validatePermissions(form.permissions));
    }, [form.permissions, validatePermissions]);

    // Form-level validation
    const isFormValid = nameValidation.isValid && descValidation.isValid && permsValidation.isValid;

    // Check for system:admin special case
    const hasSystemAdmin = form.permissions.includes("system:admin");
    const hasOtherPerms = form.permissions.some((p) => p !== "system:admin");
    const showSystemAdminWarning = hasSystemAdmin && hasOtherPerms;

    // Reset form when modal closes
    useEffect(() => {
        if (!isOpen) {
            setForm({ name: "", description: "", permissions: [], route_paths: [] });
            setNameValidation({ isValid: false, message: "" });
            setDescValidation({ isValid: false, message: "" });
            setPermsValidation({ isValid: false, message: "" });
        }
    }, [isOpen]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (isLoading || !isFormValid) return;
        await onCreateRole(form);
    };

    const handleClose = () => {
        setForm({ name: "", description: "", permissions: [], route_paths: [] });
        onClose();
    };

    return (
        <Modal isOpen={isOpen} onClose={handleClose} title="Create New Role">
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-1">Create New Role</h2>
                    <p className="text-gray-500 dark:text-gray-300 mb-4">Add a new role with permissions.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Role Name */}
                    <div>
                        <label
                            className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                            title="Enter a unique name for this role (e.g., IT Admin, HR Manager)"
                        >
                            Role Name
                        </label>
                        <div className="relative">
                            <input
                                type="text"
                                value={form.name}
                                onChange={(e) => {
                                    const value = e.target.value;
                                    const formatted = value.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase());
                                    setForm({ ...form, name: formatted });
                                }}
                                required
                                title="Enter a unique name for this role (e.g., IT Admin, HR Manager)."
                                placeholder="e.g., IT Admin, HR Manager"
                                className={`w-full px-3 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-[#D4AF37] bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 ${form.name.trim().length === 0
                                        ? "border-gray-200 dark:border-gray-600"
                                        : nameValidation.isValid
                                            ? "border-green-500 dark:border-green-400"
                                            : "border-red-500 dark:border-red-400"
                                    }`}
                            />
                        </div>
                        <p
                            className={`mt-1 text-xs ${form.name.trim().length === 0
                                    ? "text-gray-500 dark:text-gray-400"
                                    : nameValidation.isValid
                                        ? "text-[#D4AF37] dark:text-[#F5E6BE]"
                                        : "text-red-600 dark:text-red-400"
                                }`}
                        >
                            {form.name.trim().length === 0
                                ? "Name must be unique and at least 3 characters. Example: IT Admin"
                                : nameValidation.message}
                        </p>
                    </div>

                    {/* Description */}
                    <div>
                        <label
                            className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                            title="Describe this role's purpose (e.g., Responsible for HR operations)"
                        >
                            Description
                        </label>
                        <div className="relative">
                            <textarea
                                value={form.description}
                                onChange={(e) => {
                                    const value = e.target.value;
                                    const formatted = value.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase());
                                    setForm({ ...form, description: formatted });
                                }}
                                required
                                title="Describe this role's purpose (e.g., Responsible for HR operations)."
                                rows={3}
                                placeholder="e.g., Responsible for HR operations"
                                className={`w-full px-3 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-[#D4AF37] bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 resize-none ${form.description.trim().length === 0
                                        ? "border-gray-200 dark:border-gray-600"
                                        : descValidation.isValid
                                            ? "border-green-500 dark:border-green-400"
                                            : "border-red-500 dark:border-red-400"
                                    }`}
                            />
                        </div>
                        <p
                            className={`mt-1 text-xs ${form.description.trim().length === 0
                                    ? "text-gray-500 dark:text-gray-400"
                                    : descValidation.isValid
                                        ? "text-[#D4AF37] dark:text-[#F5E6BE]"
                                        : "text-red-600 dark:text-red-400"
                                }`}
                        >
                            {form.description.trim().length === 0
                                ? "Provide a description of at least 10 characters."
                                : descValidation.message}
                        </p>
                    </div>
                </div>

                {/* Permissions */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Permissions</label>
                    <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <div className="col-span-full flex items-center gap-2 mb-2">
                            <button
                                type="button"
                                onClick={() =>
                                    setForm((f) => ({
                                        ...f,
                                        permissions: Array.from(new Set([...(f.permissions || []), ...permissions.map((p) => p.name)])),
                                    }))
                                }
                                className="text-xs px-3 py-1 rounded border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 dark:bg-white dark:text-gray-900 dark:border-gray-300 dark:hover:bg-gray-100 transition-colors"
                            >
                                Select All
                            </button>
                            <button
                                type="button"
                                onClick={() => setForm((f) => ({ ...f, permissions: [] }))}
                                className="text-xs px-3 py-1 rounded border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 dark:bg-white dark:text-gray-900 dark:border-gray-300 dark:hover:bg-gray-100 transition-colors"
                            >
                                Deselect All
                            </button>
                            <span className="text-xs text-gray-500 dark:text-gray-400">
                                {form.permissions.length} of {permissions.length} selected
                            </span>
                        </div>
                        {permissions.map((permission, idx) => (
                            <div key={permission.id ?? `perm-idx-${idx}`} className="flex items-center">
                                <input
                                    type="checkbox"
                                    id={`create-perm-${permission.id ?? `perm-idx-${idx}`}`}
                                    checked={(form.permissions ?? []).includes(permission.name)}
                                    onChange={(e) => {
                                        if (e.target.checked) {
                                            setForm({ ...form, permissions: [...form.permissions, permission.name] });
                                        } else {
                                            setForm({
                                                ...form,
                                                permissions: form.permissions.filter((p) => p !== permission.name),
                                            });
                                        }
                                    }}
                                    className="h-4 w-4 text-[#D4AF37] focus:ring-[#D4AF37] border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 rounded"
                                />
                                <label
                                    htmlFor={`create-perm-${permission.id ?? `perm-idx-${idx}`}`}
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
                    {!permsValidation.isValid && form.permissions.length > 0 && (
                        <p className="mt-1 text-xs text-red-600 dark:text-red-400">{permsValidation.message}</p>
                    )}

                    {/* System Admin Warning */}
                    {showSystemAdminWarning && (
                        <div className="mt-3 p-3 bg-yellow-50 dark:bg-yellow-900/20 border border-[#D4AF37]/30 dark:border-[#BF9B63] rounded-lg">
                            <div className="flex items-start gap-2">
                                <Info className="w-4 h-4 text-[#D4AF37] dark:text-[#F5E6BE] mt-0.5 flex-shrink-0" />
                                <div className="text-sm text-yellow-800 dark:text-yellow-200">
                                    <p className="font-medium">System Admin Selected</p>
                                    <p>
                                        You have selected both &apos;system:admin&apos; and other permissions. The &apos;system:admin&apos;
                                        permission typically grants full access, making other permissions redundant.
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Route Selection */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Routes</label>
                    <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <div className="col-span-full flex items-center gap-2 mb-2">
                            <button
                                type="button"
                                onClick={() =>
                                    setForm((f) => ({
                                        ...f,
                                        route_paths: Array.from(new Set([...(f.route_paths || []), ...frontendRoutes.map((r) => r.path)])),
                                    }))
                                }
                                className="text-xs px-3 py-1 rounded border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 dark:bg-white dark:text-gray-900 dark:border-gray-300 dark:hover:bg-gray-100 transition-colors"
                            >
                                Select All Routes
                            </button>
                            <button
                                type="button"
                                onClick={() => setForm((f) => ({ ...f, route_paths: [] }))}
                                className="text-xs px-3 py-1 rounded border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 dark:bg-white dark:text-gray-900 dark:border-gray-300 dark:hover:bg-gray-100 transition-colors"
                            >
                                Deselect All Routes
                            </button>
                            <span className="text-xs text-gray-500 dark:text-gray-400">
                                {form.route_paths.length} of {frontendRoutes.length} selected
                            </span>
                        </div>
                        {frontendRoutes.map((route) => (
                            <div key={route.id} className="flex items-center">
                                <input
                                    type="checkbox"
                                    id={`create-route-${route.id}`}
                                    checked={(form.route_paths ?? []).includes(route.path)}
                                    onChange={(e) => {
                                        if (e.target.checked) {
                                            setForm({ ...form, route_paths: [...form.route_paths, route.path] });
                                        } else {
                                            setForm({
                                                ...form,
                                                route_paths: form.route_paths.filter((p) => p !== route.path),
                                            });
                                        }
                                    }}
                                    className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 rounded"
                                />
                                <label htmlFor={`create-route-${route.id}`} className="ml-2 block text-sm text-gray-900 dark:text-gray-100">
                                    <span className="font-medium">
                                        {route.route_name.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())}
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
                        Close
                    </button>
                    <button
                        type="submit"
                        disabled={!isFormValid || isLoading}
                        className={`w-full sm:w-auto px-4 py-2 rounded-lg text-white flex items-center gap-2 justify-center transition-colors ${!isFormValid || isLoading ? "bg-gray-400 cursor-not-allowed" : "bg-[#D4AF37] hover:bg-[#BF9B63]"
                            }`}
                    >
                        {isLoading ? (
                            <>
                                <RefreshCw className="w-4 h-4 animate-spin" />
                                Creating...
                            </>
                        ) : (
                            "Create Role"
                        )}
                    </button>
                </div>
            </form>
        </Modal>
    );
}
