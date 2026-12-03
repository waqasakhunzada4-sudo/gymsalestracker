import {ArrowRight, Download, LayoutDashboard, Smartphone, UserPlus, Users} from 'lucide-react';
import {motion, useScroll, useSpring} from 'motion/react';
import {useRef} from 'react';
import {EASE_SMOOTH, MotionCard, RevealItem, VIEWPORT_CONFIG} from '../components/MotionPrimitives';
import {PhoneFrame} from '../components/PhoneFrame';
import {AppRoute, SCREENSHOTS, ScreenshotAsset} from '../data/siteConfig';

interface HowItWorksPageProps {
  onNavigate: (route: AppRoute) => void;
  onInspect: (shot: ScreenshotAsset) => void;
}

const STEPS = [
  {
    number: '01.',
    title: 'Download & Install the Android App',
    detail:
      'Visit the Download App page to get the Gym Sales Tracker Android APK and follow the simple 5-step Android installation guide.',
    routeLabel: 'Go to Download Page',
    route: '/download' as AppRoute,
    icon: Smartphone,
  },
  {
    number: '02.',
    title: 'Create Your Owner Account',
    detail:
      'Open GST, select your preferred language (English or اردو), switch to the Sign Up tab, enter your Full Name, Phone Number, Email Address, and Password, then tap Create Owner Account.',
    routeLabel: 'View Registration Guide',
    route: '/download' as AppRoute,
    icon: UserPlus,
  },
  {
    number: '03.',
    title: 'Add Members & Plans',
    detail:
      'Tap + Add Member from the Dashboard or Members tab to register your gym members along with their contact number, plan, and expiry schedule.',
    routeLabel: 'See App Screens',
    route: '/app-preview' as AppRoute,
    icon: Users,
  },
  {
    number: '04.',
    title: 'Track Check-ins, Revenue & Overdue Fees',
    detail:
      'Record daily check-ins, filter members by Paid, Pending, Overdue, or Expiring Soon, and review Monthly Revenue and Expenses on your Dashboard.',
    routeLabel: 'Explore Features',
    route: '/features' as AppRoute,
    icon: LayoutDashboard,
  },
];

export function HowItWorksPage({onNavigate, onInspect}: HowItWorksPageProps) {
  const stepsContainerRef = useRef<HTMLDivElement>(null);
  const {scrollYProgress} = useScroll({
    target: stepsContainerRef,
    offset: ['start 80%', 'end 65%'],
  });
  const lineScaleY = useSpring(scrollYProgress, {stiffness: 140, damping: 24, restDelta: 0.001});

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <RevealItem className="max-w-3xl space-y-4">
        <div className="text-xs font-medium text-sky-400">Workflow · Getting Up and Running</div>
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          How Gym Sales Tracker Works
        </h1>
        <p className="text-base leading-relaxed text-slate-300">
          Go from installation to managing members, daily check-ins, and monthly dues in four
          clear steps.
        </p>
      </RevealItem>

      <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:items-start">
        {/* Steps with Animated Vertical Progress Line */}
        <div ref={stepsContainerRef} className="relative lg:col-span-7 pl-8 sm:pl-11">
          {/* Background track */}
          <div
            aria-hidden="true"
            className="absolute bottom-24 left-3.5 top-6 w-px bg-slate-800 sm:left-4.5"
          />
          {/* Scroll-animated glowing progress line */}
          <motion.div
            aria-hidden="true"
            style={{scaleY: lineScaleY, originY: 0}}
            className="absolute bottom-24 left-3.5 top-6 w-0.5 rounded-full bg-gradient-to-b from-[#38BDF8] via-[#0091FF] to-blue-600 shadow-[0_0_12px_rgba(0,145,255,0.65)] sm:left-4.5"
          />

          <div className="space-y-6">
            {STEPS.map((step, idx) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.number}
                  initial={{opacity: 0, x: -18}}
                  whileInView={{opacity: 1, x: 0}}
                  viewport={VIEWPORT_CONFIG}
                  transition={{duration: 0.5, delay: idx * 0.08, ease: EASE_SMOOTH}}
                  className="relative"
                >
                  {/* Animated Step Node Icon on Timeline */}
                  <motion.div
                    initial={{scale: 0.6, opacity: 0}}
                    whileInView={{scale: 1, opacity: 1}}
                    viewport={VIEWPORT_CONFIG}
                    transition={{duration: 0.4, delay: idx * 0.08 + 0.1, ease: EASE_SMOOTH}}
                    className="absolute -left-8 top-6 flex h-7 w-7 items-center justify-center rounded-full border border-sky-500/60 bg-[#08132A] text-sky-400 shadow-[0_0_15px_rgba(0,145,255,0.3)] sm:-left-11 sm:h-9 sm:w-9"
                  >
                    <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  </motion.div>

                  <MotionCard
                    staggerChild={false}
                    highlightGlow
                    className="rounded-2xl border border-slate-800/90 bg-[#0A1328]/80 p-6 sm:p-7 hover:border-sky-500/45"
                  >
                    <div className="space-y-2">
                      <div className="font-mono text-sm font-semibold text-sky-400">
                        {step.number}
                      </div>
                      <h2 className="font-display text-xl font-bold text-white">{step.title}</h2>
                      <p className="text-sm leading-relaxed text-slate-300">{step.detail}</p>
                    </div>
                    <div className="mt-4">
                      <a
                        href={step.route}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(step.route);
                        }}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-400 transition-transform duration-150 hover:translate-x-1 hover:text-sky-300"
                      >
                        {step.routeLabel}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </MotionCard>
                </motion.div>
              );
            })}
          </div>

          <RevealItem delay={0.15} className="pt-8">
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
              Download Gym Sales Tracker
            </motion.a>
          </RevealItem>
        </div>

        {/* Visual Companion */}
        <div className="lg:col-span-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
          <RevealItem delay={0.08} className="flex flex-col items-center rounded-2xl border border-slate-800 bg-[#081022] p-6">
            <PhoneFrame screenshot={SCREENSHOTS.whiteSignUp} onInspect={onInspect} compact />
            <p className="mt-4 text-center text-xs text-slate-400">
              Step 02: Owner Sign Up Screen (White Theme)
            </p>
          </RevealItem>
          <RevealItem delay={0.16} className="flex flex-col items-center rounded-2xl border border-slate-800 bg-[#081022] p-6">
            <PhoneFrame screenshot={SCREENSHOTS.whiteDashboard} onInspect={onInspect} compact />
            <p className="mt-4 text-center text-xs text-slate-400">
              Step 04: Main Operations Dashboard
            </p>
          </RevealItem>
        </div>
      </div>
    </div>
  );
}
