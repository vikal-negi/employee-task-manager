// Centralized hard-coded dummy data for Leads Dashboard
// Keep this schema aligned with the Lead interface in the page

export type Lead = {
  label: string;
  score: number;
  description: string;
  created_at: string; // ISO
  status?: string;
  lead_source?: string;
  source?: string;
  lead_score?: number | string | null;
  ats_score?: number | string | null;
  date?: string;
  "Date|time"?: string;
  Date?: string;
  createdAt?: string;
  lead_type?: string;
  lead_metadata?: unknown;
};

const today = new Date();
function isoDaysAgo(n: number) {
  const d = new Date(today);
  d.setDate(d.getDate() - n);
  d.setHours(12, 0, 0, 0);
  return d.toISOString();
}

const SOURCES = [
  "Instagram",
  "Facebook",
  "Google Search",
  "Walk-in",
  "Referral",
  "Website",
  "WhatsApp",
  "Phone",
  "Email",
];

const STATUSES = ["pending", "qualified", "won", "lost"] as const;

function makeLead(i: number, daysAgo: number, source: string, status: string): Lead {
  return {
    label: source,
    source,
    lead_source: source,
    status,
    score: Math.floor(40 + (i * 7) % 60),
    description: `Lead #${i} for ${source}`,
    created_at: isoDaysAgo(daysAgo),
    lead_score: Math.floor(30 + (i * 11) % 70),
    ats_score: Math.floor(20 + (i * 13) % 80),
    lead_type: i % 3 === 0 ? "bridal" : i % 3 === 1 ? "grooming" : "haircut",
    lead_metadata: { budget: 2000 + (i % 10) * 500 },
  };
}

export const DUMMY_LEADS: Lead[] = (() => {
  const arr: Lead[] = [];
  let id = 1;
  // 60 days of data, multiple sources per day
  for (let day = 0; day < 30; day++) {
    for (let s = 0; s < SOURCES.length; s++) {
      const status = STATUSES[(day + s) % STATUSES.length];
      // add 0..3 leads per source/day
      const count = (day + s) % 4;
      for (let k = 0; k < count; k++) {
        arr.push(makeLead(id++, day, SOURCES[s], status));
      }
    }
  }
  // sprinkle some today leads
  for (let t = 0; t < 8; t++) {
    arr.push(makeLead(id++, 0, SOURCES[t % SOURCES.length], STATUSES[t % STATUSES.length]));
  }
  return arr;
})();

export function countLeadsOn(date: Date): number {
  const y = date.getFullYear();
  const m = date.getMonth();
  const d = date.getDate();
  return DUMMY_LEADS.filter((l) => {
    const dt = new Date(l.created_at || l.date || l.Date || l["Date|time"] || l.createdAt || "");
    return dt.getFullYear() === y && dt.getMonth() === m && dt.getDate() === d;
  }).length;
}
