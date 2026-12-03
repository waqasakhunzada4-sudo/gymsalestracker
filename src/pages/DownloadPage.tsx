import {
  ArrowRight,
  CheckCircle2,
  Download,
  HelpCircle,
  Info,
  Lock,
  Mail,
  MessageCircle,
  Phone,
  ShieldAlert,
  Smartphone,
  User,
} from 'lucide-react';
import {motion} from 'motion/react';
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
import {APK_CONFIG, AppRoute, BRAND, SCREENSHOTS, ScreenshotAsset} from '../data/siteConfig';

interface DownloadPageProps {
  onNavigate: (route: AppRoute) => void;
  onInspect: (shot: ScreenshotAsset) => void;
}

const INSTALL_STEPS = [
  {
    step: 'Step 1',
    title: 'Download the APK',
    detail:
      'Tap the Direct Download APK button above once the signed Release APK is published on this page.',
  },
  {
    step: 'Step 2',
    title: 'Open the downloaded APK file',
    detail:
      'Tap the completed download notification in Android or open your phone’s Downloads folder in Files.',
  },
  {
    step: 'Step 3',
    title: 'Allow installation from this source',
    detail:
      'If Android asks for permission to install apps from this source, allow it for the browser or file manager you are using.',
  },
  {
    step: 'Step 4',
    title: 'Tap Install',
    detail: 'Confirm the installation prompt and wait a few seconds for Android to finish.',
  },
  {
    step: 'Step 5',
    title: 'Open Gym Sales Tracker',
    detail:
      'Launch Gym Sales Tracker from your app drawer and proceed to create your gym owner account.',
  },
];

const SIGNUP_FIELDS = [
  {
    name: 'Full Name',
    description: 'Enter the gym owner’s full name as displayed on the Sign Up form.',
    icon: User,
  },
  {
    name: 'Phone Number',
    description: 'Enter your active mobile phone number for your gym owner profile.',
    icon: Phone,
  },
  {
    name: 'Email Address',
    description: 'Enter the email address you will use to sign in to Gym Sales Tracker.',
    icon: Mail,
  },
  {
    name: 'Password',
    description:
      'Create a secure password (you can use the eye icon inside the field to verify your typing).',
    icon: Lock,
  },
];

