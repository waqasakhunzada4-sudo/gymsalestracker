import {Download, MessageCircle} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {useState} from 'react';
import {EASE_SMOOTH, RevealGroup, RevealItem, StaggerChild} from '../components/MotionPrimitives';
import {AppRoute, BRAND} from '../data/siteConfig';

interface FaqPageProps {
  onNavigate: (route: AppRoute) => void;
}

const FAQS = [
  {
    q: 'What is Gym Sales Tracker?',
    a: 'Gym Sales Tracker (GST) is an offline-first Android gym operations and sales application built to help gym owners manage members, record daily check-ins, monitor monthly revenue and pending dues, track expenses, and receive expiry alerts.',
  },
  {
    q: 'Who can use Gym Sales Tracker?',
    a: 'Gym owners, fitness studio managers, and front-desk operators looking for a clear mobile system in English or اردو to replace manual notebooks and spreadsheets.',
  },
  {
    q: 'How do I download the Android application?',
    a: 'Go to the Download App page (/download). When the signed Release APK is published there, tap the Direct Download APK button to download gym-sales-tracker.apk directly to your Android phone. If the download is temporarily pending, you can request the latest release directly via WhatsApp.',
  },
  {
    q: 'How do I install the APK?',
    a: 'Download the APK file, open it from your Android notification bar or Downloads folder, allow Android permission to install apps from your browser or file manager if prompted, tap Install, and open Gym Sales Tracker.',
  },
  {
    q: 'How do I create an account?',
    a: 'Open Gym Sales Tracker, choose English or اردو at the top right if preferred, select the Sign Up tab, enter your Full Name, Phone Number, Email Address, and Password, and tap Create Owner Account.',
  },
  {
    q: 'How does account verification work?',
    a: 'After creating your owner account, switch to the Sign In tab and log in with your registered Email Address and Password. If your release build displays an in-app verification prompt, follow those instructions on screen—or contact support if you need assistance activating your account.',
  },
  {
    q: 'Can I manage gym members?',
    a: 'Yes. The Members screen lets you add members (+ Add Member), search by name or phone number, filter by All, Active, Expired, Left, Paid, Pending, or Overdue, and sort by Name, Expiry Date, Join Date, or Due.',
  },
  {
    q: 'Can I track attendance?',
    a: 'Yes. You can view Today’s Check-ins directly on the main Dashboard and mark member check-ins quickly from the Members directory.',
  },
  {
    q: 'How can I manage gym fees?',
    a: 'The Dashboard summarizes Monthly Revenue, Pending Dues, and Expenses in PKR (Rs.) across Today, This Week, or This Month, while the Members tab flags Paid, Pending, Overdue, and Expiring Soon accounts with exact due balances.',
  },
  {
    q: 'How can I contact support?',
    a: `You can contact our team directly on WhatsApp at ${BRAND.whatsappIntl} (${BRAND.whatsappLocal}) or by email at ${BRAND.email}.`,
  },
];

function PlusMinusIcon({isOpen}: {isOpen: boolean}) {
  return (
    <span
      aria-hidden="true"
      className="relative flex h-5 w-5 shrink-0 items-center justify-center text-sky-400"
    >
      {/* Horizontal bar (always visible) */}
      <span className="h-0.5 w-3.5 rounded-full bg-current" />
      {/* Vertical bar (collapses smoothly when open) */}
      <motion.span
        animate={{scaleY: isOpen ? 0 : 1, opacity: isOpen ? 0 : 1}}
        transition={{duration: 0.2, ease: EASE_SMOOTH}}
        className="absolute h-3.5 w-0.5 rounded-full bg-current"
      />
    </span>
  );
}

export function FaqPage({onNavigate}: FaqPageProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <RevealItem className="space-y-4">
        <div className="text-xs font-medium text-sky-400">Questions &amp; Answers</div>
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          Frequently Asked Questions
        </h1>
        <p className="text-base leading-relaxed text-slate-300">
          Clear answers covering downloading, Android installation, owner registration, member
          tracking, fees, and support.
        </p>
      </RevealItem>

      <RevealGroup stagger={0.05} className="mt-12 space-y-3">
        {FAQS.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <StaggerChild
              key={item.q}
              delay={Math.min(idx, 3) * 0.04}
              className={`overflow-hidden rounded-2xl border transition-colors duration-200 ${
                isOpen
                  ? 'border-sky-500/45 bg-[#0C1732]'
                  : 'border-slate-800 bg-[#0A1328]/80 hover:border-slate-700'
              }`}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="flex min-h-[56px] w-full items-center justify-between gap-4 px-6 py-4 text-left transition-colors hover:bg-slate-900/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <span className="font-display text-base font-semibold text-white">{item.q}</span>
                <PlusMinusIcon isOpen={isOpen} />
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{height: 0, opacity: 0}}
                    animate={{height: 'auto', opacity: 1}}
                    exit={{height: 0, opacity: 0}}
                    transition={{duration: 0.28, ease: EASE_SMOOTH}}
                    className="overflow-hidden"
                  >
                    <div className="border-t border-slate-800/80 px-6 py-4 text-sm leading-relaxed text-slate-300">
                      {item.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </StaggerChild>
          );
        })}
      </RevealGroup>

      <RevealItem
        delay={0.1}
        className="mt-14 flex flex-col justify-between gap-5 rounded-2xl border border-slate-800 bg-[#081022] p-7 sm:flex-row sm:items-center"
      >
        <div className="space-y-1">
          <h2 className="font-display text-lg font-bold text-white">Still have a question?</h2>
          <p className="text-sm text-slate-400">
            Talk directly with our support team on WhatsApp or visit the Download guide.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <motion.a
            whileHover={{y: -2, scale: 1.02}}
            whileTap={{scale: 0.97}}
            href={BRAND.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-shiny-blue inline-flex min-h-[44px] items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp Support
          </motion.a>
          <motion.a
            whileHover={{y: -2}}
            whileTap={{scale: 0.97}}
            href="/download"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/download');
            }}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-700 bg-[#050B18] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap hover:border-sky-500/60"
          >
            <Download className="h-4 w-4 text-sky-400" />
            Download Page
          </motion.a>
        </div>
      </RevealItem>
    </div>
  );
}
