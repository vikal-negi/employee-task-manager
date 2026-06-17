import { Lead } from "@/hooks/useLeadFilters";

export const getLeadId = (lead: any): string => {
    if (lead.lead_id) return lead.lead_id;
    if (lead.id && typeof lead.id === 'string' && lead.id.startsWith('LD')) return lead.id;

    const idValue = lead.id || lead._id;
    if (!idValue) return "—";

    // Format as LD-XXXXX
    const numericId = typeof idValue === 'number' ? idValue : parseInt(idValue.toString().replace(/\D/g, '')) || 0;
    return `LD-${numericId.toString().padStart(5, '0')}`;
};

export const isTrueDuplicate = (lead: any): boolean => {
    return !!lead.is_duplicate || !!lead.duplicate_of;
};

export const getLeadScore = (lead: any): string => {
    if (lead.score !== undefined) return lead.score.toString();

    // Default score calculation based on data completeness
    let score = 50;
    if (lead.email) score += 10;
    if (lead.phone) score += 10;
    if (lead.interest) score += 10;
    if (lead.appointment_count > 0) score += 20;

    return Math.min(score, 100).toString();
};
