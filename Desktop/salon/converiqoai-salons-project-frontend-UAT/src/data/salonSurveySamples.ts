export interface SalonSurveyResponse {
  feedback_id: string;
  email: string;
  rating: number;
  comment: string;
  submitted_date: string;
  department: "Customer" | "Employee" | "VIP" | "Prospect";
  service: string;
  location: string;
  visitType: string;
  stylist: string;
  loyaltyStage: string;
}

export const salonSurveyResponses: SalonSurveyResponse[] = [
  {
    feedback_id: "SALON-FB-001",
    email: "richa.mehta@velvetblush.com",
    rating: 9,
    comment: "Loved the balayage finish and the stylist explained after-care really well.",
    submitted_date: "2025-01-07T10:45:00Z",
    department: "Customer",
    service: "Luxury Balayage",
    location: "Bandra Flagship",
    visitType: "Color Ritual",
    stylist: "Avni Rao",
    loyaltyStage: "Gold",
  },
  {
    feedback_id: "SALON-FB-002",
    email: "corporate.hr@lumosbrands.com",
    rating: 7,
    comment: "Team booking was smooth but the blow-dry lounge felt understaffed post 6PM.",
    submitted_date: "2025-01-06T18:15:00Z",
    department: "Employee",
    service: "Signature Blowout",
    location: "BKC Corporate Studio",
    visitType: "Corporate Concierge",
    stylist: "Sameer Kulkarni",
    loyaltyStage: "Silver",
  },
  {
    feedback_id: "SALON-FB-003",
    email: "mahima@weekdayreset.com",
    rating: 10,
    comment: "Keratin ritual + scalp spa combo has become my monthly reset. Love the new aromatherapy menu.",
    submitted_date: "2025-01-05T12:20:00Z",
    department: "Customer",
    service: "Keratin Ritual",
    location: "Powai Waterside",
    visitType: "Texture Therapy",
    stylist: "Neeraj Menon",
    loyaltyStage: "Platinum",
  },
  {
    feedback_id: "SALON-FB-004",
    email: "studio.ops@sunsethomes.in",
    rating: 5,
    comment: "Patch-test flow took 25 minutes; could use a QR intake or express lane for regular guests.",
    submitted_date: "2025-01-04T09:10:00Z",
    department: "Prospect",
    service: "Allergy Patch Test",
    location: "Andheri Express Studio",
    visitType: "Pre-Color Assurance",
    stylist: "Clinic Team",
    loyaltyStage: "New",
  },
  {
    feedback_id: "SALON-FB-005",
    email: "vipdesk@desirecollective.com",
    rating: 8,
    comment: "The bridal trial cabin is excellent but beverage menu ran out of cold-pressed juices.",
    submitted_date: "2025-01-03T16:40:00Z",
    department: "VIP",
    service: "Bridal Preview",
    location: "Punjabi Bagh Atelier",
    visitType: "Bridal Lab",
    stylist: "Ishani Kapoor",
    loyaltyStage: "Invite-only",
  },
  {
    feedback_id: "SALON-FB-006",
    email: "krish.mulani@gmail.com",
    rating: 6,
    comment: "Great fade but payment kiosk was down leading to a 10-minute wait.",
    submitted_date: "2025-01-02T14:05:00Z",
    department: "Customer",
    service: "Mens Grooming Suite",
    location: "Lower Parel Loft",
    visitType: "Walk-in Upgrade",
    stylist: "Harsh Patel",
    loyaltyStage: "Bronze",
  },
  {
    feedback_id: "SALON-FB-007",
    email: "studio.lead@northfieldsgym.com",
    rating: 4,
    comment: "Our gym collaboration drive saw guests confused about redemption slots. Need clearer WhatsApp reminders.",
    submitted_date: "2025-01-01T11:25:00Z",
    department: "Prospect",
    service: "Collab Day Pass",
    location: "Khar Boutique",
    visitType: "Partner Campaign",
    stylist: "Partnership Pod",
    loyaltyStage: "Lead",
  },
  {
    feedback_id: "SALON-FB-008",
    email: "isha.sethi@retreat.studio",
    rating: 9,
    comment: "Express manicure bar is perfect before shoots. Please keep the eucalyptus towels coming!",
    submitted_date: "2024-12-31T17:55:00Z",
    department: "Customer",
    service: "Express Manicure",
    location: "Versova Creative Lab",
    visitType: "Shoot Prep",
    stylist: "Nina Krishnan",
    loyaltyStage: "Gold",
  },
  {
    feedback_id: "SALON-FB-009",
    email: "peopleops@orchidtech.in",
    rating: 8,
    comment: "Monthly employee pop-up at our campus went well. Suggest a digital waitlist next time.",
    submitted_date: "2024-12-30T13:35:00Z",
    department: "Employee",
    service: "Wellness Pop-up",
    location: "Client Campus - Powai",
    visitType: "Mobility Crew",
    stylist: "Field Squad",
    loyaltyStage: "Corporate",
  },
  {
    feedback_id: "SALON-FB-010",
    email: "rajvi@digitalsutra.com",
    rating: 10,
    comment: "Loved receiving the 'leave-in recipe' on WhatsApp within minutes. Hyper-personal experience!",
    submitted_date: "2024-12-29T15:45:00Z",
    department: "Customer",
    service: "Scalp Reset",
    location: "Colaba Heritage Studio",
    visitType: "Head Spa Ritual",
    stylist: "Amrita Nair",
    loyaltyStage: "Gold",
  },
];

