import {
  ArrowRight,
  BellRing,
  CheckCircle2,
  Download,
  Globe,
  MessageCircle,
  ShieldCheck,
  Users,
  Wallet,
  WifiOff,
} from 'lucide-react';
import {AnimatePresence, motion, useScroll, useTransform} from 'motion/react';
import {useRef, useState} from 'react';
import {
  AmbientBlueBackdrop,
  EASE_SMOOTH,
  FloatingDevice,
  MotionCard,
  RevealGroup,
  RevealItem,
  StaggerChild,
  VIEWPORT_CONFIG,
} from '../components/MotionPrimitives';
import {PhoneFrame} from '../components/PhoneFrame';
import {AppRoute, BRAND, PRICING, SCREENSHOTS, ScreenshotAsset} from '../data/siteConfig';

interface HomePageProps {
  onNavigate: (route: AppRoute) => void;
  onInspect: (shot: ScreenshotAsset) => void;
}

const KEY_CAPABILITIES = [
  {
    index: '01.',
    title: 'Real-Time Gym Operations Dashboard',
    description:
      'Monitor Active Members, Total Registered, New This Month, Monthly Revenue, Pending Dues, Today’s Check-ins, Expired memberships, and Expenses from one clear screen.',
    meta: 'Today · This Week · This Month filters',
    icon: Users,
  },
  {
    index: '02.',
    title: 'Member Directory & Fee Recovery',
    description:
      'Search members instantly by name or phone number, filter by Active, Paid, Pending, Overdue, Expired, or Left status, and identify Expiring Soon accounts before renewals lapse.',
    meta: 'Sort by Name · Expiry Date · Join Date · Due',
    icon: Wallet,
  },
  {
    index: '03.',
    title: 'Offline-First Speed & Reliability',
    description:
      'Built for busy front desks where internet connections can drop. Keep daily check-ins, member records, and fee entries moving without interruption.',
    meta: 'Offline-first gym operations & sales',
    icon: WifiOff,
  },
  {
    index: '04.',
    title: 'English & اردو Interface + Dual Themes',
    description:
      'Switch between English and اردو directly inside the app header, and work comfortably in either the crisp White theme or high-contrast Black & White dark theme.',
    meta: 'English · اردو · Light & Dark themes',
    icon: Globe,
  },
];

const HERO_STRIP_ITEMS = [
  {
    kicker: 'Member Control',
    title: 'Active, Expired & Left',
    body: 'Track every member status and plan expiry date from one searchable directory.',
  },
  {
    kicker: 'Daily Attendance',
    title: 'Today’s Check-ins',
    body: 'Record front-desk member check-ins quickly and view daily totals on the dashboard.',
  },
  {
    kicker: 'Revenue & Dues',
    title: 'Rs. Fees & Expenses',
    body: 'See Monthly Revenue, Pending Dues, Overdue balances, and gym Expenses at a glance.',
  },
  {
    kicker: 'Bilingual Access',
    title: 'English & اردو',
    body: 'Instant one-tap language switching so owners and staff can operate comfortably.',
  },
];

