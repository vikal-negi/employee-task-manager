import React from 'react';
import {
    Users, Edit, Trash2, Mail, Crown
} from 'lucide-react';
import { User, Role } from '../types/user-management.types';
import { getRoleConfig, Tooltip } from './UserManagementHelpers';
import Pagination from './pagination/Pagination';

interface UserTableProps {
    users: User[];
    availableRoles: Role[];
    selectedUsers: string[];
    realTimeStatus: { [userId: string]: 'online' | 'offline' | 'away' };
    statusCounts: { online: number; offline: number; away: number };
    isStatusPolling: boolean;
    currentUserId: string | null;
    onSelectUser: (userId: string) => void;
    onSelectAll: (checked: boolean) => void;
    onEditUser: (user: User) => void;
    onDeleteUser: (userId: string) => void;
    onResendEmail: (userId: string) => void;
    onBulkAction: (action: 'delete' | 'activate' | 'deactivate') => void;
    formatLastActivity: (date: string | null) => { text: string; color: string; icon: React.ComponentType<{ className?: string }> };
    getRealTimeStatusDisplay: (userId: string) => { text: string; color: string; bgColor: string; borderColor: string; icon: React.ComponentType<{ className?: string }>; dotColor: string; pulse: boolean };
    // Pagination Props
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
    onNext: () => void;
    onPrevious: () => void;
    onPageSizeChange: (size: number) => void;
    pageSize: number;
    totalItems: number;
    startIndex: number;
    endIndex: number;
}