export const salonPulseHighlights = [
  {
    id: "highlight-1",
    salon: "Velvet Blush — Bandra",
    metric: "4.8 ⭐ CSAT",
    trend: "+12 promoters this week",
    focusService: "Keratin Ritual & Gloss",
    detail: "Guests rave about longer-lasting shine when stylists pair keratin with the new hydration ampoules.",
  },
  {
    id: "highlight-2",
    salon: "Powai Waterside Lab",
    metric: "62% rebook same-day",
    trend: "Top up-sell: scalp spa add-on",
    focusService: "Texture Therapy Journey",
    detail: "Hydro-mist scalp spa added ₹4.2L in incremental revenue over the last sprint.",
  },
  {
    id: "highlight-3",
    salon: "Punjabi Bagh Atelier",
    metric: "92 NPS (Bridal)",
    trend: "3 new wedding concierge leads",
    focusService: "Bridal Playbook",
    detail: "Preview cabin walk-throughs + live WhatsApp boards convert 2.3x faster for bridal squads.",
  },
];

export const salonTouchpointMoments = [
  {
    stage: "Pre-visit WhatsApp concierge",
    description: "Stylist-led slot confirmation + hair history intake gets a response in under 6 minutes.",
    sampleQuestion: "What hair goals are we working toward in this sitting?",
    owner: "Concierge Pod",
    automation: "Journeys Studio → Salon Care Playbook",
  },
  {
    stage: "Color patch test clinics",
    description: "15-minute micro appointments reduce day-of anxiety and upsell the Color Confidence kit.",
    sampleQuestion: "Would you like us to prep a digital shade board before your visit?",
    owner: "Clinic Lead",
    automation: "Patch Test kiosk + QR intake",
  },
  {
    stage: "Service wrap-up rituals",
    description: "Thermal sealing, stylist selfie, and retail basket suggestions in under 8 minutes.",
    sampleQuestion: "Can we share your 'at-home recipe' as a WhatsApp card?",
    owner: "Floor Stylist",
    automation: "Salon AI recipe bot",
  },
  {
    stage: "Next-visit rebooking nudges",
    description: "CSAT >=8 triggers auto-hold of preferred stylist slot and shareable payment link.",
    sampleQuestion: "Would you like us to pencil the next gloss within 6 weeks?",
    owner: "Revenue Desk",
    automation: "Smart Slots + Razorpay Save",
  },
];



















