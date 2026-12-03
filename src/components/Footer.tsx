import {Mail, MessageCircle} from 'lucide-react';
import {motion} from 'motion/react';
import {AppRoute, BRAND} from '../data/siteConfig';
import {EASE_SMOOTH, RevealGroup, StaggerChild, VIEWPORT_CONFIG} from './MotionPrimitives';

interface FooterProps {
  onNavigate: (route: AppRoute) => void;
}

const PRODUCT_LINKS: {label: string; route: AppRoute}[] = [
  {label: 'Home', route: '/'},
  {label: 'Features', route: '/features'},
  {label: 'How It Works', route: '/how-it-works'},
  {label: 'App Preview', route: '/app-preview'},
];

const SUPPORT_LINKS: {label: string; route: AppRoute}[] = [
  {label: 'Pricing', route: '/pricing'},
  {label: 'Download App', route: '/download'},
  {label: 'FAQ', route: '/faq'},
  {label: 'Contact', route: '/contact'},
];

export function Footer({onNavigate}: FooterProps) {
  const handleLink = (e: React.MouseEvent, route: AppRoute) => {
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <footer className="border-t border-slate-800/80 bg-[#040914]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <RevealGroup stagger={0.1} className="grid gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <StaggerChild className="md:col-span-5 space-y-4">
            <motion.a
              href="/"
              onClick={(e) => handleLink(e, '/')}
              whileHover={{x: 2}}
              transition={{duration: 0.18, ease: EASE_SMOOTH}}
              className="inline-flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-lg"
            >
              <img
                src={BRAND.logoPath}
                alt="Gym Sales Tracker logo"
                className="h-10 w-10 rounded-lg border border-slate-700/80 object-cover"
              />
              <span className="font-display text-lg font-bold tracking-tight text-white">
                {BRAND.name} ({BRAND.shortName})
              </span>
            </motion.a>

            <p className="max-w-sm text-sm leading-relaxed text-slate-400">
              Manage gym members, track attendance, monitor fees and payments, and keep your gym
              organized with Gym Sales Tracker.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <motion.a
                href={BRAND.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{y: -2}}
                whileTap={{scale: 0.98}}
                transition={{duration: 0.18, ease: EASE_SMOOTH}}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-[#0A1328] px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-sky-500/50 hover:text-white"
              >
                <MessageCircle className="h-4 w-4 text-sky-400" />
                WhatsApp: {BRAND.whatsappIntl}
              </motion.a>
              <motion.a
                href={BRAND.emailHref}
                whileHover={{y: -2}}
                whileTap={{scale: 0.98}}
                transition={{duration: 0.18, ease: EASE_SMOOTH}}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-[#0A1328] px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-sky-500/50 hover:text-white"
              >
                <Mail className="h-4 w-4 text-sky-400" />
                {BRAND.email}
              </motion.a>
            </div>
          </StaggerChild>

          {/* Product Navigation */}
          <StaggerChild className="md:col-span-3 space-y-3">
            <h3 className="font-display text-sm font-semibold text-white">Product</h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              {PRODUCT_LINKS.map((item) => (
                <li key={item.route}>
                  <a
                    href={item.route}
                    onClick={(e) => handleLink(e, item.route)}
                    className="inline-block transition-all duration-150 hover:translate-x-1 hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </StaggerChild>

          {/* Resources & Access */}
          <StaggerChild className="md:col-span-4 space-y-3">
            <h3 className="font-display text-sm font-semibold text-white">Plans &amp; Support</h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              {SUPPORT_LINKS.map((item) => (
                <li key={item.route}>
                  <a
                    href={item.route}
                    onClick={(e) => handleLink(e, item.route)}
                    className="inline-block transition-all duration-150 hover:translate-x-1 hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <p className="pt-2 text-xs leading-relaxed text-slate-500">
              Planned official domain: gymsalestracker.com (pending domain registration &amp;
              Hostinger connection).
            </p>
          </StaggerChild>
        </RevealGroup>

        <motion.div
          initial={{opacity: 0, y: 12}}
          whileInView={{opacity: 1, y: 0}}
          viewport={VIEWPORT_CONFIG}
          transition={{duration: 0.45, delay: 0.12, ease: EASE_SMOOTH}}
          className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-slate-800/80 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center"
        >
          <p>&copy; {new Date().getFullYear()} Gym Sales Tracker (GST). All rights reserved.</p>
          <p>Android Gym Operations Software · English &amp; اردو</p>
        </motion.div>
      </div>
    </footer>
  );
}
