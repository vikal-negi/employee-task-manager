// Dummy knowledge base files for Knowledge Hub (file management)
export type KBFile = {
  filename: string;
  size_bytes: number;
  upload_date: string; // ISO
  path: string;
  domain: 'domain_1' | 'domain_2' | 'domain_3';
};

const today = new Date();
function isoDaysAgo(n: number) {
  const d = new Date(today);
  d.setDate(d.getDate() - n);
  d.setHours(10, 0, 0, 0);
  return d.toISOString();
}

function makeFile(name: string, bytes: number, daysAgo: number, domain: KBFile['domain']): KBFile {
  return {
    filename: name,
    size_bytes: bytes,
    upload_date: isoDaysAgo(daysAgo),
    path: `/dummy/${domain}/${encodeURIComponent(name)}`,
    domain,
  };
}

export const DUMMY_KB_FILES: KBFile[] = [
  // Employee (domain_1)
  makeFile('SOP_FrontDesk_v3.pdf', 245_760, 1, 'domain_1'),
  makeFile('Hygiene_Guidelines_2025.docx', 180_224, 3, 'domain_1'),
  makeFile('Product_Knowledge_Basics.txt', 12_288, 7, 'domain_1'),
  // Customer (domain_2)
  makeFile('Haircut_Pricing_Grid.xlsx', 96_512, 0, 'domain_2'),
  makeFile('Bridal_Packages_Brochure.pdf', 512_000, 5, 'domain_2'),
  makeFile('Aftercare_Instructions_Makeup.pdf', 221_184, 9, 'domain_2'),
  // Organisation (domain_3)
  makeFile('Brand_Guidelines_2025.pdf', 768_000, 2, 'domain_3'),
  makeFile('Holiday_Policy.docx', 150_000, 12, 'domain_3'),
  makeFile('Onboarding_Checklist.xlsx', 80_000, 15, 'domain_3'),
];

export function filesForDomain(domain: KBFile['domain']): KBFile[] {
  return DUMMY_KB_FILES.filter(f => f.domain === domain);
}
