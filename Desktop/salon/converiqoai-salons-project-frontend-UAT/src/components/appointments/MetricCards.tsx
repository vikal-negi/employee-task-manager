"use client";
import React from 'react';
import { FaCalendarCheck, FaCalendarTimes, FaCalendarPlus, FaChartLine, FaArrowUp, FaArrowDown } from 'react-icons/fa';
import { useTheme } from '@/context/ThemeContext';
import { getGlamourColors, GLAMOUR_COLORS } from '@/utils/glamourTheme';

interface MetricCardsProps {
    metrics: {
        total: number;
        confirmed: number;
        cancelled: number;
        role_name?: string;
        is_super_admin?: boolean;
    } | null;
}

const MetricCards: React.FC<MetricCardsProps> = ({ metrics }) => {
    const { theme } = useTheme();
    const colors = getGlamourColors(theme);

    const total = Number(metrics?.total ?? 0);
    const confirmed = Number(metrics?.confirmed ?? 0);
    const cancelled = Number(metrics?.cancelled ?? 0);
    const pending = Math.max(total - confirmed - cancelled, 0);
    const successRate = total ? Math.round((confirmed / total) * 100) : 0;
    const cancellationRate = total ? Math.round((cancelled / total) * 100) : 0;

    const cards = [
        {
            label: 'Total Bookings',
            value: total,
            icon: FaChartLine,
            color: 'text-brand-600 dark:text-brand-400',
            bg: 'bg-brand-50 dark:bg-brand-900/20',
            border: 'border-brand-100 dark:border-brand-800',
            trend: '+12%',
            trendUp: true
        },
        {
            label: 'Confirmed',
            value: confirmed,
            icon: FaCalendarCheck,
            color: 'text-green-600 dark:text-green-400',
            bg: 'bg-green-50 dark:bg-green-900/10',
            border: 'border-green-100 dark:border-green-800/50',
            trend: `${successRate}% rate`,
            trendUp: true
        },
        {
            label: 'Cancelled',
            value: cancelled,
            icon: FaCalendarTimes,
            color: 'text-red-600 dark:text-red-400',
            bg: 'bg-red-50 dark:bg-red-900/10',
            border: 'border-red-100 dark:border-red-800/50',
            trend: `${cancellationRate}% rate`,
            trendUp: false
        },
        {
            label: 'Pending Approval',
            value: pending,
            icon: FaCalendarPlus,
            color: 'text-blue-600 dark:text-blue-400',
            bg: 'bg-blue-50 dark:bg-blue-900/10',
            border: 'border-blue-100 dark:border-blue-800/50',
            trend: 'Action needed',
            trendUp: null
        },
    ];

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {cards.map((card, i) => {
                const Icon = card.icon;
                return (
                    <div key={i} className={`relative overflow-hidden bg-white dark:bg-gray-800 p-6 rounded-2xl border ${card.border} shadow-sm transition-all duration-300 hover:shadow-lg group transform hover:-translate-y-1`}>
                        <div className="flex items-start justify-between">
                            <div className="space-y-3">
                                <p className="text-xs font-bold text-gray-500/80 dark:text-gray-400 uppercase tracking-widest">{card.label}</p>
                                <div className="flex items-baseline space-x-2">
                                    <h4 className="text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">{card.value}</h4>
                                    {card.trendUp !== null && (
                                        <div className={`flex items-center text-[10px] font-bold ${card.trendUp ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'} bg-gray-50 dark:bg-gray-700/50 px-2 py-0.5 rounded-full`}>
                                            {card.trendUp ? <FaArrowUp className="mr-1 w-2 h-2" /> : <FaArrowDown className="mr-1 w-2 h-2" />}
                                            {card.trend}
                                        </div>
                                    )}
                                </div>
                            </div>
                            <div className={`p-4 rounded-2xl ${card.bg} ${card.color} transform group-hover:scale-110 group-hover:rotate-6 transition-all`}>
                                <Icon className="w-6 h-6" />
                            </div>
                        </div>
                        <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-current to-transparent opacity-10 group-hover:opacity-30 transition-opacity" style={{ color: GLAMOUR_COLORS.gold }}></div>
                    </div>
                );
            })}
        </div>
    );
};

export default MetricCards;
