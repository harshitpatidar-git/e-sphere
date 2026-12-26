import {
  ArrowUpRight,
  BookOpen,
  Check,
  CheckCircle2,
  Code2,
  Container,
  Globe,
  Layers,
  MessageCircle,
  Rocket,
  Server,
  ShieldCheck,
  Youtube,
} from 'lucide-react';
import { getPricingPlans, SITE_CONFIG, type PricingPlan } from '../config/siteConfig';

interface PlansViewProps {
  onOpenCurriculum: () => void;
  onOpenExams: () => void;
}

const ACCENT_STYLES: Record<
  PricingPlan['accent'],
  {
    border: string;
    badge: string;
    icon: string;
    button: string;
  }
> = {
  slate: {
    border: 'border-slate-200 dark:border-slate-800',
    badge: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300',
    icon: 'text-slate-500 dark:text-slate-400',
    button:
      'bg-slate-900 text-white hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white',
  },
  blue: {
    border: 'border-blue-500 dark:border-blue-500 ring-1 ring-blue-500/20',
    badge: 'bg-blue-600 text-white dark:bg-blue-500',
    icon: 'text-blue-600 dark:text-blue-400',
    button: 'bg-blue-600 text-white hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-400',
  },
  emerald: {
    border: 'border-slate-200 dark:border-slate-800',
    badge: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300',
    icon: 'text-emerald-600 dark:text-emerald-400',
    button:
      'bg-emerald-600 text-white hover:bg-emerald-700 dark:bg-emerald-600 dark:hover:bg-emerald-500',
  },
  violet: {
    border: 'border-slate-200 dark:border-slate-800',
    badge: 'bg-violet-50 text-violet-700 dark:bg-violet-950/60 dark:text-violet-300',
    icon: 'text-violet-600 dark:text-violet-400',
    button:
      'bg-violet-600 text-white hover:bg-violet-700 dark:bg-violet-600 dark:hover:bg-violet-500',
  },
  amber: {
    border: 'border-slate-200 dark:border-slate-800',
    badge: 'bg-amber-50 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300',
    icon: 'text-amber-600 dark:text-amber-400',
    button: 'bg-amber-600 text-white hover:bg-amber-700 dark:bg-amber-500 dark:text-slate-950',
  },
  teal: {
    border: 'border-slate-200 dark:border-slate-800',
    badge: 'bg-teal-50 text-teal-700 dark:bg-teal-950/60 dark:text-teal-300',
    icon: 'text-teal-600 dark:text-teal-400',
    button: 'bg-teal-600 text-white hover:bg-teal-700 dark:bg-teal-600 dark:hover:bg-teal-500',
  },
};

const ENV_KEY_MAP: Record<Exclude<PricingPlan['id'], 'free'>, string> = {
  'pro-pass': 'VITE_PRO_CHECKOUT_URL',
  'crash-pack': 'VITE_CRASH_PACK_URL',
  'placement-kit': 'VITE_PLACEMENT_KIT_URL',
  'live-cohort': 'VITE_LIVE_COHORT_URL',
  'college-b2b': 'VITE_B2B_INQUIRY_URL',
};

const DEPLOY_TARGETS = [
  {
    icon: Container,
    title: 'Docker Compose',
    file: 'docker-compose.yml',
    detail: 'Single-command VPS deploy with persistent esphere_data volume and /api/health probe.',
    command: 'docker compose up -d --build',
  },
  {
    icon: Server,
    title: 'Render Blueprint',
    file: 'render.yaml',
    detail: 'Free-tier ready web service definition with Node build, start script, and health check.',
    command: 'Push repo → New Blueprint',
  },
  {
    icon: Layers,
    title: 'Railway One-Click',
    file: 'railway.json',
    detail: 'Uses the multi-stage Node 22 Dockerfile with automatic restarts and /api/health routing.',
    command: 'Connect repo → Deploy',
  },
  {
    icon: Globe,
    title: 'SEO & Custom Domain',
    file: '/sitemap.xml & /robots.txt',
    detail: 'Dynamic canonical sitemap, OpenGraph cards, Schema.org JSON-LD, and per-view titles.',
    command: 'Set APP_URL in .env',
  },
];

