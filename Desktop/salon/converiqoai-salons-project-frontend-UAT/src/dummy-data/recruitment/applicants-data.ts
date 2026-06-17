// Centralized hard-coded dummy data for Applicants (Recruitment) Dashboard
export type Applicant = {
  experience?: number | string;
  priority?: number;
  ats_score?: number;
  job_category?: string;
  date?: string;
  created_at?: string;
  name?: string;
  email?: string;
  phone?: string;
};

export type Category = { name: string };

const categoriesBase: string[] = [
  "Hair Stylist",
  "Makeup Artist",
  "Therapist",
  "Reception",
  "Nail Artist",
  "Beauty Consultant",
];

const today = new Date();
function isoDaysAgo(n: number) {
  const d = new Date(today);
  d.setDate(d.getDate() - n);
  d.setHours(11, 0, 0, 0);
  return d.toISOString();
}

function makeApplicant(i: number, daysAgo: number, cat: string): Applicant {
  return {
    name: `Applicant ${i}`,
    email: `applicant${i}@example.com`,
    phone: `9${(100000000 + i).toString().slice(0, 9)}`,
    job_category: cat,
    experience: (i % 10),
    priority: (i * 3) % 11,
    ats_score: 40 + (i * 7) % 60,
    created_at: isoDaysAgo(daysAgo),
  };
}

export const DUMMY_APPLICANTS: Applicant[] = (() => {
  const arr: Applicant[] = [];
  let id = 1;
  for (let day = 0; day < 28; day++) {
    for (const cat of categoriesBase) {
      const count = (day + cat.length) % 3; // 0..2 per day per category
      for (let k = 0; k < count; k++) {
        arr.push(makeApplicant(id++, day, cat));
      }
    }
  }
  // sprinkle some for today
  for (let t = 0; t < 6; t++) {
    arr.push(makeApplicant(id++, 0, categoriesBase[t % categoriesBase.length]));
  }
  return arr;
})();

export const DUMMY_APPLICANT_CATEGORIES: Category[] = categoriesBase.map((name) => ({ name }));

export function countApplicantsOn(date: Date): number {
  const y = date.getFullYear();
  const m = date.getMonth();
  const d = date.getDate();
  return DUMMY_APPLICANTS.filter((a) => {
    const dt = new Date(a.created_at || a.date || "");
    return dt.getFullYear() === y && dt.getMonth() === m && dt.getDate() === d;
  }).length;
}
