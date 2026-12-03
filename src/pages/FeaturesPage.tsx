import {
  ArrowRight,
  Bell,
  CalendarCheck,
  CreditCard,
  Download,
  Globe,
  LayoutDashboard,
  UserCheck,
  Users,
  WifiOff,
} from 'lucide-react';
import {motion} from 'motion/react';
import {
  EASE_SMOOTH,
  MotionCard,
  RevealGroup,
  RevealItem,
  VIEWPORT_CONFIG,
} from '../components/MotionPrimitives';
import {PhoneFrame} from '../components/PhoneFrame';
import {AppRoute, SCREENSHOTS, ScreenshotAsset} from '../data/siteConfig';

interface FeaturesPageProps {
  onNavigate: (route: AppRoute) => void;
  onInspect: (shot: ScreenshotAsset) => void;
}

const FEATURES = [
  {
    title: 'Member Management',
    summary:
      'Add and organize gym members from one directory. Search instantly by name or phone number, filter by All, Active, Expired, or Left, and sort by Name, Expiry Date, Join Date, or Due balance.',
    evidence: 'Observed on Members screen: + Add Member, search bar, status filters & sort tabs',
    icon: Users,
  },
  {
    title: 'Attendance Tracking',
    summary:
      'Monitor daily member check-ins directly from the dashboard and record front-desk attendance from member cards in the Members directory.',
    evidence: 'Observed on Dashboard (“Today’s Check-ins”) & Members quick check-in action',
    icon: CalendarCheck,
  },
  {
    title: 'Fee and Payment Management',
    summary:
      'Track Monthly Revenue, Pending Dues, and Expenses in PKR (Rs.), and filter members by Paid, Pending, or Overdue payment status.',
    evidence: 'Observed on Dashboard (“Monthly Revenue”, “Pending Dues”, “Expenses”) & Members filters',
    icon: CreditCard,
  },
  {
    title: 'Membership Expiry Alerts',
    summary:
      'Identify upcoming renewals and lapsed memberships at a glance with clear “Expiring Soon” countdowns and “Expired” / “Overdue” labels.',
    evidence: 'Observed on Members cards (“Expiring Soon (5d)”, “Expired”, “Overdue”)',
    icon: Bell,
  },
  {
    title: 'Member Profiles and History',
    summary:
      'Open individual member cards to view phone numbers, membership plan name, expiry dates, and itemized due & overdue amounts.',
    evidence: 'Observed on Members list cards showing plan, expiry date, and due balance',
    icon: UserCheck,
  },
  {
    title: 'Gym Dashboard',
    summary:
      'Review Active Members, Total Registered, New This Month, Monthly Revenue, Pending Dues, Today’s Check-ins, Expired counts, Expenses, and Subscription & Usage across Today, This Week, or This Month.',
    evidence: 'Observed on Main Dashboard in both White and Black & White themes',
    icon: LayoutDashboard,
  },
  {
    title: 'Offline-First Functionality',
    summary:
      'Designed specifically as an “Offline-first gym operations & sales” app so your front desk can manage members, attendance, and dues reliably even without constant connectivity.',
    evidence: 'Verified directly on the app Sign Up header (“Offline-first gym operations & sales”)',
    icon: WifiOff,
  },
  {
    title: 'English and Urdu Language Support',
    summary:
      'Switch the interface between English and اردو using the built-in toggle in the top header of the authentication, dashboard, and member screens.',
    evidence: 'Verified via the “English | اردو” toggle visible across all 5 screenshots',
    icon: Globe,
  },
];

export function FeaturesPage({onNavigate, onInspect}: FeaturesPageProps) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      {/* Header */}
      <RevealItem className="max-w-3xl space-y-4">
        <div className="text-xs font-medium text-sky-400">Verified Capabilities · Gym Sales Tracker</div>
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          Practical Features Built for Real Gym Operations
        </h1>
        <p className="text-base leading-relaxed text-slate-300">
          Every feature described below reflects the actual screens and workflows inside Gym Sales
          Tracker—designed to help gym owners replace paper registers with fast, organized tracking.
        </p>
      </RevealItem>

      {/* 8 Staggered Interactive Feature Cards */}
      <RevealGroup stagger={0.08} className="mt-12 grid gap-5 sm:grid-cols-2">
        {FEATURES.map((feat, idx) => {
          const Icon = feat.icon;
          return (
            <MotionCard
              key={feat.title}
              highlightGlow
              delay={(idx % 2) * 0.08}
              className="flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-[#0A1328]/80 p-6 hover:border-sky-500/50"
            >
              <article className="flex flex-1 flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-sky-500/30 bg-[#0091FF]/10 text-sky-400 transition-transform duration-200 group-hover:scale-110 group-hover:rotate-6">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h2 className="font-display text-lg font-semibold text-white">{feat.title}</h2>
                  </div>
                  <p className="text-sm leading-relaxed text-slate-300">{feat.summary}</p>
                </div>
                <div className="mt-5 border-t border-slate-800/80 pt-3 text-xs text-slate-400">
                  {feat.evidence}
                </div>
              </article>
            </MotionCard>
          );
        })}
      </RevealGroup>

      {/* Genuine Screen Walkthrough */}
      <motion.section
        initial={{opacity: 0, y: 24}}
        whileInView={{opacity: 1, y: 0}}
        viewport={VIEWPORT_CONFIG}
        transition={{duration: 0.6, ease: EASE_SMOOTH}}
        className="mt-20 rounded-3xl border border-slate-800 bg-[#081022] p-8 sm:p-12"
      >
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-5">
            <div className="text-xs font-medium text-sky-400">See It in Action</div>
            <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
              From Member Lookup to Fee Recovery on One Screen
            </h2>
            <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
              In the Members screen, gym owners immediately see total counts (All, Active, Paid,
              Pending, Overdue), filter expiring or expired plans, and check in arriving members
              without switching apps.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <motion.a
                whileHover={{y: -2, scale: 1.02}}
                whileTap={{scale: 0.97}}
                href="/download"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/download');
                }}
                className="btn-shiny-blue inline-flex min-h-[44px] items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white"
              >
                <Download className="h-4 w-4" />
                Download App
              </motion.a>
              <motion.a
                whileHover={{y: -2}}
                whileTap={{scale: 0.97}}
                href="/app-preview"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/app-preview');
                }}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-700 bg-[#0A1328] px-5 py-2.5 text-sm font-semibold text-white hover:border-sky-500/60"
              >
                Explore All Screenshots
                <ArrowRight className="h-4 w-4 text-sky-400" />
              </motion.a>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col items-center">
            <PhoneFrame screenshot={SCREENSHOTS.whiteMembers} onInspect={onInspect} compact />
            <p className="mt-3 text-xs text-slate-400">
              White Theme — Members Screen · Click to enlarge
            </p>
          </div>
        </div>
      </motion.section>
    </div>
  );
}