export function HomePage({onNavigate, onInspect}: HomePageProps) {
  const [heroTheme, setHeroTheme] = useState<'white' | 'dark'>('white');
  const heroRef = useRef<HTMLElement>(null);
  const {scrollYProgress} = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const phoneParallaxY = useTransform(scrollYProgress, [0, 1], [0, 36]);
  const decorParallaxY = useTransform(scrollYProgress, [0, 1], [0, -28]);

  const activeHeroShot =
    heroTheme === 'white' ? SCREENSHOTS.whiteDashboard : SCREENSHOTS.darkDashboard;

  return (
    <div className="overflow-x-clip">
      {/* Hero Section */}
      <section
        ref={heroRef}
        className="relative overflow-hidden border-b border-slate-800/70 bg-[#050B18] bg-navy-grid"
      >
        <AmbientBlueBackdrop />

        {/* Subtle geometric orbital accent behind hero mockup */}
        <motion.div
          style={{y: decorParallaxY}}
          aria-hidden="true"
          className="pointer-events-none absolute right-[8%] top-20 hidden h-[420px] w-[420px] rounded-full border border-sky-400/10 lg:block"
        >
          <motion.div
            animate={{rotate: 360}}
            transition={{duration: 42, repeat: Infinity, ease: 'linear'}}
            className="h-full w-full rounded-full border border-dashed border-sky-400/10"
          />
        </motion.div>

        <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left Copy Column with Line-by-Line & Sequential Reveals */}
            <div className="lg:col-span-7 space-y-6">
              <motion.div
                initial={{opacity: 0, y: 12}}
                whileInView={{opacity: 1, y: 0}}
                viewport={VIEWPORT_CONFIG}
                transition={{duration: 0.45, ease: EASE_SMOOTH}}
                className="text-xs font-medium tracking-wide text-sky-400"
              >
                Gym Sales Tracker (GST) · Android Gym Management App
              </motion.div>

              <h1 className="font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
                <span className="block overflow-hidden">
                  <motion.span
                    className="block"
                    initial={{y: '100%', opacity: 0}}
                    whileInView={{y: 0, opacity: 1}}
                    viewport={VIEWPORT_CONFIG}
                    transition={{duration: 0.58, delay: 0.06, ease: EASE_SMOOTH}}
                  >
                    Manage Your Gym Smarter.
                  </motion.span>
                </span>
                <span className="block overflow-hidden">
                  <motion.span
                    className="block bg-gradient-to-r from-white via-sky-100 to-sky-300 bg-clip-text text-transparent"
                    initial={{y: '100%', opacity: 0}}
                    whileInView={{y: 0, opacity: 1}}
                    viewport={VIEWPORT_CONFIG}
                    transition={{duration: 0.58, delay: 0.18, ease: EASE_SMOOTH}}
                  >
                    Grow Your Business Faster.
                  </motion.span>
                </span>
              </h1>

              <motion.p
                initial={{opacity: 0, y: 16}}
                whileInView={{opacity: 1, y: 0}}
                viewport={VIEWPORT_CONFIG}
                transition={{duration: 0.55, delay: 0.28, ease: EASE_SMOOTH}}
                className="max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg"
              >
                Manage gym members, track attendance, monitor fees and payments, and keep your gym
                organized with Gym Sales Tracker.
              </motion.p>

              {/* Sequential CTA Group */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT_CONFIG}
                variants={{
                  hidden: {},
                  visible: {transition: {staggerChildren: 0.09, delayChildren: 0.36}},
                }}
                className="flex flex-wrap items-center gap-3.5 pt-2"
              >
                <motion.a
                  variants={{
                    hidden: {opacity: 0, y: 14},
                    visible: {opacity: 1, y: 0, transition: {duration: 0.42, ease: EASE_SMOOTH}},
                  }}
                  whileHover={{y: -2, scale: 1.02}}
                  whileTap={{scale: 0.97}}
                  href="/download"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/download');
                  }}
                  className="btn-shiny-blue inline-flex min-h-[46px] items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white whitespace-nowrap transition-shadow focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
                >
                  <Download className="h-4 w-4" />
                  Download App
                </motion.a>

                <motion.a
                  variants={{
                    hidden: {opacity: 0, y: 14},
                    visible: {opacity: 1, y: 0, transition: {duration: 0.42, ease: EASE_SMOOTH}},
                  }}
                  whileHover={{y: -2}}
                  whileTap={{scale: 0.97}}
                  href="/features"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/features');
                  }}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-slate-700 bg-[#0A1328]/90 px-5 py-3 text-sm font-semibold text-slate-100 whitespace-nowrap transition-colors duration-150 hover:border-sky-500/60 hover:bg-[#0E1A35] focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  Explore Features
                  <ArrowRight className="h-4 w-4 text-sky-400" />
                </motion.a>

                <motion.a
                  variants={{
                    hidden: {opacity: 0, y: 14},
                    visible: {opacity: 1, y: 0, transition: {duration: 0.42, ease: EASE_SMOOTH}},
                  }}
                  whileHover={{y: -2}}
                  whileTap={{scale: 0.97}}
                  href={BRAND.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-slate-800 bg-transparent px-5 py-3 text-sm font-medium text-slate-300 whitespace-nowrap transition-colors duration-150 hover:border-slate-700 hover:bg-slate-900/60 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  <MessageCircle className="h-4 w-4 text-sky-400" />
                  Contact on WhatsApp
                </motion.a>
              </motion.div>

              {/* Clean unboxed product facts */}
              <motion.div
                initial={{opacity: 0, y: 10}}
                whileInView={{opacity: 1, y: 0}}
                viewport={VIEWPORT_CONFIG}
                transition={{duration: 0.5, delay: 0.45, ease: EASE_SMOOTH}}
                className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-3 text-xs text-slate-400"
              >
                <span>Offline-First Operations</span>
                <span aria-hidden="true">·</span>
                <span>English &amp; اردو Built-In</span>
                <span aria-hidden="true">·</span>
                <span>White &amp; Black-and-White Themes</span>
              </motion.div>
            </div>

            {/* Right Real Dashboard Screenshot Column with Parallax & Theme Switch */}
            <motion.div
              style={{y: phoneParallaxY}}
              initial={{opacity: 0, scale: 0.95, y: 20}}
              whileInView={{opacity: 1, scale: 1, y: 0}}
              viewport={VIEWPORT_CONFIG}
              transition={{duration: 0.65, delay: 0.14, ease: EASE_SMOOTH}}
              className="lg:col-span-5 flex flex-col items-center"
            >
              {/* Animated Theme Switcher for genuine screenshot */}
              <div
                role="group"
                aria-label="Preview dashboard theme"
                className="mb-5 inline-flex items-center gap-1 rounded-xl border border-slate-800 bg-[#0A1328] p-1"
              >
                {(['white', 'dark'] as const).map((mode) => {
                  const active = heroTheme === mode;
                  return (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setHeroTheme(mode)}
                      className={`relative rounded-lg px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                        active ? 'text-white' : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="hero-theme-pill"
                          transition={{type: 'spring', stiffness: 380, damping: 30}}
                          className="absolute inset-0 rounded-lg bg-[#0091FF] shadow-sm"
                        />
                      )}
                      <span className="relative z-10">
                        {mode === 'white' ? 'White Theme' : 'Black & White Theme'}
                      </span>
                    </button>
                  );
                })}
              </div>

              <FloatingDevice className="w-full flex justify-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeHeroShot.id}
                    initial={{opacity: 0, scale: 0.96, y: 8}}
                    animate={{opacity: 1, scale: 1, y: 0}}
                    exit={{opacity: 0, scale: 0.96, y: -8}}
                    transition={{duration: 0.28, ease: EASE_SMOOTH}}
                    className="w-full"
                  >
                    <PhoneFrame screenshot={activeHeroShot} onInspect={onInspect} priority />
                  </motion.div>
                </AnimatePresence>
              </FloatingDevice>

              <p className="mt-4 text-center text-xs text-slate-400">
                Actual {activeHeroShot.theme} Dashboard · Click screen to enlarge
              </p>
            </motion.div>
          </div>

          {/* 4-Column Capability Strip below hero split */}
          <RevealGroup
            stagger={0.09}
            className="mt-14 grid gap-4 border-t border-slate-800/80 pt-10 sm:grid-cols-2 lg:grid-cols-4"
          >
            {HERO_STRIP_ITEMS.map((item, idx) => (
              <MotionCard
                key={item.kicker}
                highlightGlow
                delay={idx * 0.08}
                className="rounded-xl border border-slate-800/80 bg-[#0A1328]/75 p-5 hover:border-sky-500/40"
              >
                <div className="text-xs font-medium text-sky-400">{item.kicker}</div>
                <div className="mt-1.5 font-display text-lg font-semibold text-white">
                  {item.title}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">{item.body}</p>
              </MotionCard>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Core Capabilities Section */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <RevealItem className="max-w-2xl space-y-3">
            <div className="text-xs font-medium text-sky-400">Built for Daily Gym Operations</div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-4xl">
              Everything required to run your gym desk without spreadsheets
            </h2>
          </RevealItem>
          <RevealItem delay={0.1}>
            <motion.a
              whileHover={{x: 3}}
              href="/features"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/features');
              }}
              className="inline-flex items-center gap-2 text-sm font-semibold text-sky-400 hover:text-sky-300 whitespace-nowrap"
            >
              View all 8 features
              <ArrowRight className="h-4 w-4" />
            </motion.a>
          </RevealItem>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-center">
          {/* Staggered editorial capability list */}
          <RevealGroup stagger={0.1} className="lg:col-span-7 space-y-4">
            {KEY_CAPABILITIES.map((cap, idx) => {
              const Icon = cap.icon;
              return (
                <MotionCard
                  key={cap.index}
                  highlightGlow
                  delay={idx * 0.07}
                  className="rounded-2xl border border-slate-800/80 bg-[#0A1328]/70 p-6 hover:border-sky-500/45"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-sky-500/30 bg-[#0091FF]/10 text-sky-400 transition-transform duration-200 group-hover:scale-110 group-hover:rotate-6">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="space-y-1.5">
                      <h3 className="font-display text-lg font-semibold text-white">
                        {cap.index} {cap.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-slate-300">{cap.description}</p>
                      <div className="pt-1 text-xs text-slate-400">{cap.meta}</div>
                    </div>
                  </div>
                </MotionCard>
              );
            })}
          </RevealGroup>

          {/* Genuine Members Screen Showcase sliding into position */}
          <motion.div
            initial={{opacity: 0, x: 28, scale: 0.97}}
            whileInView={{opacity: 1, x: 0, scale: 1}}
            viewport={VIEWPORT_CONFIG}
            transition={{duration: 0.65, ease: EASE_SMOOTH}}
            className="lg:col-span-5 flex flex-col items-center rounded-3xl border border-slate-800/80 bg-[#081022] p-8"
          >
            <PhoneFrame screenshot={SCREENSHOTS.whiteMembers} onInspect={onInspect} compact />
            <div className="mt-5 text-center space-y-1.5">
              <h3 className="font-display text-base font-semibold text-white">
                White Theme — Members Screen
              </h3>
              <p className="text-xs leading-relaxed text-slate-400 max-w-xs">
                Spot Expired, Overdue, and Expiring Soon memberships immediately with quick search
                and check-in controls.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Dual Theme Showcase Strip */}
      <section className="border-y border-slate-800/80 bg-[#071022]">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
          <RevealItem className="mx-auto max-w-2xl text-center space-y-3">
            <div className="text-xs font-medium text-sky-400">Actual Product Interface</div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-4xl">
              White &amp; Black-and-White App Themes Included
            </h2>
            <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
              Inspect genuine screenshots from Gym Sales Tracker. Every screen is captured directly
              from the application—click any device to inspect details full-screen.
            </p>
          </RevealItem>

          <RevealGroup stagger={0.11} className="mt-12 grid gap-8 md:grid-cols-3">
            {[SCREENSHOTS.whiteDashboard, SCREENSHOTS.darkDashboard, SCREENSHOTS.darkMembers].map(
              (shot, idx) => (
                <MotionCard
                  key={shot.id}
                  highlightGlow
                  delay={idx * 0.09}
                  className="flex flex-col items-center rounded-2xl border border-slate-800/80 bg-[#0A1328]/70 p-6 hover:border-sky-500/40"
                >
                  <PhoneFrame screenshot={shot} onInspect={onInspect} compact />
                  <div className="mt-5 text-center space-y-1">
                    <div className="text-xs text-sky-400">{shot.theme}</div>
                    <h3 className="font-display text-base font-semibold text-white">
                      {shot.title}
                    </h3>
                  </div>
                </MotionCard>
              ),
            )}
          </RevealGroup>

          <RevealItem delay={0.12} className="mt-10 text-center">
            <motion.a
              whileHover={{y: -2}}
              whileTap={{scale: 0.98}}
              href="/app-preview"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/app-preview');
              }}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-[#0A1328] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-sky-500/60 hover:bg-[#0E1A35]"
            >
              Open Full App Preview Gallery
              <ArrowRight className="h-4 w-4 text-sky-400" />
            </motion.a>
          </RevealItem>
        </div>
      </section>

      {/* Transparent Pricing & Getting Started Band */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <RevealGroup stagger={0.12} className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Pricing Card */}
          <StaggerChild className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#0A1328] p-8 transition-colors hover:border-sky-500/40">
            <div className="space-y-4">
              <div className="text-xs font-medium text-sky-400">Simple, Transparent Pricing</div>
              <h2 className="font-display text-2xl font-bold text-white">{PRICING.planName}</h2>
              <div className="space-y-3 border-y border-slate-800 py-5">
                <div className="flex items-baseline justify-between">
                  <span className="text-sm text-slate-300">First Payment</span>
                  <span className="font-mono text-2xl font-bold tabular-nums text-white">
                    {PRICING.firstPayment}
                  </span>
                </div>
                <div className="flex items-baseline justify-between">
                  <span className="text-sm text-slate-300">Monthly Fee</span>
                  <span className="font-mono text-xl font-semibold tabular-nums text-sky-400">
                    {PRICING.monthlyFee}{' '}
                    <span className="text-xs font-normal text-slate-400">/ month</span>
                  </span>
                </div>
              </div>
              <ul className="space-y-2.5 text-sm text-slate-300">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-sky-400" />
                  Member &amp; attendance management
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-sky-400" />
                  Fee, overdue &amp; expense tracking
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-sky-400" />
                  Offline-first Android workflow
                </li>
              </ul>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <motion.a
                whileHover={{y: -1.5}}
                whileTap={{scale: 0.97}}
                href="/pricing"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/pricing');
                }}
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-slate-700 bg-[#050B18] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-sky-500/60"
              >
                View Pricing Details
              </motion.a>
            </div>
          </StaggerChild>

          {/* Final CTA Card with gentle drifting ambient background */}
          <StaggerChild className="lg:col-span-7 relative flex flex-col justify-between overflow-hidden rounded-2xl border border-sky-500/30 bg-gradient-to-br from-[#0D1E42] via-[#091530] to-[#050B18] p-8 sm:p-10">
            <motion.div
              aria-hidden="true"
              animate={{
                scale: [1, 1.12, 1],
                opacity: [0.18, 0.28, 0.18],
              }}
              transition={{duration: 8, repeat: Infinity, ease: 'easeInOut'}}
              className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#0091FF] blur-3xl"
            />
            <div className="relative space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-medium text-sky-300">
                <ShieldCheck className="h-4 w-4" />
                Ready for Android Gym Owners
              </div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Get Started with Gym Sales Tracker Today
              </h2>
              <p className="max-w-lg text-sm leading-relaxed text-slate-300 sm:text-base">
                Follow our step-by-step installation and owner account creation guide on the
                Download page, or reach out directly on WhatsApp for onboarding assistance.
              </p>

              <div className="grid gap-3 pt-2 sm:grid-cols-2">
                <div className="rounded-xl border border-white/10 bg-white/5 p-4 transition-colors hover:border-sky-400/30">
                  <div className="flex items-center gap-2 text-xs font-semibold text-white">
                    <BellRing className="h-4 w-4 text-sky-400" />
                    Expiry &amp; Overdue Alerts
                  </div>
                  <p className="mt-1 text-xs text-slate-300">
                    Know exactly which members are Expiring Soon or Overdue.
                  </p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 p-4 transition-colors hover:border-sky-400/30">
                  <div className="flex items-center gap-2 text-xs font-semibold text-white">
                    <MessageCircle className="h-4 w-4 text-sky-400" />
                    Direct Owner Support
                  </div>
                  <p className="mt-1 text-xs text-slate-300">
                    WhatsApp {BRAND.whatsappIntl} &amp; Email {BRAND.email}
                  </p>
                </div>
              </div>
            </div>

            <div className="relative mt-8 flex flex-wrap items-center gap-3.5">
              <motion.a
                whileHover={{y: -2, scale: 1.02}}
                whileTap={{scale: 0.97}}
                href="/download"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/download');
                }}
                className="btn-shiny-blue inline-flex min-h-[46px] items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white"
              >
                <Download className="h-4 w-4" />
                Go to Download Page
              </motion.a>
              <motion.a
                whileHover={{y: -2}}
                whileTap={{scale: 0.97}}
                href={BRAND.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-slate-600/80 bg-[#050B18]/70 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-sky-400"
              >
                <MessageCircle className="h-4 w-4 text-sky-400" />
                Contact on WhatsApp
              </motion.a>
            </div>
          </StaggerChild>
        </RevealGroup>
      </section>
    </div>
  );
}