const UserTable: React.FC<UserTableProps> = ({
    users,
    availableRoles,
    selectedUsers,
    realTimeStatus,
    statusCounts,
    isStatusPolling,
    currentUserId,
    onSelectUser,
    onSelectAll,
    onEditUser,
    onDeleteUser,
    onResendEmail,
    onBulkAction,
    formatLastActivity,
    getRealTimeStatusDisplay,
    currentPage,
    totalPages,
    onPageChange,
    onNext,
    onPrevious,
    onPageSizeChange,
    pageSize,
    totalItems,
    startIndex,
    endIndex,
}) => {
    // Slicing is handled by parent or here? 
    // If 'users' passed here is the FULL list, we slice here.
    // If 'users' is already paginated, we don't.
    // Based on usage in page.tsx as 'filteredUsers', it is the full list.
    // So we slice it here using the passed pagination props (which might track the slice indices).
    // Actually, page.tsx calculates startIndex/endIndex.

    // We use the slice from the props if users is full list
    const paginatedUsers = users.slice(startIndex, endIndex);

    return (
        <section className="bg-white dark:bg-gray-800 rounded-lg shadow-sm overflow-hidden border border-gray-200 dark:border-gray-700 mx-2 sm:mx-4">
            <div className="px-3 sm:px-4 lg:px-8 py-4 sm:py-6 border-b border-gray-200 dark:border-gray-700 flex flex-col gap-4">
                <div>
                    <h2 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                        <Users className="w-5 h-5 text-[#D4AF37] dark:text-[#F5E6BE]" />
                        Users ({totalItems})
                    </h2>
                    <p className="text-gray-500 dark:text-gray-400 mt-1 text-sm sm:text-base">View and manage user accounts and their access levels.</p>

                    {/* Real-time status summary */}
                    <div className="flex flex-wrap items-center gap-2 sm:gap-4 mt-2 text-xs sm:text-sm">
                        <div className="flex items-center gap-1">
                            <div className="w-2 h-2 bg-[#D4AF37] rounded-full"></div>
                            <span className="text-[#D4AF37] dark:text-[#F5E6BE]">
                                {statusCounts.online} Online
                                {currentUserId && (
                                    <span className="ml-1 text-[10px] sm:text-[11px] text-[#D4AF37] dark:text-[#F5E6BE] align-middle">(You)</span>
                                )}
                            </span>
                        </div>
                        <div className="flex items-center gap-1">
                            <div className="w-2 h-2 bg-[#D4AF37] rounded-full"></div>
                            <span className="text-[#D4AF37] dark:text-[#F5E6BE]">
                                {statusCounts.away} Away
                            </span>
                        </div>
                        <div className="flex items-center gap-1">
                            <div className="w-2 h-2 bg-gray-500 rounded-full"></div>
                            <span className="text-gray-600 dark:text-gray-400">
                                {statusCounts.offline} Offline
                            </span>
                        </div>
                        {isStatusPolling && (
                            <div className="flex items-center gap-1 text-[#D4AF37] dark:text-[#F5E6BE]">
                                <div className="w-2 h-2 bg-[#D4AF37] rounded-full animate-pulse"></div>
                                <span>Live</span>
                            </div>
                        )}
                    </div>
                </div>

                {/* Bulk Actions Bar */}
                {selectedUsers.length > 0 && (
                    <div className="flex flex-wrap items-center gap-2 sm:gap-4 px-3 sm:px-4 py-2 bg-[#F5E6BE]/30 dark:bg-[#D4AF37]/10 rounded-lg border border-[#D4AF37]/20 animate-in fade-in slide-in-from-top-2">
                        <span className="text-xs sm:text-sm font-medium text-[#D4AF37] dark:text-[#F5E6BE]">
                            {selectedUsers.length} selected
                        </span>
                        <div className="h-4 w-px bg-[#D4AF37]/30 hidden sm:block"></div>
                        <div className="flex items-center gap-2 flex-wrap">
                            <button
                                onClick={() => onBulkAction('delete')}
                                className="flex items-center gap-1.5 px-2 sm:px-3 py-1.5 text-xs sm:text-sm font-medium text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-md transition-colors"
                            >
                                <Trash2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                                Delete
                            </button>
                        </div>
                    </div>
                )}
            </div>

            <div className="overflow-x-auto">
                <div className="min-w-full inline-block align-middle">
                    <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                        <thead className="bg-gray-50 dark:bg-gray-700/50">
                            <tr>
                                <th scope="col" className="px-3 sm:px-4 lg:px-6 py-3 text-left w-10">
                                    <div className="flex items-center h-5">
                                        <input
                                            type="checkbox"
                                            className="h-4 w-4 rounded border-gray-300 text-[#D4AF37] focus:ring-[#D4AF37] bg-gray-100 dark:bg-gray-700 dark:border-gray-600 cursor-pointer"
                                            checked={selectedUsers.length > 0 && selectedUsers.length === paginatedUsers.length}
                                            onChange={(e) => onSelectAll(e.target.checked)}
                                        />
                                    </div>
                                </th>
                                <th scope="col" className="px-3 sm:px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                    User
                                </th>
                                <th scope="col" className="hidden sm:table-cell px-3 sm:px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                    Roles & Access
                                </th>
                                <th scope="col" className="hidden md:table-cell px-3 sm:px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                    Status
                                </th>
                                <th scope="col" className="hidden lg:table-cell px-3 sm:px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                    Last Activity
                                </th>
                                <th scope="col" className="relative px-3 sm:px-4 lg:px-6 py-3">
                                    <span className="sr-only">Actions</span>
                                </th>
                            </tr>
                        </thead>
                        <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                            {paginatedUsers.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className="px-6 py-12 text-center text-gray-500 dark:text-gray-400">
                                        <div className="flex flex-col items-center justify-center">
                                            <Users className="w-12 h-12 mb-4 text-gray-300 dark:text-gray-600" />
                                            <p className="text-lg font-medium text-gray-900 dark:text-white">No users found</p>
                                            <p className="text-sm">Try adjusting your search or filters</p>
                                        </div>
                                    </td>
                                </tr>
                            ) : (
                                paginatedUsers.map((user) => {
                                    const activity = formatLastActivity(user.lastLogin || null);
                                    const statusInfo = getRealTimeStatusDisplay(user.id);
                                    const ActivityIcon = activity.icon;
                                    const StatusIcon = statusInfo.icon;
                                    return (
                                        <tr
                                            key={user.id}
                                            className={`hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors duration-150 ${selectedUsers.includes(user.id) ? 'bg-[#F5E6BE]/10 dark:bg-[#D4AF37]/5' : ''}`}
                                        >
                                            <td className="px-3 sm:px-4 lg:px-6 py-4 whitespace-nowrap">
                                                <div className="flex items-center h-5">
                                                    <input
                                                        type="checkbox"
                                                        checked={selectedUsers.includes(user.id)}
                                                        onChange={() => onSelectUser(user.id)}
                                                        className="h-4 w-4 rounded border-gray-300 text-[#D4AF37] focus:ring-[#D4AF37] bg-gray-100 dark:bg-gray-700 dark:border-gray-600 cursor-pointer"
                                                    />
                                                </div>
                                            </td>
                                            <td className="px-3 sm:px-4 lg:px-6 py-4 whitespace-nowrap">
                                                <div className="flex items-center">
                                                    <div className="h-8 w-8 sm:h-10 sm:w-10 flex-shrink-0 relative">
                                                        <div className="h-8 w-8 sm:h-10 sm:w-10 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#BF9B63] flex items-center justify-center text-white font-medium text-xs sm:text-sm shadow-md">
                                                            {user.fullName.charAt(0).toUpperCase()}
                                                        </div>
                                                        <div className={`absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full border-2 border-white dark:border-gray-800 ${statusInfo.dotColor} ${statusInfo.pulse ? 'animate-pulse' : ''}`}></div>
                                                    </div>
                                                    <div className="ml-3 sm:ml-4">
                                                        <div className="text-sm font-medium text-gray-900 dark:text-white flex items-center gap-2">
                                                            {user.fullName}
                                                            {user.roleIds?.includes('super_admin') && (
                                                                <Crown className="w-3 h-3 text-[#D4AF37]" />
                                                            )}
                                                            {currentUserId === user.id && (
                                                                <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] sm:text-xs font-medium bg-[#F5E6BE] text-[#D4AF37] border border-[#D4AF37]/20">
                                                                    You
                                                                </span>
                                                            )}
                                                        </div>
                                                        <div className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 font-mono">
                                                            {user.email}
                                                        </div>
                                                        <div className="sm:hidden mt-1 flex flex-wrap gap-1">
                                                            {/* Mobile Roles View */}
                                                            {user.roleIds && user.roleIds.length > 0 ? (
                                                                user.roleIds.slice(0, 2).map((roleId) => {
                                                                    const role = availableRoles.find(r => r.id === roleId);
                                                                    const roleName = role ? role.name : roleId;
                                                                    return (
                                                                        <span key={roleId} className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300">
                                                                            {roleName}
                                                                        </span>
                                                                    );
                                                                })
                                                            ) : (
                                                                <span className="text-[10px] text-gray-400 italic">No roles</span>
                                                            )}
                                                            {user.roleIds && user.roleIds.length > 2 && (
                                                                <span className="text-[10px] text-gray-400">+{user.roleIds.length - 2}</span>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="hidden sm:table-cell px-3 sm:px-4 lg:px-6 py-4">
                                                <div className="flex flex-wrap gap-1.5">
                                                    {user.roleIds && user.roleIds.length > 0 ? (
                                                        user.roleIds.map((roleId) => {
                                                            const role = availableRoles.find(r => r.id === roleId);
                                                            const roleName = role ? role.name : roleId;
                                                            const config = getRoleConfig(roleName);
                                                            return (
                                                                <span
                                                                    key={roleId}
                                                                    className={`inline-flex items-center px-2 py-0.5 sm:px-2.5 sm:py-0.5 rounded-full text-xs font-medium border ${config.color} ${config.borderColor} shadow-sm`}
                                                                >
                                                                    {roleName}
                                                                </span>
                                                            );
                                                        })
                                                    ) : (
                                                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300">
                                                            No Roles
                                                        </span>
                                                    )}
                                                </div>
                                            </td>
                                            <td className="hidden md:table-cell px-3 sm:px-4 lg:px-6 py-4 whitespace-nowrap">
                                                <div className="flex flex-col gap-1">
                                                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium w-fit ${statusInfo.bgColor} ${statusInfo.color} border ${statusInfo.borderColor}`}>
                                                        <StatusIcon className="w-3 h-3 mr-1" />
                                                        {statusInfo.text}
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="hidden lg:table-cell px-3 sm:px-4 lg:px-6 py-4 whitespace-nowrap text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                                                <div className="flex items-center">
                                                    <ActivityIcon className={`w-3 h-3 sm:w-4 sm:h-4 mr-1.5 ${activity.color}`} />
                                                    <span className={activity.color}>{activity.text}</span>
                                                </div>
                                            </td>
                                            <td className="px-3 sm:px-4 lg:px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                                <div className="flex items-center justify-end gap-2">
                                                    <Tooltip text="Edit User">
                                                        <button
                                                            onClick={() => onEditUser(user)}
                                                            className="p-1 sm:p-1.5 text-gray-400 hover:text-[#D4AF37] dark:hover:text-[#F5E6BE] hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                                                        >
                                                            <Edit className="w-4 h-4" />
                                                        </button>
                                                    </Tooltip>
                                                    <Tooltip text="Delete User">
                                                        <button
                                                            onClick={() => onDeleteUser(user.id)}
                                                            className="p-1 sm:p-1.5 text-gray-400 hover:text-red-500 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/10 rounded-lg transition-colors"
                                                        >
                                                            <Trash2 className="w-4 h-4" />
                                                        </button>
                                                    </Tooltip>
                                                    <Tooltip text="Resend Email">
                                                        <button
                                                            onClick={() => onResendEmail(user.id)}
                                                            className="p-1 sm:p-1.5 text-gray-400 hover:text-blue-500 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/10 rounded-lg transition-colors"
                                                        >
                                                            <Mail className="w-4 h-4" />
                                                        </button>
                                                    </Tooltip>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={onPageChange}
                onNext={onNext}
                onPrevious={onPrevious}
                onPageSizeChange={onPageSizeChange}
                pageSize={pageSize}
                totalItems={totalItems}
                startIndex={startIndex}
                endIndex={endIndex}
            />
        </section>
    );
};

export default UserTable;