const LAUNCH_CHECKLIST = [
  {
    step: '01',
    title: 'Start narrow with one exam cycle',
    detail:
      'Focus first on UGC NET CS Paper 1 (Unit VI is complete with 165+ MCQs) and Paper 2 core subjects before expanding into semester packs.',
  },
  {
    step: '02',
    title: 'Share one free high-value hook daily',
    detail:
      'Post a crisp visual cheat sheet or quiz link on YouTube Shorts, Telegram, WhatsApp groups, Reddit, and college notice boards.',
  },
  {
    step: '03',
    title: 'Plug in hosted checkout URLs',
    detail:
      'Create Razorpay Payment Pages, Gumroad, LemonSqueezy, or Stripe links and paste them into VITE_* variables in .env—zero secret keys in the app.',
  },
  {
    step: '04',
    title: 'Attach domain & submit sitemap',
    detail:
      'Point your custom domain (e.g., espherecs.in), set APP_URL, and submit /sitemap.xml inside Google Search Console for organic traffic.',
  },
];

export function PlansView({ onOpenCurriculum, onOpenExams }: PlansViewProps) {
  const plans = getPricingPlans();

  const communityLinks = [
    SITE_CONFIG.telegramCommunityUrl && {
      label: 'Telegram Community',
      href: SITE_CONFIG.telegramCommunityUrl,
      icon: MessageCircle,
    },
    SITE_CONFIG.whatsappCommunityUrl && {
      label: 'WhatsApp Study Group',
      href: SITE_CONFIG.whatsappCommunityUrl,
      icon: MessageCircle,
    },
    SITE_CONFIG.youtubeChannelUrl && {
      label: 'YouTube Channel',
      href: SITE_CONFIG.youtubeChannelUrl,
      icon: Youtube,
    },
    SITE_CONFIG.sourceCodeUrl && {
      label: 'Open-Source Repo',
      href: SITE_CONFIG.sourceCodeUrl,
      icon: Code2,
    },
  ].filter(Boolean) as { label: string; href: string; icon: typeof MessageCircle }[];

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-12">
      {/* Hero Header */}
      <section className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-10 shadow-sm">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300 font-mono text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>MIT Licensed · White-Label Ready · Secret-Free Checkout</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight">
            {SITE_CONFIG.brandName} Plans, Packs &amp; Self-Hosting
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Keep core CS notes, interactive sandboxes, and UGC NET Unit VI free for every student.
            Monetize exam-cycle passes, downloadable revision PDFs, placement kits, live cohorts, or
            white-label campus licenses using your own Razorpay, Gumroad, LemonSqueezy, or Stripe links.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={onOpenCurriculum}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 text-white hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-500 text-sm font-semibold transition-colors"
            >
              <BookOpen className="w-4 h-4" />
              <span>Start Free Curriculum</span>
            </button>
            <button
              type="button"
              onClick={onOpenExams}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 text-sm font-semibold transition-colors"
            >
              <Rocket className="w-4 h-4" />
              <span>Explore UGC NET &amp; GATE</span>
            </button>
          </div>
        </div>
      </section>

      {/* Pricing Grid */}
      <section aria-labelledby="plans-heading" className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2
              id="plans-heading"
              className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white"
            >
              Student Plans &amp; Campus Licensing
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              All paid buttons open your configured external payment URL directly—no simulated checkout or stored card data.
            </p>
          </div>
          {SITE_CONFIG.contactEmail && (
            <a
              href={`mailto:${SITE_CONFIG.contactEmail}`}
              className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline whitespace-nowrap"
            >
              Questions? {SITE_CONFIG.contactEmail}
            </a>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {plans.map((plan) => {
            const style = ACCENT_STYLES[plan.accent];
            const isFree = plan.id === 'free';
            const envKey = plan.id === 'free' ? null : ENV_KEY_MAP[plan.id];

            return (
              <article
                key={plan.id}
                className={`flex flex-col rounded-2xl bg-white dark:bg-slate-900 border ${style.border} p-6 shadow-sm transition-shadow hover:shadow-md`}
              >
                <div className="flex items-start justify-between gap-3 mb-4">
                  <span
                    className={`inline-block font-mono text-[11px] font-semibold px-2.5 py-1 rounded-md ${style.badge}`}
                  >
                    {plan.badge}
                  </span>
                  {plan.featured && (
                    <span className="font-mono text-[11px] font-semibold text-blue-600 dark:text-blue-400">
                      Recommended
                    </span>
                  )}
                </div>

                <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  {plan.name}
                </h3>

                <div className="mt-3 flex items-baseline gap-2">
                  <span className="font-mono text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                    {plan.price}
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400">{plan.billing}</span>
                </div>

                <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {plan.description}
                </p>

                <ul className="mt-5 space-y-2.5 flex-1">
                  {plan.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                    >
                      <Check className={`w-4 h-4 mt-0.5 shrink-0 ${style.icon}`} />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800">
                  {isFree ? (
                    <button
                      type="button"
                      onClick={onOpenCurriculum}
                      className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors ${style.button}`}
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>{plan.ctaLabel}</span>
                    </button>
                  ) : plan.checkoutUrl ? (
                    <a
                      href={plan.checkoutUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors ${style.button}`}
                    >
                      <span>{plan.ctaLabel}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  ) : (
                    <div className="space-y-1.5">
                      <button
                        type="button"
                        disabled
                        className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400 cursor-not-allowed"
                      >
                        <span>Checkout Not Linked Yet</span>
                      </button>
                      {envKey && (
                        <p className="text-[11px] font-mono text-center text-slate-500 dark:text-slate-400">
                          Set {envKey} in .env
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Optional Community & Repo Links */}
      {communityLinks.length > 0 && (
        <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white mb-4">
            Community &amp; Open-Source Links
          </h2>
          <div className="flex flex-wrap gap-3">
            {communityLinks.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:border-blue-400 dark:hover:border-blue-500 transition-colors"
                >
                  <Icon className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  <span>{link.label}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
                </a>
              );
            })}
          </div>
        </section>
      )}

      {/* Deploy Anywhere & White-Label */}
      <section aria-labelledby="deploy-heading" className="space-y-5">
        <div>
          <h2
            id="deploy-heading"
            className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white"
          >
            Deploy Anywhere (Open-Source &amp; White-Label)
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Rebrand using <span className="font-mono text-xs">VITE_BRAND_NAME</span> and{' '}
            <span className="font-mono text-xs">VITE_SITE_TAGLINE</span>, then ship to any container host.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {DEPLOY_TARGETS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 flex flex-col gap-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                    <Icon className="w-4.5 h-4.5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    {item.file}
                  </span>
                </div>
                <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed flex-1">
                  {item.detail}
                </p>
                <code className="block font-mono text-[11px] px-3 py-2 rounded-lg bg-slate-100 dark:bg-slate-950 text-slate-800 dark:text-slate-200 border border-slate-200/80 dark:border-slate-800 overflow-x-auto">
                  {item.command}
                </code>
              </div>
            );
          })}
        </div>
      </section>

      {/* 30-Day Launch Checklist */}
      <section
        aria-labelledby="launch-heading"
        className="rounded-3xl bg-slate-900 text-slate-100 dark:bg-slate-900/90 border border-slate-800 p-6 sm:p-8 space-y-6"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 id="launch-heading" className="font-display text-xl sm:text-2xl font-bold text-white">
              Recommended 30-Day Launch Checklist
            </h2>
            <p className="text-sm text-slate-300">
              Practical steps for independent educators and coaching teams launching {SITE_CONFIG.brandName}.
            </p>
          </div>
          <span className="font-mono text-xs text-blue-300 whitespace-nowrap">
            MIT License · Keep 100% Revenue
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {LAUNCH_CHECKLIST.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl bg-slate-800/80 border border-slate-700/80 p-5 space-y-2"
            >
              <span className="font-mono text-xs font-semibold text-blue-400">STEP {item.step}</span>
              <h3 className="font-display text-base font-bold text-white">{item.title}</h3>
              <p className="text-xs text-slate-300 leading-relaxed">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
