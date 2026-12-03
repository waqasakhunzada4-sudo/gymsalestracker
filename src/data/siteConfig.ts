export type AppRoute =
  | '/'
  | '/features'
  | '/how-it-works'
  | '/app-preview'
  | '/pricing'
  | '/download'
  | '/contact'
  | '/faq';

export interface ScreenshotAsset {
  id: string;
  src: string;
  title: string;
  theme: 'White Theme' | 'Black & White Theme';
  screen: 'Sign Up' | 'Dashboard' | 'Members';
  caption: string;
  alt: string;
}

export const BRAND = {
  name: 'Gym Sales Tracker',
  shortName: 'GST',
  logoPath: '/assets/gst/gst-logo.jpg',
  plannedDomain: 'https://gymsalestracker.com',
  whatsappLocal: '03160492045',
  whatsappIntl: '+92 316 0492045',
  whatsappUrl: 'https://wa.me/923160492045',
  email: 'gymsalestracker@gmail.com',
  emailHref: 'mailto:gymsalestracker@gmail.com',
} as const;

export const APK_CONFIG = {
  appName: 'Gym Sales Tracker (GST)',
  directDownloadUrl:
    'https://github.com/waqasakhunzada4-sudo/Gym-Sales-Tracker/releases/download/v1.0.0/app-debug.1.apk',
  intendedProductionUrl: 'https://gymsalestracker.com/downloads/gym-sales-tracker.apk',
  intendedFilename: 'app-debug.1.apk',
  verifiedVersion: 'v1.0.0 (Debug APK)',
  verifiedFileSize: '20.48 MB',
  verifiedAndroidMin: null as string | null,
  isDebugBuild: true,
} as const;

export const SCREENSHOTS: Record<
  'whiteSignUp' | 'whiteDashboard' | 'whiteMembers' | 'darkDashboard' | 'darkMembers',
  ScreenshotAsset
> = {
  whiteSignUp: {
    id: 'white-signup',
    src: '/assets/gst/white-sign-up.jpeg',
    title: 'Owner Sign Up Screen',
    theme: 'White Theme',
    screen: 'Sign Up',
    caption:
      'Owner registration screen featuring the English / اردو toggle, Sign In & Sign Up tabs, and fields for Full Name, Phone Number, Email Address, and Password.',
    alt: 'Gym Sales Tracker White Theme Sign Up screen showing Full Name, Phone Number, Email Address, Password fields and Create Owner Account button',
  },
  whiteDashboard: {
    id: 'white-dashboard',
    src: '/assets/gst/white-dashboard.jpeg',
    title: 'Main Operations Dashboard',
    theme: 'White Theme',
    screen: 'Dashboard',
    caption:
      'Clean light-mode gym dashboard showing Active Members, Total Registered, New This Month, Monthly Revenue, Pending Dues, Today’s Check-ins, Expired count, Expenses, and Subscription & Usage.',
    alt: 'Gym Sales Tracker White Theme Dashboard showing Active Members, Monthly Revenue, Pending Dues, Check-ins, Expired, Expenses, and quick actions',
  },
  whiteMembers: {
    id: 'white-members',
    src: '/assets/gst/white-members.jpeg',
    title: 'Members & Dues Directory',
    theme: 'White Theme',
    screen: 'Members',
    caption:
      'Member management list with name/phone search, status filters (All, Active, Expired, Left, Paid, Pending, Overdue), sorting options, expiry alerts, and pending fee balances.',
    alt: 'Gym Sales Tracker White Theme Members screen showing member cards, status filters, search bar, and overdue payment tracking',
  },
  darkDashboard: {
    id: 'dark-dashboard',
    src: '/assets/gst/dark-dashboard.jpeg',
    title: 'Main Operations Dashboard',
    theme: 'Black & White Theme',
    screen: 'Dashboard',
    caption:
      'High-contrast dark theme dashboard displaying Active Members, Monthly Revenue, Pending Dues, Today’s Check-ins, Expired memberships, Expenses, and bottom navigation tabs.',
    alt: 'Gym Sales Tracker Black & White Dark Theme Dashboard showing Active Members, revenue metrics, pending dues, and quick member actions',
  },
  darkMembers: {
    id: 'dark-members',
    src: '/assets/gst/dark-members.jpeg',
    title: 'Members & Dues Directory',
    theme: 'Black & White Theme',
    screen: 'Members',
    caption:
      'Dark-mode member directory highlighting Expired, Overdue, Expiring Soon, and Paid statuses with instant search, sort controls, and quick member check-in.',
    alt: 'Gym Sales Tracker Black & White Dark Theme Members screen showing member list, overdue badges, and search filter controls',
  },
};

export const ALL_SCREENSHOTS: ScreenshotAsset[] = [
  SCREENSHOTS.whiteDashboard,
  SCREENSHOTS.whiteMembers,
  SCREENSHOTS.whiteSignUp,
  SCREENSHOTS.darkDashboard,
  SCREENSHOTS.darkMembers,
];

export const PRICING = {
  planName: 'Standard Plan',
  firstPayment: 'Rs. 8,000',
  monthlyFee: 'Rs. 3,000',
  billingCycle: 'per month',
} as const;
