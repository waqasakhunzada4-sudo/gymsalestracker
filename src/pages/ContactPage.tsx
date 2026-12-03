import {Check, Copy, Info, Mail, MessageCircle, Send} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {FormEvent, useState} from 'react';
import {
  EASE_SMOOTH,
  MotionCard,
  RevealGroup,
  RevealItem,
  StaggerChild,
} from '../components/MotionPrimitives';
import {BRAND} from '../data/siteConfig';

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [copied, setCopied] = useState(false);
  const [validatedReady, setValidatedReady] = useState(false);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!name.trim()) nextErrors.name = 'Please enter your name.';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!subject.trim()) nextErrors.subject = 'Please enter a subject.';
    if (message.trim().length < 8) {
      nextErrors.message = 'Please enter a message (at least 8 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildFormattedBody = () =>
    `Name: ${name.trim()}\nEmail: ${email.trim()}\nSubject: ${subject.trim()}\n\nMessage:\n${message.trim()}`;

  const handleOpenEmail = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      setValidatedReady(false);
      return;
    }
    setValidatedReady(true);
    const mailto = `${BRAND.emailHref}?subject=${encodeURIComponent(
      `[GST Website] ${subject.trim()}`,
    )}&body=${encodeURIComponent(buildFormattedBody())}`;
    window.location.href = mailto;
  };

  const handleOpenWhatsApp = () => {
    if (!validate()) {
      setValidatedReady(false);
      return;
    }
    setValidatedReady(true);
    const waText = `Hello Gym Sales Tracker Team,\n\n${buildFormattedBody()}`;
    window.location.href = `${BRAND.whatsappUrl}?text=${encodeURIComponent(waText)}`;
  };

  const handleCopyMessage = async () => {
    if (!validate()) {
      setValidatedReady(false);
      return;
    }
    try {
      await navigator.clipboard.writeText(buildFormattedBody());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const inputClasses =
    'mt-1.5 w-full rounded-xl border border-slate-700 bg-[#050B18] px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-all duration-200 focus:border-[#0091FF] focus:outline-none focus:ring-2 focus:ring-[#0091FF]/30 focus:shadow-[0_0_20px_-6px_rgba(0,145,255,0.45)]';

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <RevealItem className="max-w-2xl space-y-4">
        <div className="text-xs font-medium text-sky-400">Direct Support · Gym Sales Tracker</div>
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          Contact Us
        </h1>
        <p className="text-base leading-relaxed text-slate-300">
          Have questions about installing Gym Sales Tracker, onboarding your gym, or payment
          instructions? Reach us directly on WhatsApp or email.
        </p>
      </RevealItem>

      <RevealGroup stagger={0.12} className="mt-12 grid gap-10 lg:grid-cols-12">
        {/* Direct Contact Channels */}
        <div className="lg:col-span-5 space-y-5">
          <MotionCard
            highlightGlow
            className="rounded-2xl border border-slate-800 bg-[#0A1328] p-6 space-y-4 hover:border-sky-500/45"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-sky-500/30 bg-[#0091FF]/10 text-sky-400 transition-transform duration-200 group-hover:scale-110">
                <MessageCircle className="h-5 w-5" />
              </div>
              <div>
                <div className="text-xs text-slate-400">Official WhatsApp</div>
                <div className="font-mono text-base font-semibold text-white">
                  {BRAND.whatsappIntl}
                </div>
              </div>
            </div>
            <p className="text-xs leading-relaxed text-slate-400">
              Local format: {BRAND.whatsappLocal}. Fastest way to reach the GST team for APK setup
              and pricing queries.
            </p>
            <motion.a
              whileHover={{y: -1.5, scale: 1.01}}
              whileTap={{scale: 0.98}}
              href={BRAND.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shiny-blue inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white"
            >
              <MessageCircle className="h-4 w-4" />
              Chat on WhatsApp
            </motion.a>
          </MotionCard>

          <MotionCard
            highlightGlow
            className="rounded-2xl border border-slate-800 bg-[#0A1328] p-6 space-y-4 hover:border-sky-500/45"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-sky-500/30 bg-[#0091FF]/10 text-sky-400 transition-transform duration-200 group-hover:scale-110">
                <Mail className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <div className="text-xs text-slate-400">Official Email</div>
                <div className="truncate font-mono text-sm font-semibold text-white sm:text-base">
                  {BRAND.email}
                </div>
              </div>
            </div>
            <motion.a
              whileHover={{y: -1.5}}
              whileTap={{scale: 0.98}}
              href={BRAND.emailHref}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-slate-700 bg-[#050B18] px-5 py-2.5 text-sm font-semibold text-slate-100 transition-colors hover:border-sky-500/60 hover:text-white"
            >
              <Mail className="h-4 w-4 text-sky-400" />
              Send Email
            </motion.a>
          </MotionCard>
        </div>

        {/* Contact Form */}
        <StaggerChild className="lg:col-span-7 rounded-2xl border border-slate-800 bg-[#0A1328] p-6 sm:p-8">
          <h2 className="font-display text-xl font-bold text-white">Prepare a Support Message</h2>
          <p className="mt-1 text-xs leading-relaxed text-slate-400">
            Fill out the fields below. Submitting will open your device’s email app or WhatsApp
            with your message ready to send—we do not fake server delivery without a live mail
            backend.
          </p>

          <form onSubmit={handleOpenEmail} noValidate className="mt-6 space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-medium text-slate-300">
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className={inputClasses}
                />
                {errors.name && <p className="mt-1 text-xs text-rose-400">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-xs font-medium text-slate-300">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className={inputClasses}
                />
                {errors.email && <p className="mt-1 text-xs text-rose-400">{errors.email}</p>}
              </div>
            </div>

            <div>
              <label htmlFor="contact-subject" className="block text-xs font-medium text-slate-300">
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="e.g., APK Download, Pricing, or Gym Setup"
                className={inputClasses}
              />
              {errors.subject && <p className="mt-1 text-xs text-rose-400">{errors.subject}</p>}
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-xs font-medium text-slate-300">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your question or gym details..."
                className={inputClasses}
              />
              {errors.message && <p className="mt-1 text-xs text-rose-400">{errors.message}</p>}
            </div>

            <AnimatePresence>
              {validatedReady && (
                <motion.div
                  initial={{opacity: 0, y: -6}}
                  animate={{opacity: 1, y: 0}}
                  exit={{opacity: 0, y: -6}}
                  transition={{duration: 0.22, ease: EASE_SMOOTH}}
                  className="flex items-start gap-2.5 rounded-xl border border-sky-500/30 bg-[#0091FF]/10 p-3.5 text-xs text-sky-200"
                >
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                  <span>
                    Your message has been handed off to your device’s app. If your browser did not
                    open your email client, use <strong>Send via WhatsApp</strong> or{' '}
                    <strong>Copy Message</strong> below.
                  </span>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <motion.button
                type="submit"
                whileHover={{y: -1.5, scale: 1.02}}
                whileTap={{scale: 0.97}}
                className="btn-shiny-blue inline-flex min-h-[44px] items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white"
              >
                <Send className="h-4 w-4" />
                Send via Email App
              </motion.button>

              <motion.button
                type="button"
                whileHover={{y: -1.5}}
                whileTap={{scale: 0.97}}
                onClick={handleOpenWhatsApp}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-700 bg-[#050B18] px-5 py-2.5 text-sm font-semibold text-slate-100 transition-colors hover:border-sky-500/60 hover:text-white"
              >
                <MessageCircle className="h-4 w-4 text-sky-400" />
                Send via WhatsApp
              </motion.button>

              <motion.button
                type="button"
                whileHover={{y: -1}}
                whileTap={{scale: 0.96}}
                onClick={handleCopyMessage}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-800 bg-transparent px-4 py-2.5 text-xs font-medium text-slate-300 transition-colors hover:border-slate-700 hover:text-white"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-400" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-slate-400" />
                    Copy Message
                  </>
                )}
              </motion.button>
            </div>
          </form>
        </StaggerChild>
      </RevealGroup>
    </div>
  );
}
