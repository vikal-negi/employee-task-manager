import React from 'react';
import {
    Shield, Plus, Users, Crown, Headphones, Monitor, Settings, Route, Minus, Trash2, Edit
} from 'lucide-react';
import { Role, Permission, RoleRouteMapping } from '../types/user-management.types';
import { getRoleConfig } from './UserManagementHelpers';

interface RoleCardsProps {
    availableRoles: Role[];
    permissions: Permission[];
    listedRoleCounts: { [roleId: string]: number };
    roleRouteMappings: RoleRouteMapping[];
    openRoleModal: (role?: Role) => void;
    openAddRoutesModal: (role: Role) => void;
    openRemoveRoutesModal: (role: Role) => void;
    handleUpdateRoleRoutes: (roleId: string, routes: string[]) => void;
    setRoleDeleteConfirm: (confirm: { id: string; name: string; user_count: number } | null) => void;
    getPermissionDisplayName: (name: string) => string;
}

const RoleCards: React.FC<RoleCardsProps> = ({
    availableRoles,
    permissions,
    listedRoleCounts,
    roleRouteMappings,
    openRoleModal,
    openAddRoutesModal,
    openRemoveRoutesModal,
    handleUpdateRoleRoutes,
    setRoleDeleteConfirm,
    getPermissionDisplayName
}) => {
    return (
        <div className="space-y-8">
            {/* Header Section */}
            <div className="bg-gradient-to-r from-[#F5E6BE]/50 to-[#F5E6BE]/30 dark:from-gray-800 dark:to-gray-700 rounded-2xl p-6 border border-[#D4AF37]/20 dark:border-gray-600">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-[#F5E6BE] dark:bg-[#D4AF37]/30 rounded-xl">
                            <Shield className="w-8 h-8 text-[#D4AF37] dark:text-[#F5E6BE]" />
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Role Management</h2>
                            <p className="text-gray-600 dark:text-gray-300 mt-1">Organize and control user access with custom roles and permissions</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="text-right">
                            <div className="text-2xl font-bold text-gray-900 dark:text-white">{availableRoles.length}</div>
                            <div className="text-sm text-gray-600 dark:text-gray-400">Total Roles</div>
                        </div>
                        <button
                            onClick={() => openRoleModal()}
                            className="px-6 py-3 bg-gradient-to-r from-[#D4AF37] to-[#BF9B63] hover:from-[#BF9B63] hover:to-[#D4AF37] text-white rounded-xl font-medium transition-all duration-200 hover:shadow-lg hover:shadow-[#D4AF37]/25 hover:-translate-y-0.5 flex items-center gap-2"
                        >
                            <Plus className="w-5 h-5" />
                            Create Role
                        </button>
                    </div>
                </div>
            </div>

            {/* Role Statistics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                            <Crown className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                        </div>
                        <div>
                            <div className="text-2xl font-bold text-gray-900 dark:text-white">
                                {availableRoles.filter(role => /super.*admin|admin.*super/i.test(role.name)).length}
                            </div>
                            <div className="text-sm text-gray-600 dark:text-gray-400">Admin Roles</div>
                        </div>
                    </div>
                </div>

                <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-[#F5E6BE] dark:bg-[#D4AF37]/30 rounded-lg">
                            <Users className="w-6 h-6 text-[#D4AF37] dark:text-[#F5E6BE]" />
                        </div>
                        <div>
                            <div className="text-2xl font-bold text-gray-900 dark:text-white">
                                {availableRoles.filter(role => /hr|human.*resource/i.test(role.name)).length}
                            </div>
                            <div className="text-sm text-gray-600 dark:text-gray-400">HR Roles</div>
                        </div>
                    </div>
                </div>

                <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-orange-100 dark:bg-orange-900/30 rounded-lg">
                            <Headphones className="w-6 h-6 text-orange-600 dark:text-orange-400" />
                        </div>
                        <div>
                            <div className="text-2xl font-bold text-gray-900 dark:text-white">
                                {availableRoles.filter(role => /support|customer.*care/i.test(role.name)).length}
                            </div>
                            <div className="text-sm text-gray-600 dark:text-gray-400">Support Roles</div>
                        </div>
                    </div>
                </div>

                <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg">
                            <Monitor className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
                        </div>
                        <div>
                            <div className="text-2xl font-bold text-gray-900 dark:text-white">
                                {availableRoles.filter(role => /it|tech|developer/i.test(role.name)).length}
                            </div>
                            <div className="text-sm text-gray-600 dark:text-gray-400">Tech Roles</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Enhanced Role Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {availableRoles.map((role) => {
                    const config = getRoleConfig(role.name);
                    const RoleIcon = config?.icon || Shield;
                    const userCount = listedRoleCounts[role.id] ?? 0;
                    const isHighPrivilege = /super.*admin|admin.*super/i.test(role.name);
                    const isDuplicate = availableRoles.filter(r => r.name.toLowerCase() === role.name.toLowerCase()).length > 1;

                    return (
                        <div key={role.id} className={`bg-white dark:bg-gray-800 rounded-2xl shadow-lg border-2 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 group ${isHighPrivilege ? 'border-purple-200 dark:border-purple-700' :
                            isDuplicate ? 'border-[#D4AF37]/30 dark:border-[#BF9B63]' :
                                'border-gray-200 dark:border-gray-700 hover:border-[#D4AF37]/30 dark:hover:border-[#D4AF37]'
                            }`}>
                            {/* Card Header */}
                            <div className="p-6 pb-4">
                                <div className="flex items-start justify-between mb-4">
                                    <div className="flex items-center gap-3">
                                        <div className={`p-3 rounded-xl ${config?.color || 'bg-gray-100 dark:bg-gray-700'}`}>
                                            <RoleIcon className={`w-7 h-7 ${config?.color?.replace('bg-', 'text-').replace('-100', '-600') || 'text-gray-600 dark:text-gray-300'}`} />
                                        </div>
                                        <div className="flex-1">
                                            <div className="flex items-center gap-2">
                                                <h3 className="text-lg font-bold text-gray-900 dark:text-white group-hover:text-[#D4AF37] dark:group-hover:text-[#F5E6BE] transition-colors">
                                                    {role.name}
                                                </h3>
                                                {isHighPrivilege && (
                                                    <span className="px-2 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 text-xs font-medium rounded-full">
                                                        Admin
                                                    </span>
                                                )}
                                                {isDuplicate && (
                                                    <span className="px-2 py-1 bg-[#F5E6BE] dark:bg-[#D4AF37]/30 text-[#D4AF37] dark:text-[#F5E6BE] text-xs font-medium rounded-full">
                                                        Duplicate
                                                    </span>
                                                )}
                                            </div>
                                            <p className="text-sm text-gray-600 dark:text-gray-300 mt-1 line-clamp-2">
                                                {role.description || 'No description provided'}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className={`inline-flex items-center px-3 py-1.5 rounded-full text-sm font-semibold ${userCount > 0 ? 'bg-[#F5E6BE] dark:bg-[#D4AF37]/30 text-[#D4AF37] dark:text-[#F5E6BE]' :
                                            'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
                                            }`}>
                                            {userCount} user{userCount !== 1 ? 's' : ''}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Permissions Section */}
                            <div className="px-6 pb-4">
                                <div className="flex items-center justify-between mb-3">
                                    <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 flex items-center gap-2">
                                        <Settings className="w-4 h-4" />
                                        Permissions
                                    </h4>
                                    <span className="text-xs text-gray-500 dark:text-gray-400">
                                        {role.permissions.length} assigned
                                    </span>
                                </div>

                                <div className="space-y-3">
                                    {role.permissions.length > 0 ? (
                                        <div className="flex flex-wrap gap-2">
                                            {role.permissions.slice(0, 4).map((permId) => {
                                                const perm = permissions.find(p => p.id === permId);
                                                if (!perm) return null;

                                                return (
                                                    <span
                                                        key={permId}
                                                        title={`${perm.name}: ${perm.description}`}
                                                        className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-600 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors cursor-pointer"
                                                    >
                                                        {getPermissionDisplayName(perm.name)}
                                                    </span>
                                                );
                                            })}
                                            {role.permissions.length > 4 && (
                                                <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium bg-[#F5E6BE] dark:bg-[#D4AF37]/30 text-[#D4AF37] dark:text-[#F5E6BE]">
                                                    +{role.permissions.length - 4} more
                                                </span>
                                            )}
                                        </div>
                                    ) : (
                                        <div className="text-center py-4">
                                            <div className="text-gray-400 dark:text-gray-500 text-sm">
                                                No permissions assigned
                                            </div>
                                            <div className="text-xs text-gray-400 dark:text-gray-500 mt-1">
                                                Click Manage to add permissions
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="px-6 pb-6 pt-2">
                                <div className="flex gap-2">
                                    <button
                                        onClick={() => openRoleModal(role)}
                                        className="flex-1 px-4 py-2.5 rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-600 hover:border-gray-300 dark:hover:border-gray-500 transition-all duration-200 flex items-center justify-center gap-2 font-medium"
                                        title="Manage role details and permissions"
                                    >
                                        <Settings className="w-4 h-4" />
                                        Manage
                                    </button>
                                    <div className="relative group">
                                        <button
                                            onClick={() => {
                                                const roleRoutes = roleRouteMappings.filter(mapping => mapping.role_name === role.name);
                                                const routePaths = roleRoutes.map(mapping => mapping.route_path);
                                                handleUpdateRoleRoutes(role.id, routePaths);
                                            }}
                                            className="px-4 py-2.5 rounded-lg border border-green-200 dark:border-green-600 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300 hover:bg-green-100 dark:hover:bg-green-900/30 hover:border-green-300 dark:hover:border-green-500 transition-all duration-200 flex items-center justify-center"
                                            title="Manage role routes"
                                        >
                                            <Route className="w-4 h-4" />
                                        </button>

                                        {/* Route Management Dropdown */}
                                        <div className="absolute top-full left-0 mt-1 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-10">
                                            <div className="py-1">
                                                <button
                                                    onClick={() => openAddRoutesModal(role)}
                                                    className="w-full px-4 py-2 text-left text-sm text-gray-700 dark:text-gray-300 hover:bg-[#F5E6BE]/50 dark:hover:bg-[#D4AF37]/20 flex items-center gap-2"
                                                >
                                                    <Plus className="w-4 h-4 text-[#D4AF37] dark:text-[#F5E6BE]" />
                                                    Add Routes
                                                </button>
                                                <button
                                                    onClick={() => openRemoveRoutesModal(role)}
                                                    className="w-full px-4 py-2 text-left text-sm text-gray-700 dark:text-gray-300 hover:bg-red-50 dark:hover:bg-red-900/20 flex items-center gap-2"
                                                >
                                                    <Minus className="w-4 h-4 text-red-600 dark:text-red-400" />
                                                    Remove Routes
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => setRoleDeleteConfirm({ id: role.id, name: role.name, user_count: userCount })}
                                        className="px-4 py-2.5 rounded-lg text-gray-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all duration-200 flex items-center justify-center"
                                        title="Delete role"
                                        disabled={userCount > 0}
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                                {userCount > 0 && (
                                    <div className="mt-2 text-xs text-amber-600 dark:text-amber-400 text-center">
                                        Cannot delete role in use
                                    </div>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default RoleCards;
