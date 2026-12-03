import {Menu, X} from 'lucide-react';
import {AnimatePresence, motion, useMotionValueEvent, useScroll} from 'motion/react';
import {useState} from 'react';
import {AppRoute, BRAND} from '../data/siteConfig';
import {EASE_SMOOTH} from './MotionPrimitives';

interface NavbarProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
}

const DESKTOP_LINKS: {label: string; route: AppRoute}[] = [
  {label: 'Features', route: '/features'},
  {label: 'How It Works', route: '/how-it-works'},
  {label: 'App Preview', route: '/app-preview'},
  {label: 'Pricing', route: '/pricing'},
  {label: 'Contact', route: '/contact'},
];

const MOBILE_LINKS: {label: string; route: AppRoute}[] = [
  {label: 'Home', route: '/'},
  {label: 'Features', route: '/features'},
  {label: 'How It Works', route: '/how-it-works'},
  {label: 'App Preview', route: '/app-preview'},
  {label: 'Pricing', route: '/pricing'},
  {label: 'FAQ', route: '/faq'},
  {label: 'Contact', route: '/contact'},
];

export function Navbar({currentRoute, onNavigate}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const {scrollY} = useScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setScrolled(latest > 18);
  });

  const handleNav = (route: AppRoute) => {
    setMobileOpen(false);
    onNavigate(route);
  };

  return (
    <motion.header
      initial={false}
      animate={{
        backgroundColor: scrolled ? 'rgba(5, 11, 24, 0.96)' : 'rgba(5, 11, 24, 0.78)',
        borderColor: scrolled ? 'rgba(56, 189, 248, 0.18)' : 'rgba(30, 41, 59, 0.75)',
        boxShadow: scrolled
          ? '0 10px 30px -12px rgba(2, 8, 23, 0.85)'
          : '0 0 0 0 rgba(0, 0, 0, 0)',
      }}
      transition={{duration: 0.25, ease: EASE_SMOOTH}}
      className="sticky top-0 z-40 border-b backdrop-blur-md"
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Title (single line, no subtitle badges) */}
        <motion.a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleNav('/');
          }}
          whileHover={{scale: 1.02}}
          whileTap={{scale: 0.98}}
          transition={{duration: 0.18, ease: EASE_SMOOTH}}
          className="flex items-center gap-3 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-lg"
        >
          <img
            src={BRAND.logoPath}
            alt="Gym Sales Tracker logo"
            className="h-9 w-9 rounded-lg border border-slate-700/80 object-cover"
          />
          <span className="font-display text-base font-bold tracking-tight text-white">
            {BRAND.name}
          </span>
        </motion.a>

        {/* Zone 2: 5 concise single-line nav links with shared sliding active indicator */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium"
        >
          {DESKTOP_LINKS.map((item) => {
            const isActive = currentRoute === item.route;
            return (
              <a
                key={item.route}
                href={item.route}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(item.route);
                }}
                className={`group relative py-1.5 whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive ? 'text-white' : 'text-slate-300 hover:text-white'
                }`}
              >
                {item.label}
                {isActive ? (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{type: 'spring', stiffness: 420, damping: 32}}
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-[#38BDF8] to-[#0091FF]"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 origin-left scale-x-0 rounded-full bg-sky-400/60 transition-transform duration-200 group-hover:scale-x-100"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <motion.a
            href="/download"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/download');
            }}
            whileHover={{y: -1.5, scale: 1.02}}
            whileTap={{scale: 0.97}}
            transition={{duration: 0.18, ease: EASE_SMOOTH}}
            className="btn-shiny-blue inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
          >
            Download App
          </motion.a>

          <motion.button
            type="button"
            whileTap={{scale: 0.94}}
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-800 bg-[#0A1328] text-slate-200 lg:hidden hover:border-slate-700 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            <AnimatePresence mode="wait" initial={false}>
              {mobileOpen ? (
                <motion.span
                  key="close"
                  initial={{rotate: -90, opacity: 0}}
                  animate={{rotate: 0, opacity: 1}}
                  exit={{rotate: 90, opacity: 0}}
                  transition={{duration: 0.16}}
                >
                  <X className="h-5 w-5" />
                </motion.span>
              ) : (
                <motion.span
                  key="menu"
                  initial={{rotate: 90, opacity: 0}}
                  animate={{rotate: 0, opacity: 1}}
                  exit={{rotate: -90, opacity: 0}}
                  transition={{duration: 0.16}}
                >
                  <Menu className="h-5 w-5" />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>

      {/* Smooth Mobile Navigation Drawer */}
      <AnimatePresence initial={false}>
        {mobileOpen && (
          <motion.nav
            aria-label="Mobile navigation"
            initial={{height: 0, opacity: 0}}
            animate={{height: 'auto', opacity: 1}}
            exit={{height: 0, opacity: 0}}
            transition={{duration: 0.28, ease: EASE_SMOOTH}}
            className="overflow-hidden border-t border-slate-800 bg-[#071022] lg:hidden"
          >
            <motion.div
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: {transition: {staggerChildren: 0.035}},
              }}
              className="flex flex-col gap-1 px-4 py-4"
            >
              {MOBILE_LINKS.map((item) => {
                const isActive = currentRoute === item.route;
                return (
                  <motion.a
                    key={item.route}
                    href={item.route}
                    variants={{
                      hidden: {opacity: 0, x: -10},
                      visible: {opacity: 1, x: 0},
                    }}
                    transition={{duration: 0.2, ease: EASE_SMOOTH}}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNav(item.route);
                    }}
                    className={`flex min-h-[44px] items-center rounded-lg px-3.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#0091FF]/15 text-sky-300'
                        : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </motion.a>
                );
              })}
            </motion.div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
