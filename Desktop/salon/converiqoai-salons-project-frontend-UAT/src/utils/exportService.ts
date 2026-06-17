import * as XLSX from 'xlsx';

interface ExportMeta {
    tenant: string;
    module: string;
    scope: 'all' | 'filtered' | 'selected';
    filters?: Record<string, any>;
    sortOrder?: string;
    exportedBy?: string;
    environment?: string;
}

interface ExportOptions {
    data: any[];
    filename?: string; // Optional, will generate if not provided
    format: 'csv' | 'xlsx';
    meta: ExportMeta;
    columnHeaders?: string[]; // For CSV
    columnKeys?: string[]; // To map data objects to CSV columns
}

export const exportService = {
    /**
     * Standardized export function according to enterprise standards
     */
    exportData: (options: ExportOptions) => {
        const { data, format, meta, columnHeaders, columnKeys } = options;
        const { tenant, module, scope, filters, sortOrder, exportedBy, environment } = meta;

        const count = data.length;
        const now = new Date();
        const pad = (n: number) => n.toString().padStart(2, '0');
        const dateStr = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
        const timeStr = `${pad(now.getHours())}${pad(now.getMinutes())}${pad(now.getSeconds())}`;
        const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
        const tzSimple = tz.split('/').pop() || "UTC";

        const fileName = options.filename || `${tenant}_${module}_${scope}_${dateStr}_${timeStr}_${tzSimple}_rows-${count}.${format}`;

        if (format === 'csv') {
            exportCSV(data, fileName, meta, columnHeaders, columnKeys);
        } else {
            exportXLSX(data, fileName, meta);
        }
    }
};

function exportCSV(data: any[], fileName: string, meta: ExportMeta, headers?: string[], keys?: string[]) {
    // 1. Create Metadata Block
    const metaLines = [
        `# Export Metadata`,
        `# Tenant: ${meta.tenant}`,
        `# Module: ${meta.module}`,
        `# Scope: ${meta.scope}`,
        `# Exported At: ${new Date().toISOString()}`,
        `# Exported By: ${meta.exportedBy || 'Unknown User'}`,
        `# Environment: ${meta.environment || 'Production'}`,
        `# Filters: ${JSON.stringify(meta.filters || {})}`,
        `# Sort Order: ${meta.sortOrder || 'Default'}`,
        `# Total Rows: ${data.length}`,
        `` // Empty line before data
    ].join('\n');

    // 2. Create Data Content
    let csvContent = '';

    if (headers && keys) {
        const headerRow = headers.join(',');
        const dataRows = data.map(item =>
            keys.map(key => {
                const val = item[key];
                return `"${String(val || '').replace(/"/g, '""')}"`;
            }).join(',')
        ).join('\n');
        csvContent = headerRow + '\n' + dataRows;
    } else {
        // Fallback to auto-detecting keys if not provided
        if (data.length > 0) {
            const autoKeys = Object.keys(data[0]);
            const headerRow = autoKeys.join(',');
            const dataRows = data.map(item =>
                autoKeys.map(key => {
                    const val = item[key];
                    return `"${String(val || '').replace(/"/g, '""')}"`;
                }).join(',')
            ).join('\n');
            csvContent = headerRow + '\n' + dataRows;
        }
    }

    const finalContent = metaLines + csvContent;
    const blob = new Blob([finalContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(link.href);
}

function exportXLSX(data: any[], fileName: string, meta: ExportMeta) {
    const wb = XLSX.utils.book_new();

    // 1. Main Data Sheet
    const wsData = XLSX.utils.json_to_sheet(data);
    XLSX.utils.book_append_sheet(wb, wsData, meta.module || 'Data');

    // 2. Export Info Sheet (Mandatory)
    const infoData = [
        { Property: 'Exported At', Value: new Date().toISOString() },
        { Property: 'Exported By', Value: meta.exportedBy || 'Unknown User' },
        { Property: 'Tenant', Value: meta.tenant },
        { Property: 'Module', Value: meta.module },
        { Property: 'Scope', Value: meta.scope },
        { Property: 'Environment', Value: meta.environment || 'Production' },
        { Property: 'Total Rows', Value: data.length },
        { Property: 'Sort Order', Value: meta.sortOrder || 'Default' },
        { Property: 'Applied Filters', Value: JSON.stringify(meta.filters || {}) },
    ];
    const wsInfo = XLSX.utils.json_to_sheet(infoData);
    XLSX.utils.book_append_sheet(wb, wsInfo, 'Export Info');

    XLSX.writeFile(wb, fileName);
}