export function DownloadPage({onNavigate, onInspect}: DownloadPageProps) {
  return (
    <div className="relative overflow-x-clip">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[520px] overflow-hidden">
        <AmbientBlueBackdrop />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 space-y-20">
        {/* Section A — Animated Download Introduction */}
        <section className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-5">
            <motion.div
              initial={{opacity: 0, y: 10}}
              whileInView={{opacity: 1, y: 0}}
              viewport={VIEWPORT_CONFIG}
              transition={{duration: 0.45, ease: EASE_SMOOTH}}
              className="text-xs font-medium text-sky-400"
            >
              Android Application · Installation &amp; Account Guide
            </motion.div>

            <motion.h1
              initial={{opacity: 0, y: 18}}
              whileInView={{opacity: 1, y: 0}}
              viewport={VIEWPORT_CONFIG}
              transition={{duration: 0.55, delay: 0.08, ease: EASE_SMOOTH}}
              className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl"
            >
              Get Started with Gym Sales Tracker
            </motion.h1>

            <motion.p
              initial={{opacity: 0, y: 14}}
              whileInView={{opacity: 1, y: 0}}
              viewport={VIEWPORT_CONFIG}
              transition={{duration: 0.5, delay: 0.16, ease: EASE_SMOOTH}}
              className="max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg"
            >
              Download Gym Sales Tracker and simplify your daily gym management.
            </motion.p>

            {/* Section B — Smooth Reveal of APK Information Card */}
            <motion.div
              initial={{opacity: 0, y: 20, scale: 0.98}}
              whileInView={{opacity: 1, y: 0, scale: 1}}
              viewport={VIEWPORT_CONFIG}
              transition={{duration: 0.6, delay: 0.24, ease: EASE_SMOOTH}}
              className="rounded-2xl border border-slate-800 bg-[#0A1328]/95 p-6 sm:p-7 space-y-5 shadow-[0_20px_50px_-20px_rgba(0,145,255,0.2)]"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
                <div className="flex items-center gap-3">
                  <img
                    src={BRAND.logoPath}
                    alt="Gym Sales Tracker icon"
                    className="h-12 w-12 rounded-xl border border-slate-700 object-cover"
                  />
                  <div>
                    <h2 className="font-display text-lg font-bold text-white">
                      {APK_CONFIG.appName}
                    </h2>
                    <p className="text-xs text-slate-400">
                      Official Android Package ({APK_CONFIG.intendedFilename})
                    </p>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
                  APK v1.0.0 Ready
                </span>
              </div>

              {/* Verified Metadata Grid */}
              <dl className="grid gap-4 sm:grid-cols-3 text-sm">
                <div className="rounded-xl border border-slate-800/80 bg-[#060D1E] p-3.5">
                  <dt className="text-xs text-slate-400">APK Version</dt>
                  <dd className="mt-1 font-mono text-sm font-semibold text-white">
                    {APK_CONFIG.verifiedVersion}
                  </dd>
                </div>
                <div className="rounded-xl border border-slate-800/80 bg-[#060D1E] p-3.5">
                  <dt className="text-xs text-slate-400">Actual File Size</dt>
                  <dd className="mt-1 font-mono text-sm font-semibold tabular-nums text-white">
                    {APK_CONFIG.verifiedFileSize}
                  </dd>
                </div>
                <div className="rounded-xl border border-slate-800/80 bg-[#060D1E] p-3.5">
                  <dt className="text-xs text-slate-400">Android Compatibility</dt>
                  <dd className="mt-1 font-mono text-sm font-semibold text-white">
                    {APK_CONFIG.verifiedAndroidMin ?? 'Android Device (APK)'}
                  </dd>
                </div>
              </dl>

              {/* Direct APK Download Action */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-3">
                  <motion.a
                    whileHover={{y: -2, scale: 1.02}}
                    whileTap={{scale: 0.97}}
                    href={APK_CONFIG.directDownloadUrl}
                    download={APK_CONFIG.intendedFilename}
                    className="btn-shiny-blue inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-xl px-6 py-3 text-sm font-semibold text-white sm:w-auto"
                  >
                    <Download className="h-4 w-4" />
                    Download APK ({APK_CONFIG.verifiedFileSize})
                  </motion.a>

                  <motion.a
                    whileHover={{y: -2}}
                    whileTap={{scale: 0.97}}
                    href={BRAND.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-slate-700 bg-[#050B18] px-5 py-3 text-sm font-semibold text-slate-100 transition-colors hover:border-sky-500/60 hover:text-white sm:w-auto"
                  >
                    <MessageCircle className="h-4 w-4 text-sky-400" />
                    Support on WhatsApp
                  </motion.a>
                </div>

                {APK_CONFIG.isDebugBuild && (
                  <div className="flex items-start gap-2.5 rounded-xl border border-sky-500/25 bg-[#060D1E] p-3.5 text-xs leading-relaxed text-slate-300">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                    <span>
                      Linked to official release asset{' '}
                      <code className="text-sky-300">{APK_CONFIG.intendedFilename}</code> (v1.0.0).
                      Note: this file is currently a Debug APK build—we recommend swapping in a
                      signed Release APK for long-term production distribution.
                    </span>
                  </div>
                )}
              </div>
            </motion.div>
          </div>

          {/* Preview Screenshot beside Download Intro */}
          <motion.div
            initial={{opacity: 0, scale: 0.95, y: 18}}
            whileInView={{opacity: 1, scale: 1, y: 0}}
            viewport={VIEWPORT_CONFIG}
            transition={{duration: 0.65, delay: 0.18, ease: EASE_SMOOTH}}
            className="lg:col-span-5 flex flex-col items-center rounded-2xl border border-slate-800 bg-[#081022]/90 p-6"
          >
            <FloatingDevice className="w-full flex justify-center">
              <PhoneFrame screenshot={SCREENSHOTS.whiteDashboard} onInspect={onInspect} compact priority />
            </FloatingDevice>
            <p className="mt-4 text-center text-xs text-slate-400">
              Main Dashboard (White Theme) · Click to enlarge
            </p>
          </motion.div>
        </section>

        {/* Section C — Animated Step-by-Step Installation Guide */}
        <section className="space-y-7 border-t border-slate-800/80 pt-14">
          <RevealItem className="max-w-2xl space-y-2">
            <div className="text-xs font-medium text-sky-400">Android Setup</div>
            <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
              How to Install Gym Sales Tracker on Android
            </h2>
            <p className="text-sm leading-relaxed text-slate-300">
              Once you download the signed APK file to your Android phone, follow these five steps:
            </p>
          </RevealItem>

          <RevealGroup stagger={0.09} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {INSTALL_STEPS.map((item, idx) => (
              <MotionCard
                key={item.step}
                highlightGlow
                delay={idx * 0.07}
                className="flex flex-col rounded-2xl border border-slate-800/90 bg-[#0A1328]/75 p-5 hover:border-sky-500/45"
              >
                <div className="flex items-center justify-between text-xs font-mono text-sky-400">
                  <span>{item.step}</span>
                  <Smartphone className="h-4 w-4 text-slate-500 transition-transform duration-200 group-hover:scale-110 group-hover:text-sky-400" />
                </div>
                <h3 className="mt-3 font-display text-base font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">{item.detail}</p>
              </MotionCard>
            ))}
          </RevealGroup>
        </section>

        {/* Section D — Create Your Account Guide (with Genuine White Sign Up Screenshot) */}
        <motion.section
          initial={{opacity: 0, y: 24}}
          whileInView={{opacity: 1, y: 0}}
          viewport={VIEWPORT_CONFIG}
          transition={{duration: 0.6, ease: EASE_SMOOTH}}
          className="rounded-3xl border border-slate-800 bg-[#081022] p-7 sm:p-10"
        >
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <motion.div
              initial={{opacity: 0, x: -20, scale: 0.96}}
              whileInView={{opacity: 1, x: 0, scale: 1}}
              viewport={VIEWPORT_CONFIG}
              transition={{duration: 0.6, ease: EASE_SMOOTH}}
              className="lg:col-span-5 flex flex-col items-center"
            >
              <PhoneFrame screenshot={SCREENSHOTS.whiteSignUp} onInspect={onInspect} />
              <p className="mt-4 text-center text-xs text-slate-400">
                Actual White Theme Sign Up Screen · Click to enlarge
              </p>
            </motion.div>

            <div className="lg:col-span-7 space-y-6">
              <RevealItem className="space-y-2">
                <div className="text-xs font-medium text-sky-400">Account Creation Guide</div>
                <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                  Create Your Owner Account in the App
                </h2>
                <p className="text-sm leading-relaxed text-slate-300">
                  When you open Gym Sales Tracker, you can select <strong>English</strong> or{' '}
                  <strong>اردو</strong> at the top-right, tap the <strong>Sign Up</strong> tab, and
                  fill in the four registration fields shown on the Sign Up screen:
                </p>
              </RevealItem>

              <RevealGroup stagger={0.08} className="grid gap-3.5 sm:grid-cols-2">
                {SIGNUP_FIELDS.map((field, idx) => {
                  const Icon = field.icon;
                  return (
                    <MotionCard
                      key={field.name}
                      highlightGlow
                      delay={(idx % 2) * 0.08}
                      className="rounded-xl border border-slate-800 bg-[#0A1328] p-4 hover:border-sky-500/45"
                    >
                      <div className="flex items-center gap-2.5">
                        <Icon className="h-4 w-4 text-sky-400 transition-transform duration-200 group-hover:scale-110" />
                        <h3 className="font-display text-sm font-semibold text-white">
                          {field.name}
                        </h3>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                        {field.description}
                      </p>
                    </MotionCard>
                  );
                })}
              </RevealGroup>

              <RevealItem
                delay={0.14}
                className="rounded-xl border border-sky-500/25 bg-[#0091FF]/10 p-4 text-sm text-slate-200"
              >
                After entering those four fields, tap the blue{' '}
                <strong className="text-white">Create Owner Account</strong> button to submit your
                registration.
              </RevealItem>
            </div>
          </div>
        </motion.section>

        {/* Section E & F — Account Verification & After Registration */}
        <RevealGroup stagger={0.12} className="grid gap-8 lg:grid-cols-2">
          <StaggerChild className="rounded-2xl border border-slate-800 bg-[#0A1328]/80 p-7 space-y-4 transition-colors hover:border-sky-500/35">
            <div className="flex items-center gap-2.5 text-sky-400">
              <ShieldAlert className="h-5 w-5" />
              <span className="text-xs font-medium">Account Verification &amp; Sign In</span>
            </div>
            <h2 className="font-display text-2xl font-bold text-white">
              Logging In After Registration
            </h2>
            <p className="text-sm leading-relaxed text-slate-300">
              Once your owner account is created, switch to the <strong>Sign In</strong> tab on the
              login screen and sign in using your registered <strong>Email Address</strong> and{' '}
              <strong>Password</strong>.
            </p>
            <p className="text-xs leading-relaxed text-slate-400">
              Note on verification: Because the APK binary is pending upload and inspection, we do
              not make unverified claims about automated SMS OTP or email verification flows. Follow
              any verification prompt displayed inside your installed release build, or contact
              support on WhatsApp if you need account activation help.
            </p>
          </StaggerChild>

          <StaggerChild className="rounded-2xl border border-slate-800 bg-[#0A1328]/80 p-7 space-y-4 transition-colors hover:border-sky-500/35">
            <div className="flex items-center gap-2.5 text-sky-400">
              <CheckCircle2 className="h-5 w-5" />
              <span className="text-xs font-medium">After Registration</span>
            </div>
            <h2 className="font-display text-2xl font-bold text-white">
              First Steps Inside Gym Sales Tracker
            </h2>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                <span>
                  <strong>Log in</strong> to reach your Main Dashboard and choose{' '}
                  <strong>English</strong> or <strong>اردو</strong> from the top bar.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                <span>
                  <strong>Add gym members</strong> using the <strong>+ Add Member</strong> button on
                  the Dashboard or Members screen.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                <span>
                  <strong>Track daily operations</strong> including Today’s Check-ins, Monthly
                  Revenue, Pending Dues, Overdue balances, Expenses, and Expiring Soon alerts.
                </span>
              </li>
            </ul>
          </StaggerChild>
        </RevealGroup>

        {/* Section G — Download Support */}
        <motion.section
          initial={{opacity: 0, y: 20}}
          whileInView={{opacity: 1, y: 0}}
          viewport={VIEWPORT_CONFIG}
          transition={{duration: 0.55, ease: EASE_SMOOTH}}
          className="rounded-2xl border border-slate-800 bg-gradient-to-r from-[#0A1530] to-[#081022] p-7 sm:p-9"
        >
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="space-y-2">
              <h2 className="font-display text-xl font-bold text-white sm:text-2xl">
                Need Help Installing or Setting Up?
              </h2>
              <p className="text-sm text-slate-300">
                Reach out directly on WhatsApp or email, or review common questions in our FAQ.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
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
                href={BRAND.emailHref}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-700 bg-[#050B18] px-4 py-2.5 text-sm font-medium text-slate-200 whitespace-nowrap hover:border-sky-500/60 hover:text-white"
              >
                <Mail className="h-4 w-4 text-sky-400" />
                Email Support
              </motion.a>
              <motion.a
                whileHover={{y: -2}}
                whileTap={{scale: 0.97}}
                href="/faq"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/faq');
                }}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-700 bg-[#050B18] px-4 py-2.5 text-sm font-medium text-slate-200 whitespace-nowrap hover:border-sky-500/60 hover:text-white"
              >
                <HelpCircle className="h-4 w-4 text-sky-400" />
                Read FAQ
                <ArrowRight className="h-3.5 w-3.5" />
              </motion.a>
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
}
