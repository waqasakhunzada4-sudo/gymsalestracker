import {Download, Maximize2} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {useState} from 'react';
import {
  EASE_SMOOTH,
  MotionCard,
  RevealGroup,
  RevealItem,
  VIEWPORT_CONFIG,
} from '../components/MotionPrimitives';
import {PhoneFrame} from '../components/PhoneFrame';
import {AppRoute, SCREENSHOTS, ScreenshotAsset} from '../data/siteConfig';

interface AppPreviewPageProps {
  onNavigate: (route: AppRoute) => void;
  onInspect: (shot: ScreenshotAsset) => void;
}

const WHITE_THEME_SHOTS: ScreenshotAsset[] = [
  SCREENSHOTS.whiteSignUp,
  SCREENSHOTS.whiteDashboard,
  SCREENSHOTS.whiteMembers,
];

const DARK_THEME_SHOTS: ScreenshotAsset[] = [
  SCREENSHOTS.darkDashboard,
  SCREENSHOTS.darkMembers,
];

const FILTER_OPTIONS: {id: 'all' | 'white' | 'dark'; label: string}[] = [
  {id: 'all', label: 'All Screens (5)'},
  {id: 'white', label: 'White Theme (3)'},
  {id: 'dark', label: 'Black & White (2)'},
];

