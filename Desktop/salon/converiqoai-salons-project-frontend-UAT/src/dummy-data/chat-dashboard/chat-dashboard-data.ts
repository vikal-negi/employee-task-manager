// Dummy data for Chat Dashboard modules
// Types mirror the usage in chat-dashboard/page.tsx

export type ChatMessage = {
  id: string;
  sender: 'user' | 'bot' | 'system';
  text: string;
  timestamp: string;
  responseTime?: number;
};

export type ChatSession = {
  session_id: string;
  title: string;
  created_at: string;
  updated_at?: string;
  last_modified?: string;
  timestamp?: string;
  date?: string;
  latest_timestamp?: string;
  messages: ChatMessage[];
  tags: string[];
  domain: 'domain_1' | 'domain_2' | 'domain_3';
};

export const DUMMY_SESSIONS: ChatSession[] = [
  {
    session_id: 'demo-1',
    title: 'Haircut Appointment Inquiry',
    created_at: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    messages: [
      { id: '1', sender: 'user', text: 'I need a haircut appointment', timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString() },
      { id: '2', sender: 'bot', text: 'What date and time would you prefer?', timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000 + 2000).toISOString() },
      { id: '3', sender: 'user', text: 'Tomorrow evening please', timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000 + 4500).toISOString() },
    ],
    tags: ['appointment', 'haircut'],
    domain: 'domain_1',
  },
  {
    session_id: 'demo-2',
    title: 'Hair Color Consultation',
    created_at: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
    messages: [
      { id: '1', sender: 'user', text: 'Tell me about hair coloring services', timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString() },
      { id: '2', sender: 'bot', text: 'We have highlights, full color, balayage. Would you like a consultation?', timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000 + 3000).toISOString() },
      { id: '3', sender: 'user', text: 'Yes, next week works', timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000 + 6500).toISOString() },
    ],
    tags: ['consultation', 'hair-color'],
    domain: 'domain_2',
  },
  {
    session_id: 'demo-3',
    title: 'Pricing Information',
    created_at: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    messages: [
      { id: '1', sender: 'user', text: 'What are your service prices?', timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString() },
      { id: '2', sender: 'bot', text: 'Haircut from ₹300, styling from ₹500, coloring ₹800-₹2000.', timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000 + 2500).toISOString() },
      { id: '3', sender: 'user', text: 'Any student discounts?', timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000 + 5000).toISOString() },
    ],
    tags: ['pricing', 'information'],
    domain: 'domain_3',
  },
  // Additional rich demo sessions
  ...Array.from({ length: 17 }).map((_, i) => {
    const idx = i + 4;
    const dom = (idx % 3 === 1 ? 'domain_1' : idx % 3 === 2 ? 'domain_2' : 'domain_3') as ChatSession['domain'];
    const base = Date.now() - (idx * 90 + 30) * 60 * 1000; // spread over past hours
    const titlePool = [
      'Keratin Treatment Details',
      'Bridal Makeup Package',
      'Beard Styling Options',
      'Spa Availability',
      'Pedicure Slot Booking',
      'Facial Recommendations',
      'Kids Haircut Query',
      'Membership Benefits',
      'Color Correction Help',
      'Product Purchase',
      'Home Service Request',
      'Special Offer Coupon',
      'GST Invoice Request',
      'Reschedule Appointment',
      'Senior Citizen Discount',
      'Group Booking Enquiry',
      'Refund Status',
    ];
    const title = titlePool[i % titlePool.length];
    return {
      session_id: `demo-${idx}`,
      title,
      created_at: new Date(base).toISOString(),
      updated_at: new Date(base + 10 * 60 * 1000).toISOString(),
      last_modified: new Date(base + 15 * 60 * 1000).toISOString(),
      messages: [
        { id: '1', sender: 'user', text: `${title}?`, timestamp: new Date(base).toISOString() },
        { id: '2', sender: 'bot', text: 'Certainly! I can help with that.', timestamp: new Date(base + 1200).toISOString() },
        { id: '3', sender: 'user', text: 'Share more details please.', timestamp: new Date(base + 4200).toISOString() },
        { id: '4', sender: 'bot', text: 'Here are the options and pricing.', timestamp: new Date(base + 7200).toISOString() },
      ],
      tags: ['demo', 'salon', 'info'].slice(0, (idx % 3) + 1),
      domain: dom,
    } as ChatSession;
  })
];

// Charts dummy
export const DUMMY_CHAT_CHARTS = {
  lineChart: [
    { duration: 45, timestamp: '01-15' },
    { duration: 52, timestamp: '01-16' },
    { duration: 38, timestamp: '01-17' },
    { duration: 61, timestamp: '01-18' },
    { duration: 48, timestamp: '01-19' },
    { duration: 55, timestamp: '01-20' },
    { duration: 42, timestamp: '01-21' },
  ],
  barChart: [
    { label: '9 AM', value: 12 },
    { label: '10 AM', value: 18 },
    { label: '11 AM', value: 25 },
    { label: '12 PM', value: 30 },
    { label: '1 PM', value: 22 },
    { label: '2 PM', value: 28 },
    { label: '3 PM', value: 35 },
    { label: '4 PM', value: 32 },
    { label: '5 PM', value: 20 },
  ],
} as const;

export type KpiCard = {
  label: string;
  value: number | string;
  descriptor: string;
  trend: number;
};

export const DUMMY_KPIS: KpiCard[] = [
  { label: 'Active Leads', value: 18, descriptor: 'Potential guests', trend: 12 },
  { label: 'Conversion', value: '22%', descriptor: 'Lead to booking', trend: 5 },
  { label: 'Open Tickets', value: 7, descriptor: 'Guest care', trend: -3 },
  { label: 'Creative Library', value: 31, descriptor: 'Curated assets', trend: 0 },
];
