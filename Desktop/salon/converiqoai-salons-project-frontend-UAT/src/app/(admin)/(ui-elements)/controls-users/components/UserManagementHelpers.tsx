import React from "react"
import {
    Activity, Briefcase, Code, Crown, Eye, EyeOff, Filter, Headphones, HelpCircle,
    Info, Mail, Monitor, Plus, RefreshCw, Settings, Shield, Trash2, Users, Wifi,
    WifiOff, XCircle
} from "lucide-react"

// Simple Tooltip component
export const Tooltip: React.FC<{ text: string; children: React.ReactNode }> = ({ text, children }) => {
    return (
        <div className="group relative inline-block">
            {children}
            <div className="invisible group-hover:visible absolute z-[60] w-80 max-w-sm p-3 text-xs leading-relaxed text-white bg-gray-900 rounded-lg shadow-xl -top-2 right-0 transform -translate-y-full">
                {text}
                <div className="absolute top-full right-4 transform -translate-x-1/2 w-2 h-2 bg-gray-900 rotate-45 -translate-y-1"></div>
            </div>
        </div>
    );
};

// Helper: generate an icon component that renders the role's first letter
const makeLetterIcon = (letter: string) => {
    const Icon: React.FC<{ className?: string }> = ({ className }) => (
        <span
            className={`inline-flex items-center justify-center rounded-full font-bold leading-none ${className || ''}`}
            aria-hidden="true"
        >
            {letter}
        </span>
    );
    Icon.displayName = `LetterIcon_${letter}`;
    return Icon;
};

// A–Z letter-to-icon mapping
const letterIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
    A: Activity,
    B: Briefcase,
    C: Code,
    D: Code,
    E: Eye,
    F: Filter,
    G: HelpCircle,
    H: Headphones,
    I: Info,
    J: Users,
    K: Settings,
    L: Mail,
    M: Monitor,
    N: Wifi,
    O: XCircle,
    P: Plus,
    Q: HelpCircle,
    R: RefreshCw,
    S: Shield,
    T: Trash2,
    U: Users,
    V: WifiOff,
    W: Wifi,
    X: XCircle,
    Y: EyeOff,
    Z: Settings,
};