export function AppPreviewPage({onNavigate, onInspect}: AppPreviewPageProps) {
  const [filter, setFilter] = useState<'all' | 'white' | 'dark'>('all');

  const showWhite = filter === 'all' || filter === 'white';
  const showDark = filter === 'all' || filter === 'dark';

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <RevealItem className="max-w-2xl space-y-3">
          <div className="text-xs font-medium text-sky-400">
            Actual Application Screenshots · Click Any Screen to Enlarge
          </div>
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            App Preview Gallery
          </h1>
          <p className="text-base leading-relaxed text-slate-300">
            Every screen below is an authentic screenshot captured directly from Gym Sales Tracker
            across both the White Theme and the Black &amp; White Theme.
          </p>
        </RevealItem>

        {/* Animated Interactive Filter Tabs */}
        <div
          role="group"
          aria-label="Filter screenshots by app theme"
          className="inline-flex self-start rounded-xl border border-slate-800 bg-[#0A1328] p-1"
        >
          {FILTER_OPTIONS.map((opt) => {
            const isActive = filter === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setFilter(opt.id)}
                className={`relative rounded-lg px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
                  isActive ? 'text-white' : 'text-slate-300 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="preview-filter-pill"
                    transition={{type: 'spring', stiffness: 400, damping: 32}}
                    className="absolute inset-0 rounded-lg bg-[#0091FF] shadow-sm"
                  />
                )}
                <span className="relative z-10">{opt.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Section A: White Theme Preview */}
      <AnimatePresence mode="popLayout">
        {showWhite && (
          <motion.section
            key="white-theme-section"
            initial={{opacity: 0, y: 16}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: -12}}
            transition={{duration: 0.35, ease: EASE_SMOOTH}}
            className="mt-14 space-y-6"
          >
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <h2 className="font-display text-2xl font-bold text-white">
                  A. White Theme Preview
                </h2>
                <p className="mt-1 text-sm text-slate-400">
                  Clean daylight interface for bright gym reception desks.
                </p>
              </div>
              <span className="text-xs text-slate-400 tabular-nums">3 Screens</span>
            </div>

            <RevealGroup stagger={0.1} className="grid gap-8 md:grid-cols-3">
              {WHITE_THEME_SHOTS.map((shot, idx) => (
                <MotionCard
                  key={shot.id}
                  highlightGlow
                  delay={idx * 0.09}
                  className="flex flex-col rounded-2xl border border-slate-800/90 bg-[#0A1328]/70 p-6 hover:border-sky-500/45"
                >
                  <article className="flex flex-1 flex-col">
                    <PhoneFrame screenshot={shot} onInspect={onInspect} compact />
                    <div className="mt-6 flex-1 space-y-2">
                      <div className="text-xs text-sky-400">
                        {shot.theme} · {shot.screen}
                      </div>
                      <h3 className="font-display text-lg font-semibold text-white">
                        {shot.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-slate-300">{shot.caption}</p>
                    </div>
                    <motion.button
                      type="button"
                      whileHover={{x: 2}}
                      onClick={() => onInspect(shot)}
                      className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-sky-400 hover:text-sky-300"
                    >
                      <Maximize2 className="h-3.5 w-3.5" />
                      Inspect Full Size
                    </motion.button>
                  </article>
                </MotionCard>
              ))}
            </RevealGroup>
          </motion.section>
        )}

        {/* Section B: Black & White Theme Preview */}
        {showDark && (
          <motion.section
            key="dark-theme-section"
            initial={{opacity: 0, y: 16}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: -12}}
            transition={{duration: 0.35, ease: EASE_SMOOTH}}
            className="mt-16 space-y-6"
          >
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <h2 className="font-display text-2xl font-bold text-white">
                  B. Black &amp; White Theme Preview
                </h2>
                <p className="mt-1 text-sm text-slate-400">
                  High-contrast dark interface engineered for low-light environments and reduced
                  glare.
                </p>
              </div>
              <span className="text-xs text-slate-400 tabular-nums">2 Screens</span>
            </div>

            <RevealGroup stagger={0.12} className="grid gap-8 md:grid-cols-2">
              {DARK_THEME_SHOTS.map((shot, idx) => (
                <MotionCard
                  key={shot.id}
                  highlightGlow
                  delay={idx * 0.1}
                  className="rounded-2xl border border-slate-800/90 bg-[#0A1328]/70 p-7 hover:border-sky-500/45"
                >
                  <article className="flex flex-col items-center sm:flex-row sm:items-start sm:gap-7">
                    <div className="w-full max-w-[240px] shrink-0">
                      <PhoneFrame screenshot={shot} onInspect={onInspect} compact />
                    </div>
                    <div className="mt-5 space-y-3 sm:mt-2">
                      <div className="text-xs text-sky-400">
                        {shot.theme} · {shot.screen}
                      </div>
                      <h3 className="font-display text-xl font-semibold text-white">
                        {shot.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-slate-300">{shot.caption}</p>
                      <motion.button
                        type="button"
                        whileHover={{x: 2}}
                        onClick={() => onInspect(shot)}
                        className="inline-flex items-center gap-1.5 pt-2 text-xs font-semibold text-sky-400 hover:text-sky-300"
                      >
                        <Maximize2 className="h-3.5 w-3.5" />
                        Inspect Full Size
                      </motion.button>
                    </div>
                  </article>
                </MotionCard>
              ))}
            </RevealGroup>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Bottom CTA */}
      <motion.div
        initial={{opacity: 0, y: 20}}
        whileInView={{opacity: 1, y: 0}}
        viewport={VIEWPORT_CONFIG}
        transition={{duration: 0.55, ease: EASE_SMOOTH}}
        className="mt-16 flex flex-col items-start justify-between gap-6 rounded-2xl border border-sky-500/30 bg-[#0A1530] p-8 sm:flex-row sm:items-center"
      >
        <div className="space-y-1.5">
          <h2 className="font-display text-xl font-bold text-white">
            Ready to try Gym Sales Tracker on Android?
          </h2>
          <p className="text-sm text-slate-300">
            Proceed to the Download page for APK status, installation steps, and account setup.
          </p>
        </div>
        <motion.a
          whileHover={{y: -2, scale: 1.02}}
          whileTap={{scale: 0.97}}
          href="/download"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/download');
          }}
          className="btn-shiny-blue inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-xl px-6 py-2.5 text-sm font-semibold text-white whitespace-nowrap"
        >
          <Download className="h-4 w-4" />
          Go to Download Page
        </motion.a>
      </motion.div>
    </div>
  );
}
