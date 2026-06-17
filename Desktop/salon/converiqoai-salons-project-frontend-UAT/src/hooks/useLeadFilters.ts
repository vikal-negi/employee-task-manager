"use client";
import { useState, useMemo } from "react";

type LeadStatus = "new" | "open" | "in process" | "won" | "lost" | "prospect" | "qualified" | "all";

export interface Lead {
    id: string | number;
    name: string;
    email: string;
    phone: string;
    source: string;
    status: string;
    created_at: string;
    interest?: string;
    message?: string;
    lead_metadata?: string | Record<string, unknown>;
    [key: string]: unknown;
}

export const useLeadFilters = (initialLeads: Lead[]) => {
    const [searchQuery, setSearchQuery] = useState("");
    const [statusFilter, setStatusFilter] = useState<LeadStatus>("all");
    const [dateRange, setDateRange] = useState<{ start: string | null; end: string | null }>({
        start: null,
        end: null,
    });

    const filteredLeads = useMemo(() => {
        return initialLeads.filter((lead) => {
            // Search logic
            const searchStr = searchQuery.toLowerCase();
            const matchesSearch =
                lead.name.toLowerCase().includes(searchStr) ||
                lead.email.toLowerCase().includes(searchStr) ||
                lead.phone.toLowerCase().includes(searchStr);

            // Status logic
            const matchesStatus = statusFilter === "all" || lead.status.toLowerCase() === statusFilter.toLowerCase();

            // Date logic (simplified for initial implementation)
            // date filter will be more robust in next iteration
            const matchesDate = true;

            return matchesSearch && matchesStatus && matchesDate;
        });
    }, [initialLeads, searchQuery, statusFilter, dateRange]);

    return {
        searchQuery,
        setSearchQuery,
        statusFilter,
        setStatusFilter,
        dateRange,
        setDateRange,
        filteredLeads,
    };
};
