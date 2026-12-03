import {Maximize2} from 'lucide-react';
import {motion} from 'motion/react';
import {ScreenshotAsset} from '../data/siteConfig';
import {EASE_SMOOTH, VIEWPORT_CONFIG} from './MotionPrimitives';

interface PhoneFrameProps {
  screenshot: ScreenshotAsset;
  onInspect: (screenshot: ScreenshotAsset) => void;
  variant?: 'navy' | 'light-contrast';
  priority?: boolean;
  compact?: boolean;
}

export function PhoneFrame({
  screenshot,
  onInspect,
  variant = 'navy',
  priority = false,
  compact = false,
}: PhoneFrameProps) {
  const isDarkThemeShot = screenshot.theme === 'Black & White Theme';

  return (
    <motion.button
      type="button"
      onClick={() => onInspect(screenshot)}
      initial={{opacity: 0, scale: 0.94, y: 18}}
      whileInView={{
        opacity: 1,
        scale: 1,
        y: 0,
        transition: {duration: 0.5, ease: EASE_SMOOTH},
      }}
      viewport={VIEWPORT_CONFIG}
      whileHover={{y: -5, scale: 1.015, transition: {duration: 0.2, ease: EASE_SMOOTH}}}
      whileTap={{scale: 0.985}}
      aria-label={`Open full-size preview of ${screenshot.theme} — ${screenshot.title}`}
      className={`group relative mx-auto block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] focus-visible:ring-offset-4 focus-visible:ring-offset-[#050B18] rounded-[2.25rem] ${
        compact ? 'max-w-[260px]' : 'max-w-[300px] sm:max-w-[315px]'
      }`}
    >
      {/* Subtle outer halo */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -inset-3 rounded-[2.75rem] opacity-0 transition-opacity duration-300 group-hover:opacity-100 blur-xl ${
          isDarkThemeShot
            ? 'bg-sky-500/25'
            : variant === 'light-contrast'
              ? 'bg-blue-400/25'
              : 'bg-[#0091FF]/28'
        }`}
      />

      {/* Device Bezel */}
      <div className="relative rounded-[2.25rem] border border-slate-700/80 bg-[#0A101E] p-2.5 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.75)] transition-colors duration-200 group-hover:border-sky-500/50">
        {/* Top Speaker Bar */}
        <div className="mx-auto mb-2 flex h-3 w-20 items-center justify-center rounded-full bg-slate-900/90 border border-slate-800/80">
          <span className="h-1 w-8 rounded-full bg-slate-700/80" />
        </div>

        {/* Screen Container preserving original portrait ratio */}
        <div className="relative overflow-hidden rounded-[1.55rem] bg-slate-950 ring-1 ring-white/10">
          <img
            src={screenshot.src}
            alt={screenshot.alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            referrerPolicy="no-referrer"
            className="block h-auto w-full object-contain select-none transition-transform duration-300 ease-out group-hover:scale-[1.02]"
          />

          {/* Hover Inspect Indicator */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-slate-950/90 via-slate-950/50 to-transparent px-3.5 pb-3 pt-8 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
            <span className="text-xs font-medium text-white truncate pr-2">
              {screenshot.theme}
            </span>
            <span className="inline-flex items-center gap-1 rounded-md bg-white/15 px-2 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
              <Maximize2 className="h-3 w-3" />
              Enlarge
            </span>
          </div>
        </div>
      </div>
    </motion.button>
  );
}
