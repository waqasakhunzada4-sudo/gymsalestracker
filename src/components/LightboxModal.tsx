import {ChevronLeft, ChevronRight, X} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {useEffect} from 'react';
import {ScreenshotAsset} from '../data/siteConfig';
import {EASE_SMOOTH} from './MotionPrimitives';

interface LightboxModalProps {
  active: ScreenshotAsset | null;
  all: ScreenshotAsset[];
  onClose: () => void;
  onSelect: (shot: ScreenshotAsset) => void;
}

export function LightboxModal({active, all, onClose, onSelect}: LightboxModalProps) {
  useEffect(() => {
    if (!active) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        const idx = all.findIndex((item) => item.id === active.id);
        if (idx !== -1) onSelect(all[(idx + 1) % all.length]);
      } else if (e.key === 'ArrowLeft') {
        const idx = all.findIndex((item) => item.id === active.id);
        if (idx !== -1) onSelect(all[(idx - 1 + all.length) % all.length]);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [active, all, onClose, onSelect]);

  const currentIdx = active ? all.findIndex((item) => item.id === active.id) : -1;
  const goPrev = () => {
    if (currentIdx !== -1) onSelect(all[(currentIdx - 1 + all.length) % all.length]);
  };
  const goNext = () => {
    if (currentIdx !== -1) onSelect(all[(currentIdx + 1) % all.length]);
  };

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${active.theme} — ${active.title}`}
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          exit={{opacity: 0}}
          transition={{duration: 0.22}}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#030711]/90 p-4 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{opacity: 0, scale: 0.94, y: 12}}
            animate={{opacity: 1, scale: 1, y: 0}}
            exit={{opacity: 0, scale: 0.95, y: 10}}
            transition={{duration: 0.26, ease: EASE_SMOOTH}}
            className="relative flex max-h-[94vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-700/70 bg-[#0A1328] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between gap-4 border-b border-slate-800 px-5 py-3.5">
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-xs text-sky-400">
                  <span>{active.theme}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-slate-400">
                    {currentIdx + 1} of {all.length}
                  </span>
                </div>
                <h3 className="truncate font-display text-base font-semibold text-white">
                  {active.title}
                </h3>
              </div>

              <motion.button
                type="button"
                whileHover={{scale: 1.05}}
                whileTap={{scale: 0.94}}
                onClick={onClose}
                aria-label="Close preview"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-700 bg-slate-900/70 text-slate-300 transition-colors hover:bg-slate-800 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <X className="h-5 w-5" />
              </motion.button>
            </div>

            {/* Screenshot Stage */}
            <div className="relative flex flex-1 items-center justify-center overflow-auto bg-[#050B18] p-4 sm:p-6">
              <motion.button
                type="button"
                whileHover={{scale: 1.06}}
                whileTap={{scale: 0.94}}
                onClick={goPrev}
                aria-label="Previous screenshot"
                className="absolute left-3 top-1/2 z-10 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-700/80 bg-[#0A1328]/90 text-slate-200 transition-colors hover:border-sky-400 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <ChevronLeft className="h-5 w-5" />
              </motion.button>

              <AnimatePresence mode="wait">
                <motion.img
                  key={active.id}
                  src={active.src}
                  alt={active.alt}
                  referrerPolicy="no-referrer"
                  initial={{opacity: 0, scale: 0.97}}
                  animate={{opacity: 1, scale: 1}}
                  exit={{opacity: 0, scale: 0.97}}
                  transition={{duration: 0.22, ease: EASE_SMOOTH}}
                  className="max-h-[68vh] w-auto rounded-xl border border-slate-800 object-contain shadow-2xl"
                />
              </AnimatePresence>

              <motion.button
                type="button"
                whileHover={{scale: 1.06}}
                whileTap={{scale: 0.94}}
                onClick={goNext}
                aria-label="Next screenshot"
                className="absolute right-3 top-1/2 z-10 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-700/80 bg-[#0A1328]/90 text-slate-200 transition-colors hover:border-sky-400 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <ChevronRight className="h-5 w-5" />
              </motion.button>
            </div>

            {/* Caption */}
            <div className="border-t border-slate-800 bg-[#0A1328] px-5 py-3.5 text-sm text-slate-300">
              {active.caption}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
