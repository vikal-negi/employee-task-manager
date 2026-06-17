"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import PageHeader from "@/components/common/PageHeader";
import { FaLayerGroup, FaCut, FaTags, FaPlus, FaArrowRight, FaBoxOpen } from "react-icons/fa";
import { useTheme } from "@/context/ThemeContext";
import { BACKEND_URL, getAuthHeaders } from "@/utils/api";

export default function ServicesOverviewPage() {
    const { theme } = useTheme();

    // Real stats from backend
    const [serviceCount, setServiceCount] = useState<string>("—");
    const [categoryCount, setCategoryCount] = useState<string>("—");
    const [ruleCount, setRuleCount] = useState<string>("—");

    useEffect(() => {
        const fetchStats = async () => {
            try {
                // Fetch services list for counts
                const servicesRes = await fetch(`${BACKEND_URL}/appointment/admin/services`, {
                    headers: getAuthHeaders(),
                });
                if (servicesRes.ok) {
                    const servicesData = await servicesRes.json();
                    const services = Array.isArray(servicesData) ? servicesData : (servicesData.services || []);
                    setServiceCount(String(services.length));

                    // Derive unique categories from services
                    const categories = new Set(
                        services
                            .map((s: { category?: string; role_name?: string }) => s.category || s.role_name)
                            .filter(Boolean)
                    );
                    setCategoryCount(String(categories.size || 0));
                }
            } catch (err) {
                console.warn("Failed to fetch services stats:", err);
            }

            try {
                // Fetch pricing rules count
                const rulesRes = await fetch(`${BACKEND_URL}/appointment/admin/pricing-rules`, {
                    headers: getAuthHeaders(),
                });
                if (rulesRes.ok) {
                    const rulesData = await rulesRes.json();
                    const rules = Array.isArray(rulesData) ? rulesData : (rulesData.rules || []);
                    setRuleCount(String(rules.length));
                }
            } catch {
                // Pricing rules endpoint might not exist — keep dash
            }
        };
        fetchStats();
    }, []);

    const cards = [
        {
            title: "Service Master",
            description: "Manage your complete service menu, pricing, and durations.",
            icon: <FaCut className="w-8 h-8 text-brand-600" />,
            href: "/services/service-master",
            color: "border-brand-100 bg-brand-50/30 hover:bg-brand-50 shadow-[0_20px_60px_-30px_rgba(201,169,98,0.15)]",
            darkColor: "dark:border-brand-900/30 dark:bg-brand-900/10 dark:hover:bg-brand-900/20",
            action: "Manage Services"
        },
        {
            title: "Service Categories",
            description: "Organize services into hierarchies (e.g., Hair > Coloring).",
            icon: <FaLayerGroup className="w-8 h-8 text-secondary-600" />,
            href: "/services/service-categories",
            color: "border-secondary-100 bg-secondary-50/30 hover:bg-secondary-50 shadow-[0_20px_60px_-30px_rgba(139,115,85,0.15)]",
            darkColor: "dark:border-secondary-900/30 dark:bg-secondary-900/10 dark:hover:bg-secondary-900/20",
            action: "Manage Categories"
        },
        {
            title: "Pricing Rules",
            description: "Configure taxes, dynamic pricing, and currency settings.",
            icon: <FaTags className="w-8 h-8 text-brand-500" />,
            href: "/services/pricing-rules",
            color: "border-brand-100 bg-white/50 hover:bg-brand-50 shadow-[0_20px_60px_-30px_rgba(201,169,98,0.15)]",
            darkColor: "dark:border-brand-900/30 dark:bg-brand-900/10 dark:hover:bg-brand-900/20",
            action: "Configure Rules"
        }
    ];

    const stats = [
        { label: "Total Services", value: serviceCount, icon: <FaCut className="w-7 h-7" />, color: "text-brand-600 bg-brand-100 dark:bg-brand-900/30 dark:text-brand-400" },
        { label: "Categories", value: categoryCount, icon: <FaLayerGroup className="w-7 h-7" />, color: "text-secondary-600 bg-secondary-100 dark:bg-secondary-900/30 dark:text-secondary-400" },
        { label: "Active Rules", value: ruleCount, icon: <FaTags className="w-7 h-7" />, color: "text-brand-500 bg-brand-50 dark:bg-brand-900/30 dark:text-brand-300" },
    ];

    return (
        <div className="pb-20 space-y-8 px-4 sm:px-0">
            <PageHeader
                title="Services Overview"
                description="Central hub for managing your salon's service menu, pricing, and categorization."
                breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
            />

            {/* Stats Section */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {stats.map((stat, idx) => (
                    <div key={idx} className="bg-white dark:bg-gray-800 rounded-[28px] p-8 shadow-sm border border-brand-50/50 dark:border-gray-700 flex items-center justify-between transition-all hover:shadow-md">
                        <div>
                            <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-gray-500 dark:text-gray-400">{stat.label}</p>
                            <h3 className="text-4xl font-bold font-heading text-gray-900 dark:text-white mt-2">{stat.value}</h3>
                        </div>
                        <div className={`p-5 rounded-2xl ${stat.color}`}>
                            {stat.icon}
                        </div>
                    </div>
                ))}
            </div>

            {/* Navigation Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {cards.map((card, idx) => (
                    <Link
                        key={idx}
                        href={card.href}
                        className={`group relative overflow-hidden rounded-[32px] border p-8 transition-all duration-300 hover:shadow-xl ${card.color} ${card.darkColor} bg-white dark:bg-gray-800`}
                    >
                        <div className="relative z-10 flex flex-col h-full">
                            <div className="mb-8 inline-flex p-4 rounded-2xl bg-white dark:bg-gray-700 shadow-sm border border-brand-50 dark:border-gray-600 w-fit group-hover:scale-110 transition-transform duration-300">
                                {card.icon}
                            </div>

                            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3 font-heading">
                                {card.title}
                            </h3>
                            <p className="text-gray-500 dark:text-gray-400 mb-8 flex-grow leading-relaxed font-medium">
                                {card.description}
                            </p>

                            <div className="flex items-center text-xs font-bold uppercase tracking-widest text-brand-600 dark:text-white group-hover:translate-x-2 transition-transform mt-auto">
                                <span>{card.action}</span>
                                <FaArrowRight className="ml-3 w-3.5 h-3.5" />
                            </div>
                        </div>

                        {/* Decorative background shape */}
                        <div className="absolute -right-8 -bottom-8 w-32 h-32 rounded-full bg-brand-200/20 dark:bg-brand-500/5 blur-3xl transition-transform group-hover:scale-150" />
                    </Link>
                ))}
            </div>

            {/* Quick Tips Section */}
            <div className="rounded-[40px] bg-gradient-to-br from-gray-900 via-gray-900 to-brand-900 p-10 md:p-14 text-white shadow-2xl overflow-hidden relative border border-white/10">
                <div className="relative z-10 grid gap-10 md:grid-cols-2 items-center">
                    <div>
                        <div className="inline-flex items-center gap-2 rounded-full bg-brand-500/20 border border-brand-500/30 px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest mb-6 backdrop-blur-md text-brand-200">
                            <FaBoxOpen className="w-3 h-3" />
                            <span>Pro Strategy</span>
                        </div>
                        <h3 className="text-3xl md:text-4xl font-bold font-heading mb-4 bg-gradient-to-r from-white to-brand-200 bg-clip-text text-transparent italic">Refinement is Key</h3>
                        <p className="text-brand-50/80 text-lg md:text-xl leading-relaxed font-medium">
                            Structure your <span className="text-brand-300">Categories</span> first to create a seamless booking journey. A cleaner menu leads to higher conversion.
                        </p>
                    </div>
                    <div className="flex flex-col sm:flex-row justify-start md:justify-end gap-4">
                        <Link href="/services/service-categories" className="w-full sm:w-auto">
                            <button className="w-full px-8 py-4 rounded-full bg-brand-500 text-white font-bold hover:bg-brand-600 transition shadow-lg shadow-brand-500/30 active:scale-95">
                                Setup Categories
                            </button>
                        </Link>
                        <Link href="/services/service-master" className="w-full sm:w-auto">
                            <button className="w-full px-8 py-4 rounded-full bg-white/10 text-white font-bold hover:bg-white/20 transition border border-white/20 backdrop-blur-sm active:scale-95">
                                Add Services
                            </button>
                        </Link>
                    </div>
                </div>

                {/* Abstract Pattern */}
                <div className="absolute top-0 right-0 w-80 h-80 bg-brand-400/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary-500/10 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/2" />
            </div>
        </div>
    );
}