// Dynamic role configuration based on role names
export const getRoleConfig = (roleName: string) => {
    const displayName = roleName || 'Role';
    const name = String(displayName);
    const normalized = name.toLowerCase();

    const palette = [
        { color: 'bg-[#F5E6BE] text-[#D4AF37]', borderColor: 'border-[#D4AF37]/30' },
        { color: 'bg-[#F5E6BE] text-[#D4AF37]', borderColor: 'border-[#D4AF37]/30' },
        { color: 'bg-[#F5E6BE]/80 text-[#D4AF37]', borderColor: 'border-[#D4AF37]/40' },
        { color: 'bg-[#D4AF37] text-white', borderColor: 'border-[#D4AF37]' },
        { color: 'bg-[#D4AF37] text-white', borderColor: 'border-[#D4AF37]' },
        { color: 'bg-[#D4AF37] text-white', borderColor: 'border-[#BF9B63]' },
        { color: 'bg-[#BF9B63] text-white', borderColor: 'border-[#C8A45A]' },
    ];
    const hash = Array.from(normalized).reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
    const fallbackColors = palette[hash % palette.length];

    type Cfg = { name: string; icon: React.ComponentType<{ className?: string }>; color?: string; borderColor?: string };
    const rules: Array<{ test: (s: string) => boolean; cfg: Cfg }> = [
        { test: s => /(super\s*admin|admin\s*super)/i.test(s), cfg: { name, icon: Crown, color: 'bg-[#BF9B63] text-white', borderColor: 'border-[#C8A45A]' } },
        { test: s => /\b(admin|administrator)\b/i.test(s), cfg: { name, icon: Shield, color: 'bg-[#D4AF37] text-white', borderColor: 'border-[#BF9B63]' } },
        { test: s => /\b(hr|human\s*resource)\b/i.test(s), cfg: { name, icon: Users, color: 'bg-[#F5E6BE] text-[#D4AF37]', borderColor: 'border-[#D4AF37]/30' } },
        { test: s => /\bsales?\b/i.test(s), cfg: { name, icon: Briefcase, color: 'bg-[#F5E6BE] text-[#D4AF37]', borderColor: 'border-[#D4AF37]/30' } },
        { test: s => /(customer[_\s-]*support|support|customer\s*care)/i.test(s), cfg: { name, icon: Headphones, color: 'bg-[#F5E6BE]/80 text-[#D4AF37]', borderColor: 'border-[#D4AF37]/40' } },
        { test: s => /\bit\b/i.test(s), cfg: { name, icon: Monitor, color: 'bg-[#D4AF37] text-white', borderColor: 'border-[#D4AF37]' } },
        { test: s => /(moderator|\bmod\b)/i.test(s), cfg: { name, icon: Shield, color: 'bg-[#D4AF37] text-white', borderColor: 'border-[#D4AF37]' } },
        { test: s => /(developer|dev|engineering|engineer|software)/i.test(s), cfg: { name, icon: Code, color: 'bg-[#D4AF37] text-white', borderColor: 'border-[#BF9B63]' } },
    ];

    const match = rules.find(r => r.test(normalized))?.cfg;
    if (match) {
        return { name, icon: match.icon, color: match.color || fallbackColors.color, borderColor: match.borderColor || fallbackColors.borderColor };
    }

    const firstAlpha = (name.match(/[A-Za-z]/)?.[0] || '?').toUpperCase();
    const letterIndex = firstAlpha >= 'A' && firstAlpha <= 'Z' ? firstAlpha.charCodeAt(0) - 65 : hash % 26;
    const perLetterColors = [
        { color: 'bg-[#F5E6BE] text-[#D4AF37]', borderColor: 'border-[#D4AF37]/30' },
        { color: 'bg-[#F5E6BE] text-[#D4AF37]', borderColor: 'border-[#D4AF37]/30' },
        { color: 'bg-[#F5E6BE]/80 text-[#D4AF37]', borderColor: 'border-[#D4AF37]/40' },
        { color: 'bg-[#D4AF37] text-white', borderColor: 'border-[#D4AF37]' },
        { color: 'bg-[#D4AF37] text-white', borderColor: 'border-[#D4AF37]' },
        { color: 'bg-[#D4AF37] text-white', borderColor: 'border-[#BF9B63]' },
        { color: 'bg-[#BF9B63] text-white', borderColor: 'border-[#C8A45A]' },
    ];
    const chosen = perLetterColors[letterIndex % perLetterColors.length];
    const MappedIcon = letterIconMap[firstAlpha] || makeLetterIcon(firstAlpha);
    return { name, icon: MappedIcon, color: chosen.color, borderColor: chosen.borderColor };
};

// Convert technical permission names to user-friendly display names
export const getPermissionDisplayName = (permissionName: string): string => {
    const permissionMap: { [key: string]: string } = {
        'system:admin': 'System Administration',
        'user:create': 'Create Users',
        'user:read': 'View Users',
        'user:update': 'Edit Users',
        'user:delete': 'Delete Users',
        'role:create': 'Create Roles',
        'role:read': 'View Roles',
        'role:update': 'Edit Roles',
        'role:delete': 'Delete Roles',
        'permission:create': 'Create Permissions',
        'permission:read': 'View Permissions',
        'permission:update': 'Edit Permissions',
        'permission:delete': 'Delete Permissions',
        'dashboard:read': 'View Dashboard',
        'frontend_route:create': 'Create Frontend Route',
        'frontend_route:read': 'View Frontend Routes',
        'frontend_route:update': 'Edit Frontend Routes',
        'frontend_route:delete': 'Delete Frontend Routes',
    };
    return permissionMap[permissionName] || permissionName;
};
