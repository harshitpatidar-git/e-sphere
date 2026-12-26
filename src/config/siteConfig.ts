export interface PricingPlan {
  id: 'free' | 'pro-pass' | 'crash-pack' | 'placement-kit' | 'live-cohort' | 'college-b2b';
  name: string;
  badge: string;
  price: string;
  billing: string;
  description: string;
  features: string[];
  ctaLabel: string;
  checkoutUrl?: string;
  featured?: boolean;
  accent: 'slate' | 'blue' | 'emerald' | 'violet' | 'amber' | 'teal';
}

function envStr(key: string, fallback = ''): string {
  const val = (import.meta.env as Record<string, string | undefined>)[key];
  return typeof val === 'string' && val.trim() ? val.trim() : fallback;
}

function safeHttpsUrl(raw: string): string | undefined {
  if (!raw) return undefined;
  try {
    const parsed = new URL(raw);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:' || parsed.protocol === 'mailto:') {
      return parsed.toString();
    }
    return undefined;
  } catch {
    return undefined;
  }
}

export const SITE_CONFIG = {
  brandName: envStr('VITE_BRAND_NAME', 'E-Sphere'),
  tagline: envStr('VITE_SITE_TAGLINE', 'UGC NET CS, GATE CS, MCA & B.Tech Learning Hub'),
  contactEmail: envStr('VITE_CONTACT_EMAIL', ''),
  whatsappCommunityUrl: safeHttpsUrl(envStr('VITE_WHATSAPP_URL', '')),
  telegramCommunityUrl: safeHttpsUrl(envStr('VITE_TELEGRAM_URL', '')),
  youtubeChannelUrl: safeHttpsUrl(envStr('VITE_YOUTUBE_URL', '')),
  sourceCodeUrl: safeHttpsUrl(envStr('VITE_SOURCE_REPO_URL', '')),
  checkoutUrls: {
    proPass: safeHttpsUrl(envStr('VITE_PRO_CHECKOUT_URL', '')),
    crashPack: safeHttpsUrl(envStr('VITE_CRASH_PACK_URL', '')),
    placementKit: safeHttpsUrl(envStr('VITE_PLACEMENT_KIT_URL', '')),
    liveCohort: safeHttpsUrl(envStr('VITE_LIVE_COHORT_URL', '')),
    collegeB2b: safeHttpsUrl(envStr('VITE_B2B_INQUIRY_URL', '')),
  },
};

export function getPricingPlans(): PricingPlan[] {
  const contactHref = SITE_CONFIG.contactEmail ? `mailto:${SITE_CONFIG.contactEmail}` : undefined;
  return [
    {
      id: 'free',
      name: 'Free Starter',
      badge: 'Free Forever',
      price: '₹0',
      billing: 'No card needed',
      description: 'Core visual notes, curated lectures, interactive CS sandboxes, and practice quizzes.',
      features: [
        'All 10 Core CS subjects (B.Tech CSE, BCA, MCA)',
        '6 interactive CS sandboxes (CPU, Big-O, Sort, TCP, DB, OOP)',
        'UGC NET Paper 1 visual notes & Unit VI (165+ MCQs)',
        'Community PYQ archive downloads & Pomodoro focus timer',
      ],
      ctaLabel: 'Already Unlocked',
      accent: 'slate',
    },
    {
      id: 'pro-pass',
      name: 'Freemium Pro Pass',
      badge: 'Most Popular',
      price: '₹299',
      billing: 'per exam cycle (3–6 months)',
      description: 'Built for serious UGC NET CS & GATE CS aspirants preparing via UPI / Razorpay.',
      features: [
        'Full mock tests with timed exam simulation',
        'Detailed PYQ solutions & mistake-retry tracker',
        'Printable Unit VI–X visual revision PDFs',
        'Priority updates across upcoming exam cycles',
      ],
      ctaLabel: 'Get Pro Pass',
      checkoutUrl: SITE_CONFIG.checkoutUrls.proPass,
      featured: true,
      accent: 'blue',
    },
    {
      id: 'crash-pack',
      name: 'One-Time Crash Pack',
      badge: 'Quick Revision',
      price: '₹149',
      billing: 'one-time purchase',
      description: 'Last-minute exam pack designed for rapid recall before exam day.',
      features: [
        'Downloadable color-coded formula & trick sheets',
        'Solved PYQ booklets (Paper 1 + CS Paper 2)',
        'Unit VI–X visual Venn diagrams & Square of Opposition PDF',
        'Lifetime offline access to downloaded PDFs',
      ],
      ctaLabel: 'Buy Crash Pack',
      checkoutUrl: SITE_CONFIG.checkoutUrls.crashPack,
      accent: 'emerald',
    },
    {
      id: 'placement-kit',
      name: 'MCA / B.Tech Placement Kit',
      badge: 'Career & Viva',
      price: '₹249',
      billing: 'one-time purchase',
      description: 'Practical interview, semester viva, and Python/SQL starter bundle for students.',
      features: [
        'OS, DBMS, CN & DSA crisp revision + viva Q&A cards',
        'SQL query practice pack & normalization exercises',
        'Downloadable Python / data-analysis starter scripts (.py)',
        'Semester project checklist & resume-ready talking points',
      ],
      ctaLabel: 'Get Placement Kit',
      checkoutUrl: SITE_CONFIG.checkoutUrls.placementKit,
      accent: 'violet',
    },
    {
      id: 'live-cohort',
      name: 'Live Cohort & Doubt Batch',
      badge: 'Small Batch',
      price: '₹699',
      billing: 'per batch (30–100 students)',
      description: 'Weekend revision marathons and live PYQ analysis calls with direct Q&A.',
      features: [
        'Weekend live revision sessions on Zoom / Google Meet',
        'Step-by-step mock-test analysis & weak-area coaching',
        'Dedicated Telegram / WhatsApp doubt group access',
        'Session recordings shared for repeat viewing',
      ],
      ctaLabel: 'Reserve Seat',
      checkoutUrl: SITE_CONFIG.checkoutUrls.liveCohort,
      accent: 'amber',
    },
    {
      id: 'college-b2b',
      name: 'College / Coaching License',
      badge: 'White-Label B2B',
      price: '₹15,000+',
      billing: 'per semester (custom quote)',
      description: 'Self-hosted or white-label deployment for MCA/B.Tech departments & coaching institutes.',
      features: [
        'Custom branding, domain, and Curator Studio access',
        'Bulk student access across labs & batches',
        'Deploy on college VPS, Docker, Render, or Railway',
        'Dedicated setup support & syllabus customization',
      ],
      ctaLabel: 'Inquire for Campus',
      checkoutUrl: SITE_CONFIG.checkoutUrls.collegeB2b ?? contactHref,
      accent: 'teal',
    },
  ];
}
