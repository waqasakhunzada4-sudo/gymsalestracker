import {CheckCircle2, Download, Mail, MessageCircle, ShieldCheck} from 'lucide-react';
import {motion} from 'motion/react';
import {EASE_SMOOTH, RevealGroup, RevealItem, StaggerChild} from '../components/MotionPrimitives';
import {AppRoute, BRAND, PRICING} from '../data/siteConfig';

interface PricingPageProps {
  onNavigate: (route: AppRoute) => void;
}

const INCLUDED_CAPABILITIES = [
  'Gym owner account with English & اردو language switching',
  'White Theme & Black & White Dark Theme interfaces',
  'Member directory with name/phone search, status filters & sort controls',
  'Daily attendance tracking (Today’s Check-ins)',
  'Monthly Revenue, Pending Dues, Overdue & Expenses tracking',
  'Membership Expiry Alerts (Expiring Soon & Expired status tracking)',
  'Offline-first Android gym operations',
];

export function PricingPage({onNavigate}: PricingPageProps) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <RevealItem className="mx-auto max-w-2xl text-center space-y-4">
        <div className="text-xs font-medium text-sky-400">Approved Plan · Gym Sales Tracker</div>
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          Simple, Clear Pricing
        </h1>
        <p className="text-base leading-relaxed text-slate-300">
          One straightforward plan for gym owners—no hidden tiers or complicated add-ons.
        </p>
      </RevealItem>

      {/* Staggered Pricing & Payment Cards */}
      <RevealGroup
        stagger={0.14}
        className="mx-auto mt-12 grid max-w-4xl gap-8 lg:grid-cols-12 lg:items-stretch"
      >
        <StaggerChild className="lg:col-span-7 relative flex flex-col justify-between overflow-hidden rounded-3xl border border-sky-500/40 bg-gradient-to-b from-[#0D1C3D] to-[#081022] p-8 shadow-2xl">
          {/* Subtle animated blue ambient glow */}
          <motion.div
            aria-hidden="true"
            animate={{opacity: [0.12, 0.22, 0.12], scale: [1, 1.06, 1]}}
            transition={{duration: 7, repeat: Infinity, ease: 'easeInOut'}}
            className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#0091FF] blur-3xl"
          />

          <div className="relative">
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-display text-2xl font-bold text-white">{PRICING.planName}</h2>
              <span className="text-xs font-medium text-sky-400">Official Plan</span>
            </div>

            <div className="mt-6 grid gap-4 rounded-2xl border border-slate-800 bg-[#050B18]/80 p-5 sm:grid-cols-2">
              <div>
                <div className="text-xs text-slate-400">First Payment</div>
                <div className="mt-1 font-mono text-3xl font-bold tabular-nums text-white">
                  {PRICING.firstPayment}
                </div>
              </div>
              <div className="sm:border-l sm:border-slate-800 sm:pl-5">
                <div className="text-xs text-slate-400">Monthly Fee</div>
                <div className="mt-1 font-mono text-3xl font-bold tabular-nums text-sky-400">
                  {PRICING.monthlyFee}
                </div>
                <div className="text-xs text-slate-400">{PRICING.billingCycle}</div>
              </div>
            </div>

            <div className="mt-7 space-y-3">
              <h3 className="text-xs font-semibold tracking-wide text-slate-400">
                Included in {PRICING.planName}
              </h3>
              <ul className="space-y-3 text-sm text-slate-200">
                {INCLUDED_CAPABILITIES.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="relative mt-8 flex flex-wrap gap-3 pt-4 border-t border-slate-800/80">
            <motion.a
              whileHover={{y: -2, scale: 1.015}}
              whileTap={{scale: 0.98}}
              transition={{duration: 0.18, ease: EASE_SMOOTH}}
              href="/download"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/download');
              }}
              className="btn-shiny-blue inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white whitespace-nowrap"
            >
              <Download className="h-4 w-4" />
              Get Started / Download
            </motion.a>
          </div>
        </StaggerChild>

        {/* Contact for Payment Instructions */}
        <StaggerChild className="lg:col-span-5 flex flex-col justify-between rounded-3xl border border-slate-800 bg-[#0A1328] p-8 transition-colors hover:border-sky-500/35">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-sky-400">
              <ShieldCheck className="h-4 w-4" />
              Payment Instructions
            </div>
            <h2 className="font-display text-xl font-bold text-white">
              Contact for Payment Instructions
            </h2>
            <p className="text-sm leading-relaxed text-slate-300">
              Bank transfer and subscription payment details are shared directly by the Gym Sales
              Tracker team upon request to keep transactions verified and secure.
            </p>
            <div className="rounded-xl border border-slate-800 bg-[#050B18] p-4 space-y-2 text-xs text-slate-300">
              <div>
                <span className="text-slate-400">WhatsApp: </span>
                <span className="font-mono text-white">{BRAND.whatsappIntl}</span>
              </div>
              <div>
                <span className="text-slate-400">Email: </span>
                <span className="font-mono text-white">{BRAND.email}</span>
              </div>
            </div>
          </div>

          <div className="mt-8 space-y-3">
            <motion.a
              whileHover={{y: -2, scale: 1.015}}
              whileTap={{scale: 0.98}}
              transition={{duration: 0.18, ease: EASE_SMOOTH}}
              href={`${BRAND.whatsappUrl}?text=${encodeURIComponent(
                'Hello, I would like payment instructions for Gym Sales Tracker (Standard Plan).',
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shiny-blue inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white"
            >
              <MessageCircle className="h-4 w-4" />
              Request Payment Details on WhatsApp
            </motion.a>
            <motion.a
              whileHover={{y: -2}}
              whileTap={{scale: 0.98}}
              transition={{duration: 0.18, ease: EASE_SMOOTH}}
              href={`${BRAND.emailHref}?subject=${encodeURIComponent(
                'Payment Instructions Request — Gym Sales Tracker',
              )}`}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-slate-700 bg-[#050B18] px-5 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-sky-500/60 hover:text-white"
            >
              <Mail className="h-4 w-4 text-sky-400" />
              Email for Payment Instructions
            </motion.a>
          </div>
        </StaggerChild>
      </RevealGroup>
    </div>
  );
}
