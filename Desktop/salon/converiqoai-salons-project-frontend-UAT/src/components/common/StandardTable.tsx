"use client";

import React, { useState } from "react";
import {
    Table,
    TableBody,
    TableCell,
    TableHeader,
    TableRow,
} from "../ui/table";
import { useTheme } from "@/context/ThemeContext";
import { getGlamourColors } from "@/utils/glamourTheme";
import Pagination from "../tables/Pagination";
import { Plus, Search, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export interface Column<T> {
    key: string;
    header: string;
    render?: (row: T, index: number) => React.ReactNode;
    sortable?: boolean;
    className?: string;
}

interface StandardTableProps<T> {
    data: T[];
    columns: Column<T>[];
    loading?: boolean;
    error?: string;
    totalItems: number;
    currentPage: number;
    pageSize: number;
    onPageChange: (page: number) => void;
    onPageSizeChange: (pageSize: number) => void;
    onSort?: (key: string, direction: 'asc' | 'desc') => void;
    onRowClick?: (row: T) => void;
    selectedIds?: string[];
    onSelectIds?: (ids: string[]) => void;
    getId?: (row: T) => string;
    emptyState?: {
        title?: string;
        description?: string;
        ctaLabel?: string;
        onCtaClick?: () => void;
    };
    label?: string;
}

export function StandardTable<T>({
    data,
    columns,
    loading = false,
    error,
    totalItems,
    currentPage,
    pageSize,
    onPageChange,
    onPageSizeChange,
    onSort,
    onRowClick,
    selectedIds = [],
    onSelectIds,
    getId = (row: any) => row.id || row._id || row.customer_id || '',
    emptyState,
    label = "records",
}: StandardTableProps<T>) {
    const { theme } = useTheme();
    const colors = getGlamourColors(theme);
    const [sortConfig, setSortConfig] = useState<{ key: string; direction: 'asc' | 'desc' } | null>(null);

    const handleSort = (key: string) => {
        if (!onSort) return;
        let direction: 'asc' | 'desc' = 'desc';
        if (sortConfig?.key === key && sortConfig.direction === 'desc') {
            direction = 'asc';
        }
        setSortConfig({ key, direction });
        onSort(key, direction);
    };

    const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!onSelectIds) return;
        if (e.target.checked) {
            onSelectIds(data.map(getId));
        } else {
            onSelectIds([]);
        }
    };

    const handleSelectOne = (id: string) => {
        if (!onSelectIds) return;
        if (selectedIds.includes(id)) {
            onSelectIds(selectedIds.filter(i => i !== id));
        } else {
            onSelectIds([...selectedIds, id]);
        }
    };

    if (error) {
        return (
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col items-center justify-center p-12 space-y-4 rounded-3xl border border-red-100 bg-red-50/50 dark:bg-red-900/10 dark:border-red-900/20"
            >
                <AlertCircle className="w-12 h-12 text-red-500" />
                <div className="text-center">
                    <h3 className="text-lg font-bold text-red-900 dark:text-red-400">Unable to load data</h3>
                    <p className="text-sm text-red-700/70 dark:text-red-500/70">{error}</p>
                </div>
                <button
                    onClick={() => window.location.reload()}
                    className="px-6 py-2 text-sm font-bold text-white bg-red-600 rounded-full hover:bg-red-700 transition-all active:scale-95 shadow-lg shadow-red-600/20"
                >
                    Retry
                </button>
            </motion.div>
        );
    }

    return (
        <div className="space-y-4">
            <div className="overflow-hidden rounded-3xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm">
                <div className="overflow-x-auto">
                    <Table>
                        <TableHeader className="bg-gray-50/50 dark:bg-gray-800/50 border-b border-gray-100 dark:border-gray-800">
                            <TableRow>
                                {onSelectIds && (
                                    <TableCell isHeader className="w-12 px-6 py-4 text-center">
                                        <input
                                            type="checkbox"
                                            className="w-4 h-4 rounded border-gray-300 text-brand-500 focus:ring-brand-500 dark:bg-gray-700 dark:border-gray-600 accent-brand-500"
                                            onChange={handleSelectAll}
                                            checked={data.length > 0 && selectedIds.length === data.length}
                                        />
                                    </TableCell>
                                )}
                                {columns.map((col) => (
                                    <TableCell
                                        key={col.key}
                                        isHeader
                                        className={`px-6 py-4 text-[11px] font-bold tracking-widest text-gray-400 dark:text-gray-500 uppercase ${col.sortable ? 'cursor-pointer hover:text-brand-600 dark:hover:text-brand-400' : ''} ${col.className || ''}`}
                                        onClick={() => col.sortable && handleSort(col.key)}
                                    >
                                        <div className="flex items-center gap-2">
                                            {col.header}
                                            {col.sortable && sortConfig?.key === col.key && (
                                                <span className="text-brand-500">
                                                    {sortConfig.direction === 'asc' ? '↑' : '↓'}
                                                </span>
                                            )}
                                        </div>
                                    </TableCell>
                                ))}
                            </TableRow>
                        </TableHeader>
                        <TableBody className="divide-y divide-gray-100 dark:divide-gray-800">
                            <AnimatePresence mode="wait">
                                {loading ? (
                                    Array.from({ length: pageSize }).map((_, i) => (
                                        <TableRow key={`skeleton-${i}`}>
                                            {onSelectIds && <TableCell className="px-6 py-4"><div className="w-4 h-4 bg-gray-100 dark:bg-gray-800 rounded animate-pulse m-auto" /></TableCell>}
                                            {columns.map((col) => (
                                                <TableCell key={`col-${col.key}`} className="px-6 py-4">
                                                    <div className="h-4 bg-gray-50 dark:bg-gray-800 rounded animate-pulse w-full opacity-50" />
                                                </TableCell>
                                            ))}
                                        </TableRow>
                                    ))
                                ) : data.length === 0 ? (
                                    <TableRow>
                                        <TableCell colSpan={columns.length + (onSelectIds ? 1 : 0)} className="px-6 py-20">
                                            <motion.div
                                                initial={{ opacity: 0, scale: 0.95 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                className="flex flex-col items-center justify-center space-y-5 text-center"
                                            >
                                                <div className="w-20 h-20 rounded-full bg-brand-50 dark:bg-brand-500/5 flex items-center justify-center text-brand-500">
                                                    <Search className="w-10 h-10" />
                                                </div>
                                                <div className="space-y-1">
                                                    <h3 className="text-xl font-heading font-bold text-gray-900 dark:text-white">
                                                        {emptyState?.title || `No ${label} found`}
                                                    </h3>
                                                    <p className="text-sm text-gray-500 dark:text-gray-400 max-w-sm mx-auto">
                                                        {emptyState?.description || `We couldn't find any ${label} matching your current search or filters.`}
                                                    </p>
                                                </div>
                                                {emptyState?.onCtaClick && (
                                                    <button
                                                        onClick={emptyState.onCtaClick}
                                                        className="inline-flex items-center gap-2 px-8 py-3 bg-brand-500 hover:bg-brand-600 text-white font-bold rounded-full shadow-xl shadow-brand-500/20 transition-all active:scale-95"
                                                    >
                                                        <Plus className="w-5 h-5" />
                                                        {emptyState.ctaLabel || `Create ${label}`}
                                                    </button>
                                                )}
                                            </motion.div>
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    data.map((row, idx) => (
                                        <motion.tr
                                            key={getId(row)}
                                            initial={{ opacity: 0, y: 5 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: idx * 0.03 }}
                                            className={`group hover:bg-brand-50/30 dark:hover:bg-brand-500/5 transition-colors cursor-pointer border-b border-gray-100 dark:border-gray-800 last:border-0 ${selectedIds.includes(getId(row)) ? 'bg-brand-50/50 dark:bg-brand-500/10' : ''}`}
                                            onClick={() => onRowClick?.(row)}
                                        >
                                            {onSelectIds && (
                                                <td className="w-12 px-6 py-4 text-center" onClick={(e: React.MouseEvent<HTMLTableCellElement>) => e.stopPropagation()}>
                                                    <input
                                                        type="checkbox"
                                                        className="w-4 h-4 rounded border-gray-300 text-brand-500 focus:ring-brand-500 dark:bg-gray-700 dark:border-gray-600 accent-brand-500"
                                                        checked={selectedIds.includes(getId(row))}
                                                        onChange={() => handleSelectOne(getId(row))}
                                                    />
                                                </td>
                                            )}
                                            {columns.map((col) => (
                                                <td key={col.key} className={`px-6 py-4 text-sm text-gray-600 dark:text-gray-300 ${col.className || ''}`}>
                                                    {col.render ? col.render(row, idx) : (row as any)[col.key]}
                                                </td>
                                            ))}
                                        </motion.tr>
                                    ))
                                )}
                            </AnimatePresence>
                        </TableBody>
                    </Table>
                </div>
                <div className="border-t border-gray-100 dark:border-gray-800 bg-gray-50/10 dark:bg-gray-800/20">
                    <Pagination
                        currentPage={currentPage}
                        pageSize={pageSize}
                        totalItems={totalItems}
                        onPageChange={onPageChange}
                        onPageSizeChange={onPageSizeChange}
                        label={label}
                    />
                </div>
            </div>
        </div>
    );
}

